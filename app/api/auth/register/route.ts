import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { query } from "../../../../lib/db";

export async function POST(req: Request) {
  try {
    const { name, username, email, password } = await req.json();

    if (!name) return NextResponse.json({ message: "Name is required" }, { status: 400 });
    if (!email) return NextResponse.json({ message: "Email is required" }, { status: 400 });
    if (!password) return NextResponse.json({ message: "Password is required" }, { status: 400 });

    // Check if user exists by email or username
    const userCheck = await query(
      "SELECT * FROM users WHERE email = $1 OR LOWER(username) = $2",
      [email.toLowerCase(), (username || "").toLowerCase().trim()]
    );
    if (userCheck.rows.length > 0) {
      const existing = userCheck.rows[0];
      if (existing.email === email.toLowerCase()) {
        return NextResponse.json({ message: "User with this email already exists" }, { status: 400 });
      }
      return NextResponse.json({ message: "Username is already taken" }, { status: 400 });
    }

    // Hash password
    const password_hash = await bcrypt.hash(password, 10);

    // Use custom username, fallback to email prefix + random suffix if not provided
    const finalUsername = username ? username.trim() : (email.split('@')[0] + Math.floor(Math.random() * 10000));

    // Insert user
    const insertResult = await query(
      "INSERT INTO users (username, email, password_hash) VALUES ($1, $2, $3) RETURNING id, username, email",
      [finalUsername, email.toLowerCase(), password_hash]
    );

    const newUser = insertResult.rows[0];

    return NextResponse.json({ message: "User registered successfully", user: newUser }, { status: 201 });
  } catch (error: any) {
    console.error("Register Error:", error);
    return NextResponse.json({ message: "Internal server error", details: error.message }, { status: 500 });
  }
}
