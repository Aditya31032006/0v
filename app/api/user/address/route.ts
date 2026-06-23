import { NextResponse } from "next/server";
import { addressQueries } from "../../../../lib/queries/addressQueries";

export async function GET(req: Request) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const result = await addressQueries.getAddressesByUserId(userId);
    return NextResponse.json({ addresses: result.rows }, { status: 200 });
  } catch (error: any) {
    console.error("GET Address Error:", error);
    return NextResponse.json({ message: "Internal server error", details: error.message }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const { address_label, address_line_1, address_line_2, city, state, country, pincode } = body;

    if (!address_line_1 || !city || !state || !country || !pincode) {
      return NextResponse.json({ message: "Missing required address fields" }, { status: 400 });
    }

    const result = await addressQueries.insertAddress(
      userId,
      address_label,
      address_line_1,
      address_line_2 || '',
      city,
      state,
      country,
      pincode
    );

    return NextResponse.json({ address: result.rows[0] }, { status: 201 });
  } catch (error: any) {
    console.error("POST Address Error:", error);
    return NextResponse.json({ message: "Internal server error", details: error.message }, { status: 500 });
  }
}
