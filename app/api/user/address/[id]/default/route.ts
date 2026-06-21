import { NextResponse } from "next/server";
import { query } from "../../../../../../lib/db";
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

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const user = getUserFromToken(req);
    if (!user) return NextResponse.json({ message: "Unauthorized" }, { status: 401 });

    const { id: addressId } = await props.params;

    // First, set all addresses for this user to is_default = false
    await query("UPDATE addresses SET is_default = false WHERE user_id = $1", [user.id]);
    
    // Then set the specific one to true
    await query("UPDATE addresses SET is_default = true WHERE id = $1 AND user_id = $2", [addressId, user.id]);

    return NextResponse.json({ message: "Default address updated" }, { status: 200 });
  } catch (error) {
    console.error("PUT Address Default Error:", error);
    return NextResponse.json({ message: "Internal server error" }, { status: 500 });
  }
}
