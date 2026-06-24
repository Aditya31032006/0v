import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { userQueries } from "../../../../../lib/queries/userQueries";

export async function POST(req: Request) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { code } = await req.json();
    if (!code) {
      return NextResponse.json({ message: "Missing verification code" }, { status: 400 });
    }

    // Fetch user details from database
    const userResult = await userQueries.getUserById(userId);
    if (userResult.rows.length === 0) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const user = userResult.rows[0];

    // Check if OTP code is set
    if (!user.otp_code) {
      return NextResponse.json({ message: "No verification code was requested" }, { status: 400 });
    }

    // Verify OTP code matching and expiration
    const isCodeMatch = user.otp_code === code.trim();
    const isExpired = new Date() > new Date(user.otp_expires_at);

    if (!isCodeMatch) {
      return NextResponse.json({ message: "Invalid verification code" }, { status: 400 });
    }

    if (isExpired) {
      return NextResponse.json({ message: "Verification code has expired" }, { status: 400 });
    }

    // Mark user as verified
    const updateResult = await userQueries.updateUserVerification(user.id, true);
    const updatedUser = updateResult.rows[0];

    // Re-generate JWT
    const secret = process.env.JWT_ACCESS_SECRET || "default_secret";
    const token = jwt.sign(
      { id: updatedUser.id, email: updatedUser.email, username: updatedUser.username, is_verified: true },
      secret,
      { expiresIn: "1d" }
    );

    // Set cookie and return
    const response = NextResponse.json({
      success: true,
      message: "Email verification successful",
      user: { id: updatedUser.id, username: updatedUser.username, email: updatedUser.email, is_verified: true }
    }, { status: 200 });

    response.cookies.set({
      name: "accessToken",
      value: token,
      httpOnly: false,
      path: "/",
      maxAge: 60 * 60 * 24, // 1 day
    });

    return response;
  } catch (error: any) {
    console.error("Confirm Verify Email Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
