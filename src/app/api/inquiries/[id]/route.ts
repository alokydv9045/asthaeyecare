import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongoose";
import { Inquiry } from "@/models/Inquiry";
import { inquiryStatusSchema } from "@/lib/validations/inquiry";
import { isAdminAuthenticated } from "@/lib/auth";

export async function PATCH(
  req: Request,
  context: { params: Promise<{ id: string }> }
) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    const { id } = await context.params;
    if (!mongoose.Types.ObjectId.isValid(id)) {
      return NextResponse.json(
        { success: false, error: "Invalid inquiry ID" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const parsed = inquiryStatusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid inquiry status" },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const updated = await Inquiry.findByIdAndUpdate(
      id,
      { status: parsed.data.status },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Inquiry not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Inquiry Update Error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to update inquiry status." },
      { status: 500 }
    );
  }
}
