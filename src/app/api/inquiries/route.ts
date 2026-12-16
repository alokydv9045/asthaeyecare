import { NextResponse } from "next/server";
import { connectToDatabase } from "@/lib/mongoose";
import { Inquiry } from "@/models/Inquiry";
import { inquirySchema } from "@/lib/validations/inquiry";
import { isAdminAuthenticated } from "@/lib/auth";

export async function POST(req: Request) {
  try {
    const body = await req.json();
    const parsed = inquirySchema.safeParse({
      name: body.name,
      phone: body.phone,
      email: body.email ?? "",
      subject: body.subject,
      message: body.message,
    });

    if (!parsed.success) {
      const firstIssue = parsed.error.issues[0]?.message || "Invalid inquiry data";
      return NextResponse.json(
        { success: false, error: firstIssue },
        { status: 400 }
      );
    }

    await connectToDatabase();
    const inquiry = await Inquiry.create(parsed.data);

    return NextResponse.json(
      { success: true, data: inquiry },
      { status: 201 }
    );
  } catch (error) {
    console.error("Inquiry Create Error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to submit inquiry right now." },
      { status: 500 }
    );
  }
}

export async function GET() {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    return NextResponse.json(
      { success: false, error: "Unauthorized" },
      { status: 401 }
    );
  }

  try {
    await connectToDatabase();
    const inquiries = await Inquiry.find().sort({ createdAt: -1 });
    return NextResponse.json({ success: true, data: inquiries });
  } catch (error) {
    console.error("Inquiry Fetch Error:", error);
    return NextResponse.json(
      { success: false, error: "Unable to load inquiries." },
      { status: 500 }
    );
  }
}
