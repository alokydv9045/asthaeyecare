import { NextResponse } from "next/server";
import mongoose from "mongoose";
import { connectToDatabase } from "@/lib/mongoose";
import { Appointment } from "@/models/Appointment";
import { appointmentStatusSchema } from "@/lib/validations/appointment";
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
        { success: false, error: "Invalid appointment ID" },
        { status: 400 }
      );
    }

    const body = await req.json();
    const parsed = appointmentStatusSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { success: false, error: "Invalid appointment status" },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const updated = await Appointment.findByIdAndUpdate(
      id,
      { status: parsed.data.status },
      { new: true }
    );

    if (!updated) {
      return NextResponse.json(
        { success: false, error: "Appointment not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: updated });
  } catch (error) {
    console.error("Appointment Update Error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to update appointment status." },
      { status: 500 }
    );
  }
}

export async function DELETE(
  _req: Request,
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
        { success: false, error: "Invalid appointment ID" },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const deleted = await Appointment.findByIdAndDelete(id);

    if (!deleted) {
      return NextResponse.json(
        { success: false, error: "Appointment not found" },
        { status: 404 }
      );
    }

    return NextResponse.json({ success: true, data: null });
  } catch (error) {
    console.error("Appointment Delete Error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to delete appointment." },
      { status: 500 }
    );
  }
}
