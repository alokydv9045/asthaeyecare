import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongoose";
import { Appointment } from "@/models/Appointment";
import { appointmentSchema } from "@/lib/validations/appointment";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    
    // Validate with Zod
    const validatedData = appointmentSchema.parse({
      name: body.fullName,
      phone: body.phone,
      email: body.email,
      age: parseInt(body.age),
      gender: body.gender,
      department: body.department,
      date: new Date(body.date),
      timeSlot: body.timeSlot,
      reason: body.reason,
      isUrgent: body.isUrgent === "true" || body.isUrgent === true
    });

    await connectToDatabase();

    const appointment = await Appointment.create(validatedData);

    // TODO: Trigger Email / WhatsApp Notification here

    return NextResponse.json(
      { success: true, data: appointment },
      { status: 201 }
    );
  } catch (error: any) {
    console.error("Booking Error:", error);
    return NextResponse.json(
      { success: false, error: error?.message || "Internal Server Error" },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  // In a real app, this should be protected by Auth (e.g., NextAuth session check)
  try {
    await connectToDatabase();
    
    // Fetch pending and upcoming appointments
    const appointments = await Appointment.find().sort({ date: 1, timeSlot: 1 });
    
    return NextResponse.json({ success: true, data: appointments });
  } catch (error) {
    return NextResponse.json(
      { success: false, error: "Internal Server Error" },
      { status: 500 }
    );
  }
}
