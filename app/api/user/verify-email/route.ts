import { NextResponse } from "next/server";
import { userQueries } from "../../../../lib/queries/userQueries";
import { mailService } from "../../../../lib/services/mailService";

export async function POST(req: Request) {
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

    // Generate 6-digit OTP
    const otp = Math.floor(100000 + Math.random() * 900000).toString();
    const expiresAt = new Date(Date.now() + 10 * 60 * 1000); // 10 minutes from now

    // Update OTP in database
    await userQueries.updateUserOtp(user.id, otp, expiresAt);

    // Send verification email
    const emailSent = await mailService.sendOtpEmail(user.email, otp, user.username);
    if (!emailSent) {
      return NextResponse.json({ message: "Failed to send verification email" }, { status: 500 });
    }

    return NextResponse.json({
      success: true,
      message: "Verification code sent to your email",
      email: user.email
    }, { status: 200 });
  } catch (error: any) {
    console.error("Trigger Verify Email OTP Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
