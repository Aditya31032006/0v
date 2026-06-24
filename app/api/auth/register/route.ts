import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import { userQueries } from "../../../../lib/queries/userQueries";

export async function POST(req: Request) {
  try {
    const { name, username, email, password } = await req.json();

    if (!name) return NextResponse.json({ message: "Name is required" }, { status: 400 });
    if (!email) return NextResponse.json({ message: "Email is required" }, { status: 400 });
    if (!password) return NextResponse.json({ message: "Password is required" }, { status: 400 });

    // Check if user exists by email or username
    const userCheck = await userQueries.checkUserExists(email, username);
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
    const insertResult = await userQueries.insertUser(finalUsername, email, password_hash);

    const newUser = insertResult.rows[0];

    // Generate JWT
    const secret = process.env.JWT_ACCESS_SECRET || "default_secret";
    const token = jwt.sign(
      { id: newUser.id, email: newUser.email, username: newUser.username, is_verified: newUser.is_verified || false },
      secret,
      { expiresIn: "1d" }
    );

    // Set cookie and return token
    const response = NextResponse.json({
      message: "User registered successfully",
      user: newUser,
      token: token
    }, { status: 201 });

    response.cookies.set({
      name: "accessToken",
      value: token,
      httpOnly: false,
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    });

    return response;
  } catch (error: any) {
    console.error("Register Error:", error);
    return NextResponse.json({ message: "Internal server error", details: error.message }, { status: 500 });
  }
}
