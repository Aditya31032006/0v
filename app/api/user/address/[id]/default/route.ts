import { NextResponse } from "next/server";
import { addressQueries } from "../../../../../../lib/queries/addressQueries";

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id: addressId } = await props.params;

    // 1. Check if target address exists and belongs to the user
    const checkRes = await addressQueries.getAddressByIdAndUserId(addressId, userId);

    if (checkRes.rows.length === 0) {
      return NextResponse.json({ message: "Address not found" }, { status: 404 });
    }

    // 2. Set all addresses for this user to is_default = false
    await addressQueries.setAllAddressesNonDefault(userId);
    
    // 3. Set the specific address to is_default = true
    await addressQueries.setAddressDefault(addressId, userId);

    return NextResponse.json({ message: "Default address updated" }, { status: 200 });
  } catch (error: any) {
    console.error("PUT Address Default Error:", error);
    return NextResponse.json({ message: "Internal server error", details: error.message }, { status: 500 });
  }
}
