import { NextResponse } from "next/server";
import jwt from "jsonwebtoken";
import { userQueries } from "../../../../lib/queries/userQueries";

export async function GET(req: Request) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    // Fetch user details from database
    const userResult = await userQueries.getUserById(userId);
    if (userResult.rows.length === 0) {
      return NextResponse.json({ message: "User not found" }, { status: 404 });
    }

    const user = userResult.rows[0];
    return NextResponse.json({
      success: true,
      user: {
        id: user.id,
        username: user.username,
        email: user.email,
        is_verified: user.is_verified
      }
    }, { status: 200 });
  } catch (error: any) {
    console.error("GET User Profile Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}

export async function PUT(req: Request) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { name, email } = await req.json();
    if (!name || !email) {
      return NextResponse.json({ message: "Missing name or email" }, { status: 400 });
    }

    // Check if the email or username is already taken by another user
    const checkUser = await userQueries.checkUserExists(email, name);
    if (checkUser.rows.length > 0) {
      const existing = checkUser.rows[0];
      if (existing.id !== userId) {
        if (existing.email === email.toLowerCase()) {
          return NextResponse.json({ message: "Email is already in use by another account" }, { status: 400 });
        }
        return NextResponse.json({ message: "Username is already taken" }, { status: 400 });
      }
    }

    // Update in database
    const updateResult = await userQueries.updateUserProfile(userId, name, email);
    const updatedUser = updateResult.rows[0];

    // Re-generate JWT
    const secret = process.env.JWT_ACCESS_SECRET || "default_secret";
    const token = jwt.sign(
      { id: updatedUser.id, email: updatedUser.email, username: updatedUser.username, is_verified: updatedUser.is_verified },
      secret,
      { expiresIn: "1d" }
    );

    const response = NextResponse.json({
      success: true,
      message: "Profile updated successfully",
      user: {
        id: updatedUser.id,
        username: updatedUser.username,
        email: updatedUser.email,
        is_verified: updatedUser.is_verified
      }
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
    console.error("PUT User Profile Error:", error);
    return NextResponse.json({ message: "Internal server error", details: error.message }, { status: 500 });
  }
}
