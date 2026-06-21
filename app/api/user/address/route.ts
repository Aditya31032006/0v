import { NextResponse } from "next/server";
import { query } from "../../../../lib/db";
import jwt from "jsonwebtoken";

const secret = process.env.JWT_ACCESS_SECRET || "default_secret";

function getUserFromToken(req: Request) {
  const cookieHeader = req.headers.get("cookie");
  if (!cookieHeader) return null;
  const match = cookieHeader.match(/accessToken=([^;]+)/);
  if (!match) return null;
  const token = match[1];
  try {
    return jwt.verify(token, secret) as any;
  } catch (err) {
    return null;
  }
}

export async function GET(req: Request) {
  try {
    const user = getUserFromToken(req);
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const result = await query("SELECT * FROM addresses WHERE user_id = $1", [user.id]);
    return NextResponse.json({ addresses: result.rows }, { status: 200 });
  } catch (error) {
    console.error("GET Address Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = getUserFromToken(req);
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { address_label, address_line_1, address_line_2, city, state, country, pincode } = body;

    const result = await query(
      `INSERT INTO addresses (user_id, address_label, address_line_1, address_line_2, city, state, country, pincode)
       VALUES ($1, $2, $3, $4, $5, $6, $7, $8) RETURNING *`,
      [user.id, address_label || 'Home', address_line_1, address_line_2, city, state, country, pincode]
    );

    return NextResponse.json({ address: result.rows[0] }, { status: 201 });
  } catch (error) {
    console.error("POST Address Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
