import { redirect } from "next/navigation";
import { connectToDatabase } from "@/lib/mongoose";
import { Appointment } from "@/models/Appointment";
import { Inquiry } from "@/models/Inquiry";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import {
  Calendar,
  Clock,
  User,
  Phone,
  Eye,
  AlertTriangle,
  FileText,
  MessageSquare,
} from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { FilterSelect } from "./FilterSelect";
import { isAdminAuthenticated } from "@/lib/auth";
import {
  AppointmentStatusActions,
  InquiryStatusAction,
} from "./AdminActionsClient";
import { CLINIC_INFO } from "@/config/clinic";

export const dynamic = "force-dynamic";

interface SerializedAppointment {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  age: number;
  gender: string;
  department: string;
  date: string;
  timeSlot: string;
  reason: string;
  isUrgent: boolean;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: string;
}

interface SerializedInquiry {
  _id: string;
  name: string;
  phone: string;
  email?: string;
  subject: string;
  message: string;
  status: "new" | "resolved";
  createdAt: string;
}

export default async function AdminDashboardPage(props: {
  searchParams: Promise<{ filter?: string }>;
}) {
  const authenticated = await isAdminAuthenticated();
  if (!authenticated) {
    redirect("/admin/login");
  }

  const searchParams = await props.searchParams;
  const filter = searchParams.filter || "all";

  let appointments: SerializedAppointment[] = [];
  let inquiries: SerializedInquiry[] = [];
  let dbError = false;

  try {
    await connectToDatabase();

    const query: Record<string, unknown> = {};
    if (filter === "urgent") query.isUrgent = true;
    else if (
      filter === "pending" ||
      filter === "confirmed" ||
      filter === "cancelled"
    ) {
      query.status = filter;
    }

    const [appointmentsData, inquiriesData] = await Promise.all([
      Appointment.find(query).sort({ createdAt: -1 }),
      Inquiry.find().sort({ createdAt: -1 }).limit(25),
    ]);

    appointments = JSON.parse(JSON.stringify(appointmentsData));
    inquiries = JSON.parse(JSON.stringify(inquiriesData));
  } catch (error) {
    console.error("Admin Dashboard DB Error:", error);
    dbError = true;
  }

  return (
    <div className="container max-w-screen-xl mx-auto px-4 md:px-6 py-10 space-y-12">
      {dbError && (
        <div className="p-4 rounded-2xl bg-rose-50 border border-rose-200 text-rose-800 text-sm">
          Unable to connect to MongoDB. Verify <code>MONGODB_URI</code> is running and configured.
        </div>
      )}

      {/* Appointments Section */}
      <div>
        <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div>
            <h1 className="font-heading text-3xl font-bold text-primary">
              {CLINIC_INFO.name} — Appointments
            </h1>
            <p className="text-muted-foreground mt-1">
              Review incoming eye checkup requests and update booking statuses.
            </p>
          </div>
          <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
            <FilterSelect />
            <div className="bg-white border rounded-xl px-4 py-2 shadow-sm text-sm font-medium whitespace-nowrap">
              Total:{" "}
              <span className="text-primary font-bold">
                {appointments.length}
              </span>
            </div>
          </div>
        </div>

        {appointments.length === 0 ? (
          <div className="text-center py-16 bg-white border border-dashed rounded-3xl">
            <Calendar className="size-12 mx-auto text-muted-foreground/30 mb-4" />
            <h3 className="text-lg font-semibold text-foreground">
              No eye checkup bookings match this view
            </h3>
            <p className="text-muted-foreground mt-1">
              New patient bookings will appear here automatically.
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {appointments.map((apt) => (
              <AnimatedSection key={apt._id} className="h-full py-0 md:py-0">
                <div
                  className={`h-full bg-white border rounded-2xl p-6 shadow-sm flex flex-col relative overflow-hidden transition-shadow hover:shadow-md ${
                    apt.isUrgent ? "border-rose-200" : "border-[#F3F2EE]"
                  }`}
                >
                  {apt.isUrgent && (
                    <div className="absolute top-0 right-0 bg-rose-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl">
                      <span className="flex items-center gap-1">
                        <AlertTriangle className="size-3" /> Urgent
                      </span>
                    </div>
                  )}

                  <div className="flex items-start justify-between mb-4 mt-2">
                    <div>
                      <h3 className="font-semibold text-lg text-primary">
                        {apt.name}
                      </h3>
                      <div className="flex items-center text-xs text-muted-foreground mt-1 gap-2">
                        <span className="flex items-center">
                          <User className="size-3 mr-1" /> {apt.age} yrs,{" "}
                          {apt.gender}
                        </span>
                      </div>
                    </div>
                    <Badge
                      variant="secondary"
                      className={`capitalize text-xs ${
                        apt.status === "confirmed"
                          ? "bg-emerald-100 text-emerald-800"
                          : apt.status === "cancelled"
                          ? "bg-rose-100 text-rose-800"
                          : "bg-primary/10 text-primary"
                      }`}
                    >
                      {apt.status}
                    </Badge>
                  </div>

                  <div className="space-y-4 flex-1">
                    <div className="flex flex-col gap-2.5 bg-accent/5 border border-accent/10 p-3.5 rounded-xl">
                      <div className="flex items-center text-sm font-semibold text-foreground">
                        <Calendar className="size-4 mr-2.5 text-accent" />
                        {format(new Date(apt.date), "EEEE, MMMM dd, yyyy")}
                      </div>
                      <div className="flex items-center text-sm font-semibold text-foreground">
                        <Clock className="size-4 mr-2.5 text-accent" />
                        {apt.timeSlot}
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-2">
                      <a
                        href={`tel:+91${apt.phone}`}
                        className="flex items-center text-xs text-primary font-semibold bg-muted/50 px-2.5 py-1.5 rounded-md hover:underline"
                      >
                        <Phone className="size-3 mr-1.5" />
                        {apt.phone}
                      </a>
                      <div className="flex items-center text-xs text-muted-foreground bg-muted/50 px-2.5 py-1.5 rounded-md">
                        <Eye className="size-3 mr-1.5 shrink-0" />
                        <span className="truncate">{apt.department}</span>
                      </div>
                    </div>

                    <div className="bg-muted/30 p-3 rounded-xl border border-border/50 flex-1">
                      <div className="flex items-center text-xs font-semibold text-primary mb-1">
                        <FileText className="size-3 mr-1" /> Vision Concern
                      </div>
                      <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                        {apt.reason}
                      </p>
                    </div>
                  </div>

                  <div className="mt-5 pt-4 border-t border-border/50 flex flex-col gap-3">
                    <AppointmentStatusActions
                      id={apt._id}
                      currentStatus={apt.status}
                    />
                    <div className="text-[10px] text-muted-foreground text-center font-medium">
                      Booked:{" "}
                      {format(
                        new Date(apt.createdAt),
                        "MMM dd, yyyy 'at' hh:mm a"
                      )}
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        )}
      </div>

      {/* Contact Inquiries Section */}
      <div>
        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="font-heading text-2xl font-bold text-primary flex items-center gap-2">
              <MessageSquare className="size-5 text-accent" /> Contact Inquiries
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Messages submitted from the Contact page.
            </p>
          </div>
          <div className="bg-white border rounded-xl px-4 py-2 shadow-sm text-sm font-medium">
            Showing:{" "}
            <span className="text-primary font-bold">{inquiries.length}</span>
          </div>
        </div>

        {inquiries.length === 0 ? (
          <div className="text-center py-12 bg-white border border-dashed rounded-3xl text-sm text-muted-foreground">
            No inquiries received yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {inquiries.map((inq) => (
              <div
                key={inq._id}
                className="bg-white border border-[#F3F2EE] rounded-2xl p-5 shadow-2xs flex flex-col justify-between gap-4"
              >
                <div className="space-y-2">
                  <div className="flex items-start justify-between gap-2">
                    <div>
                      <h3 className="font-semibold text-primary">{inq.name}</h3>
                      <p className="text-xs text-muted-foreground">
                        {inq.subject} •{" "}
                        <a href={`tel:+91${inq.phone}`} className="underline">
                          {inq.phone}
                        </a>
                        {inq.email ? ` • ${inq.email}` : ""}
                      </p>
                    </div>
                    <Badge
                      variant="secondary"
                      className={`capitalize text-xs ${
                        inq.status === "resolved"
                          ? "bg-emerald-100 text-emerald-800"
                          : "bg-amber-100 text-amber-800"
                      }`}
                    >
                      {inq.status}
                    </Badge>
                  </div>
                  <p className="text-sm text-muted-foreground leading-relaxed bg-muted/30 p-3 rounded-xl">
                    {inq.message}
                  </p>
                </div>
                <div className="flex items-center justify-between text-[11px] text-muted-foreground">
                  <span>
                    {format(new Date(inq.createdAt), "MMM dd, yyyy 'at' hh:mm a")}
                  </span>
                  <InquiryStatusAction
                    id={inq._id}
                    currentStatus={inq.status}
                  />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
