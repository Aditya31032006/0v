import { NextResponse } from "next/server";
import { mistralService } from "../../../../lib/services/mistralService";
import { pineconeService } from "../../../../lib/services/pineconeService";
import { listingQueries } from "../../../../lib/queries/listingQueries";
import { addressQueries } from "../../../../lib/queries/addressQueries";
import { pool } from "../../../../lib/db";

export async function GET(req: Request) {
  try {
    const { searchParams } = new URL(req.url);
    const q = searchParams.get("q") || "";
    let city = searchParams.get("city") || "";
    const limitStr = searchParams.get("limit") || "10";
    
    // Parse limit
    let limit = parseInt(limitStr, 10);
    if (isNaN(limit) || limit <= 0) {
      limit = 10;
    }
    limit = Math.min(limit, 100);

    // Validate query parameter
    if (!q.trim()) {
      return NextResponse.json(
        { success: false, message: "Query parameter 'q' is required for search" },
        { status: 400 }
      );
    }

    // 1. Resolve user's city from default address if logged in and no city is explicitly passed
    const userId = req.headers.get("x-user-id");
    let resolvedFromAddress = false;
    if (userId && !city) {
      try {
        const addressRes = await addressQueries.getDefaultAddressByUserId(userId, pool);
        if (addressRes.rows && addressRes.rows.length > 0) {
          city = addressRes.rows[0].city || "";
          resolvedFromAddress = true;
        }
      } catch (err) {
        console.error("Error resolving user default address for search:", err);
      }
    }

    // 2. Generate text embedding for the search query
    const embedding = await mistralService.generateEmbedding(q);
    if (!embedding) {
      throw new Error("Failed to generate embedding for search query");
    }

    // 3. Build metadata filter for Pinecone
    const filter: Record<string, any> = {
      is_active: { "$eq": true }
    };
    if (city) {
      filter.city = { "$eq": city };
    }

    const minScoreStr = searchParams.get("minScore") || "";
    let minScore = parseFloat(minScoreStr);
    if (isNaN(minScore) || minScore < 0 || minScore > 1) {
      minScore = 0.62;
    }

    // 3. Query vector database
    const matches = await pineconeService.queryVectors(embedding, limit, filter);
    
    // Filter out matches below the similarity score threshold to avoid irrelevant matches (e.g. searching for "cars" yielding drones)
    const filteredMatches = matches.filter((m: any) => m.score >= minScore);
    
    if (!filteredMatches || filteredMatches.length === 0) {
      return NextResponse.json({ success: true, listings: [] }, { status: 200 });
    }

    // 4. Extract IDs
    const matchedIds = filteredMatches.map((m: any) => m.id);

    // 5. Fetch hydrated listings from PostgreSQL
    const dbResult = await listingQueries.getListingsByIds(matchedIds, pool);
    const listings = dbResult.rows || [];

    // Map rows by ID for quick lookup
    const listingsMap = new Map<string, any>();
    listings.forEach((row: any) => {
      listingsMap.set(row.id, row);
    });

    // 6. Sort results to match similarity ranking returned by Pinecone and inject similarity score
    const orderedListings = filteredMatches
      .map((match: any) => {
        const listing = listingsMap.get(match.id);
        if (!listing) return null;
        return {
          ...listing,
          score: match.score
        };
      })
      .filter((item: any) => item !== null);

    // 7. Apply hybrid relevance check for borderline similarity scores (between minScore and 0.65)
    // If score is borderline, require at least one concept/keyword overlap to avoid false positives
    const finalListings = orderedListings.filter((l: any) => {
      if (l.score >= 0.65) return true; // High confidence matches are always allowed
      return hasKeywordOverlap(q, l);
    });

    return NextResponse.json(
      {
        success: true,
        resolvedCity: resolvedFromAddress ? city : undefined,
        listings: finalListings
      },
      { status: 200 }
    );
  } catch (error: any) {
    console.error("Semantic Search API Error:", error?.message || error);
    return NextResponse.json(
      { success: false, message: "Internal server error during semantic search", detail: error?.message },
      { status: 500 }
    );
  }
}

function hasKeywordOverlap(query: string, listing: any): boolean {
  const stopWords = new Set([
    "a", "about", "above", "after", "again", "against", "all", "am", "an", "and", "any", "are", "arent", "as", "at", 
    "be", "because", "been", "before", "being", "below", "between", "both", "but", "by", "cant", "cannot", "could", 
    "couldnt", "did", "didnt", "do", "does", "doesnt", "doing", "dont", "down", "during", "each", "few", "for", 
    "from", "further", "had", "hadnt", "has", "hasnt", "have", "havent", "having", "he", "hed", "hell", "hes", 
    "her", "here", "heres", "hers", "herself", "him", "himself", "his", "how", "hows", "i", "id", "ill", "im", 
    "ive", "if", "in", "into", "is", "isnt", "it", "its", "itself", "lets", "me", "more", "most", "mustnt", "my", 
    "myself", "no", "nor", "not", "of", "off", "on", "once", "only", "or", "other", "ought", "our", "ours", 
    "ourselves", "out", "over", "own", "same", "shant", "she", "shed", "shell", "shes", "should", "shouldnt", 
    "so", "some", "such", "than", "that", "thats", "the", "their", "theirs", "them", "themselves", "then", "there", 
    "theres", "these", "they", "theyd", "theyll", "theyre", "theyve", "this", "those", "through", "to", "too", 
    "under", "until", "up", "very", "was", "wasnt", "we", "wed", "well", "were", "weve", "werent", "what", 
    "whats", "when", "whens", "where", "wheres", "which", "while", "who", "whos", "whom", "why", "whys", "with", 
    "wont", "would", "wouldnt", "you", "youd", "youll", "youre", "youve", "your", "yours", "yourself", "yourselves"
  ]);

  // Tokenize query
  const queryTokens = query
    .toLowerCase()
    .replace(/[^\w\s]/g, "")
    .split(/\s+/)
    .filter(token => token.length > 2 && !stopWords.has(token));

  if (queryTokens.length === 0) return true;

  const title = listing.title || "";
  const description = listing.description || "";
  const summary = listing.search_summary || "";
  const textContent = `${title} ${description} ${summary}`.toLowerCase();

  return queryTokens.some(token => {
    const stem = token.endsWith("s") && token.length > 3 ? token.slice(0, -1) : token;
    const regex = new RegExp(`\\b(${stem}|${token})\\b`, "i");
    return regex.test(textContent);
  });
}
