import { NextResponse } from "next/server";
import { pool } from "../../../lib/db";
import crypto from "crypto";
import { imagekitService } from "../../../lib/services/imagekitService";
import { mistralService } from "../../../lib/services/mistralService";
import { pineconeService } from "../../../lib/services/pineconeService";
import { listingQueries } from "../../../lib/queries/listingQueries";

export async function POST(req: Request) {
  // Retrieve owner ID from authentication proxy headers
  const userId = req.headers.get("x-user-id");
  if (!userId) {
    return NextResponse.json(
      { success: false, message: "Unauthorized: Missing or invalid authentication token" },
      { status: 401 }
    );
  }
  const ownerId = userId;

  let title: string = "";
  let description: string = "";
  let city: string = "";
  let pricing: { pricePerUnit: any; unit: string }[] = [];
  let imageFiles: File[] = [];

  // 1. Parse Request Payload
  try {
    const contentType = req.headers.get("content-type") || "";
    if (contentType.includes("multipart/form-data")) {
      const formData = await req.formData();
      title = (formData.get("title") || "") as string;
      description = (formData.get("description") || "") as string;
      city = (formData.get("city") || "") as string;
      
      const pricingStr = formData.get("pricing") as string;
      if (pricingStr) {
        try {
          pricing = JSON.parse(pricingStr);
        } catch (e) {
          return NextResponse.json(
            { success: false, message: "Invalid pricing JSON format in form-data" },
            { status: 400 }
          );
        }
      }
      
      imageFiles = formData.getAll("images").filter(
        (item) => item instanceof File && item.size > 0
      ) as File[];
    } else if (contentType.includes("application/json")) {
      const body = await req.json();
      title = body.title || "";
      description = body.description || "";
      city = body.city || "";
      pricing = body.pricing || [];
    } else {
      return NextResponse.json(
        { success: false, message: "Unsupported content type" },
        { status: 400 }
      );
    }
  } catch (err: any) {
    return NextResponse.json(
      { success: false, message: "Failed to parse request data", detail: err?.message },
      { status: 400 }
    );
  }

  // 2. Validate Inputs
  if (!title || typeof title !== "string") {
    return NextResponse.json({ success: false, message: "title is required and must be a string" }, { status: 400 });
  }
  if (!description || typeof description !== "string") {
    return NextResponse.json({ success: false, message: "description is required and must be a string" }, { status: 400 });
  }
  if (!city || typeof city !== "string") {
    return NextResponse.json({ success: false, message: "city is required and must be a string" }, { status: 400 });
  }
  if (!Array.isArray(pricing) || pricing.length === 0) {
    return NextResponse.json({ success: false, message: "pricing is required and must be a non-empty array" }, { status: 400 });
  }

  const validUnits = new Set(["hour", "day", "week", "month", "year"]);
  for (const item of pricing) {
    if (item.pricePerUnit === undefined || isNaN(parseFloat(String(item.pricePerUnit)))) {
      return NextResponse.json({ success: false, message: "pricePerUnit is required and must be a number in pricing items" }, { status: 400 });
    }
    if (!item.unit || typeof item.unit !== "string") {
      return NextResponse.json({ success: false, message: "unit is required and must be a string in pricing items" }, { status: 400 });
    }
    const normalizedUnit = item.unit.toLowerCase();
    if (!validUnits.has(normalizedUnit)) {
      return NextResponse.json({ success: false, message: `Invalid pricing unit: ${item.unit}. Supported units: hour, day, week, month, year` }, { status: 400 });
    }
  }

  // 3. Optional image upload using imagekitService (Axios)
  const uploadedImages: { url: string; fileId: string }[] = [];
  if (imageFiles.length > 0) {
    try {
      for (const file of imageFiles) {
        const uploadResult = await imagekitService.uploadImage(file);
        uploadedImages.push(uploadResult);
      }
    } catch (uploadError: any) {
      console.error("ImageKit upload failed during listing creation:", uploadError);
      return NextResponse.json(
        { success: false, message: "Image upload failed. Transaction aborted.", detail: uploadError?.message },
        { status: 500 }
      );
    }
  }

  // 4. PostgreSQL Transaction
  const listingId = crypto.randomUUID();
  const dbClient = await pool.connect();
  
  try {
    await dbClient.query("BEGIN");
    
    // Insert listing into listings table
    await listingQueries.insertListing(listingId, ownerId, title, description, city, dbClient);

    // Insert pricing into listing_pricing table
    for (const item of pricing) {
      const pricingId = crypto.randomUUID();
      const priceVal = parseFloat(String(item.pricePerUnit));
      const normalizedUnit = item.unit.toLowerCase();
      await listingQueries.insertListingPricing(pricingId, listingId, priceVal, normalizedUnit, dbClient);
    }

    // Insert images into listing_images table
    for (let i = 0; i < uploadedImages.length; i++) {
      const img = uploadedImages[i];
      const imageId = crypto.randomUUID();
      const isPrimary = (i === 0);
      await listingQueries.insertListingImage(imageId, listingId, img.url, "imagekit", img.fileId, isPrimary, dbClient);
    }

    await dbClient.query("COMMIT");
  } catch (dbError: any) {
    await dbClient.query("ROLLBACK");
    console.error("PostgreSQL Transaction rolled back:", dbError);
    return NextResponse.json(
      { success: false, message: "Database transaction failed.", detail: dbError?.message },
      { status: 500 }
    );
  } finally {
    dbClient.release();
  }

  // 5. Post-transaction AI enrichment and Pinecone upload using mistralService & pineconeService (Axios)
  try {
    // Generate AI search summary
    const aiSummary = await mistralService.generateSearchSummary(title, description, city);

    if (aiSummary) {
      // Store summary and set embedding_id in listings
      await listingQueries.updateListingSearchSummary(listingId, aiSummary, listingId, pool);

      // Create embedding from Title, Description, and AI Summary
      const textToEmbed = `Title: ${title}\nDescription: ${description}\nSummary: ${aiSummary}`;
      const embedding = await mistralService.generateEmbedding(textToEmbed);

      if (embedding) {
        // Upsert vector into Pinecone using pineconeService
        await pineconeService.upsertVector(listingId, embedding, {
          listing_id: listingId,
          owner_id: ownerId,
          city: city,
          is_active: true
        });
        
        console.log(`Pinecone upsert completed successfully for listing ${listingId}`);
      }
    }
  } catch (postProcError: any) {
    // Requirements: If Pinecone (or summary/embeddings) fails, Listing should still exist, log failure, return success.
    console.error(`Post-processing failure (AI summary or Pinecone upload failed for listing ${listingId}):`, postProcError?.message || postProcError);
  }

  // 6. Return Success Response
  return NextResponse.json({
    success: true,
    listingId: listingId
  }, { status: 201 });
}

export async function GET(req: Request) {
  try {
    const result = await listingQueries.getAllActiveListings(pool);
    return NextResponse.json({ success: true, listings: result.rows }, { status: 200 });
  } catch (error: any) {
    console.error("GET Listings Error:", error);
    return NextResponse.json({ success: false, message: "Internal server error", details: error?.message }, { status: 500 });
  }
}
