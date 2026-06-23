import { NextResponse } from "next/server";
import { addressQueries } from "../../../../../lib/queries/addressQueries";

export async function PUT(req: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id: addressId } = await props.params;
    const body = await req.json();
    const { address_label, address_line_1, address_line_2, city, state, country, pincode, is_default } = body;

    // Check if the address exists and belongs to the user
    const checkRes = await addressQueries.getAddressByIdAndUserId(addressId, userId);

    if (checkRes.rows.length === 0) {
      return NextResponse.json({ message: "Address not found" }, { status: 404 });
    }

    // Safely perform partial update using COALESCE
    const updated = await addressQueries.updateAddress(addressId, userId, {
      address_label,
      address_line_1,
      address_line_2,
      city,
      state,
      country,
      pincode,
      is_default
    });

    return NextResponse.json({ address: updated.rows[0] }, { status: 200 });
  } catch (error: any) {
    console.error("PUT Address Error:", error);
    return NextResponse.json({ message: "Internal server error", details: error.message }, { status: 500 });
  }
}

export async function DELETE(req: Request, props: { params: Promise<{ id: string }> }) {
  try {
    const userId = req.headers.get("x-user-id");
    if (!userId) {
      return NextResponse.json({ message: "Unauthorized" }, { status: 401 });
    }

    const { id: addressId } = await props.params;

    // Check if the address exists and belongs to the user
    const checkRes = await addressQueries.getAddressByIdAndUserId(addressId, userId);

    if (checkRes.rows.length === 0) {
      return NextResponse.json({ message: "Address not found" }, { status: 404 });
    }

    // Delete address
    await addressQueries.deleteAddress(addressId, userId);

    return NextResponse.json({ message: "Address deleted successfully" }, { status: 200 });
  } catch (error: any) {
    console.error("DELETE Address Error:", error);
    return NextResponse.json({ message: "Internal server error", details: error.message }, { status: 500 });
  }
}
