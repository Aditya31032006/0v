import { NextResponse } from "next/server";
import { query } from "../../../lib/db";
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
    // Fetch all bookings where renter_id IS NULL (available for rent)
    // and join with booking_pricing to get the price
    const result = await query(`
      SELECT b.*, p.price_per_unit, p.unit as price_unit 
      FROM bookings b 
      LEFT JOIN booking_pricing p ON b.id = p.booking_id 
      WHERE b.renter_id IS NULL AND b.status = 'pending'
      ORDER BY b.created_at DESC
    `);
    return NextResponse.json({ bookings: result.rows }, { status: 200 });
  } catch (error) {
    console.error("GET Bookings Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function POST(req: Request) {
  try {
    const user = getUserFromToken(req);
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const body = await req.json();
    const { product_name, product_description, start_date, duration_value, duration_unit, price_per_unit } = body;

    if (!product_name || !start_date || !duration_value || !duration_unit || price_per_unit === undefined) {
      return NextResponse.json({ message: "Missing required fields" }, { status: 400 });
    }

    // Ensure correct types before inserting
    const parsedDuration = parseInt(String(duration_value), 10);
    const parsedPrice = parseFloat(String(price_per_unit));
    // Parse date — frontend sends YYYY-MM-DD, DB expects TIMESTAMP
    const parsedDate = new Date(start_date).toISOString();

    const bookingResult = await query(
      `INSERT INTO bookings (owner_id, product_name, product_description, start_date, duration_value, duration_unit, status)
       VALUES ($1, $2, $3, $4, $5, $6, 'pending') RETURNING *`,
      [user.id, product_name, product_description || '', parsedDate, parsedDuration, duration_unit]
    );

    const booking = bookingResult.rows[0];

    // Insert pricing into booking_pricing
    await query(
      `INSERT INTO booking_pricing (booking_id, price_per_unit, unit)
       VALUES ($1, $2, $3)`,
      [booking.id, parsedPrice, duration_unit]
    );

    return NextResponse.json({ booking }, { status: 201 });
  } catch (error: any) {
    console.error("POST Bookings Error:", error?.message || error);
    return NextResponse.json({ message: "Internal server error", detail: error?.message }, { status: 500 });
  }
}
