import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongoose";
import { Appointment } from "@/models/Appointment";
import { appointmentSchema } from "@/lib/validations/appointment";
import { isAdminAuthenticated } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();

    const parsed = appointmentSchema.safeParse({
      name: body.fullName,
      phone: body.phone,
      email: body.email ?? "",
      age: Number.parseInt(String(body.age), 10),
      gender: body.gender,
      department: body.department,
      date: new Date(body.date),
      timeSlot: body.timeSlot,
      reason: body.reason,
      isUrgent: body.isUrgent === "true" || body.isUrgent === true,
    });

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid appointment details";
      return NextResponse.json(
        { success: false, error: firstIssue },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const appointment = await Appointment.create(parsed.data);

    return NextResponse.json(
      { success: true, data: appointment },
      { status: 201 }
    );
  } catch (error) {
    console.error("Booking Error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to process appointment request right now." },
      { status: 500 }
    );
  }
}

export async function GET(req: Request) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    await connectToDatabase();

    const { searchParams } = new URL(req.url);
    const filter = searchParams.get("filter") || "all";

    const query: Record<string, unknown> = {};
    if (filter === "urgent") query.isUrgent = true;
    else if (filter === "pending" || filter === "confirmed" || filter === "cancelled") {
      query.status = filter;
    }

    const appointments = await Appointment.find(query).sort({
      createdAt: -1,
      date: 1,
    });

    return NextResponse.json({ success: true, data: appointments });
  } catch (error) {
    console.error("Appointments Fetch Error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to load appointments." },
      { status: 500 }
    );
  }
}
