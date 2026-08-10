import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { connectToDatabase } from "@/lib/mongoose";
import { Appointment } from "@/models/Appointment";
import { format } from "date-fns";
import { Badge } from "@/components/ui/badge";
import { Calendar, Clock, User, Phone, Stethoscope, AlertTriangle, FileText, Video } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { FilterSelect } from "./FilterSelect";

export const dynamic = "force-dynamic";

export default async function AdminDashboardPage(props: { searchParams: Promise<{ filter?: string }> }) {
  const cookieStore = await cookies();
  const hasAuth = cookieStore.has("admin_auth");
  
  if (!hasAuth) {
    redirect("/admin/login");
  }

  // Fetch appointments directly in RSC
  await connectToDatabase();
  
  const searchParams = await props.searchParams;
  const filter = searchParams.filter || "all";
  
  let query: any = {};
  if (filter === "urgent") query.isUrgent = true;
  else if (filter === "pending") query.status = "pending";
  else if (filter === "confirmed") query.status = "confirmed";
  else if (filter === "cancelled") query.status = "cancelled";

  const appointmentsData = await Appointment.find(query).sort({ createdAt: -1 });
  
  // Need to parse to plain objects for client components if we were passing them, 
  // but here we map over them directly in server component.
  const appointments = JSON.parse(JSON.stringify(appointmentsData));

  return (
    <div className="container max-w-screen-xl mx-auto px-4 md:px-6 py-10">
      <div className="mb-8 flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <div>
          <h1 className="font-heading text-3xl font-bold text-primary">Appointments Dashboard</h1>
          <p className="text-muted-foreground mt-1">Manage and view all incoming patient bookings.</p>
        </div>
        <div className="flex flex-col sm:flex-row items-end sm:items-center gap-3">
          <FilterSelect />
          <div className="bg-white border rounded-xl px-4 py-2 shadow-sm text-sm font-medium whitespace-nowrap">
            Total: <span className="text-primary font-bold">{appointments.length}</span>
          </div>
        </div>
      </div>

      {appointments.length === 0 ? (
        <div className="text-center py-20 bg-white border border-dashed rounded-3xl">
          <Calendar className="size-12 mx-auto text-muted-foreground/30 mb-4" />
          <h3 className="text-lg font-semibold text-foreground">No appointments yet</h3>
          <p className="text-muted-foreground mt-1">When patients book slots, they will appear here.</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {appointments.map((apt: any) => (
            <AnimatedSection key={apt._id} className="h-full">
              <div className={`h-full bg-white border rounded-2xl p-6 shadow-sm flex flex-col relative overflow-hidden transition-shadow hover:shadow-md ${apt.isUrgent ? 'border-rose-200' : 'border-[#F3F2EE]'}`}>
                {apt.isUrgent && (
                  <div className="absolute top-0 right-0 bg-rose-500 text-white text-[10px] font-bold uppercase tracking-wider px-3 py-1 rounded-bl-xl">
                    <span className="flex items-center gap-1"><AlertTriangle className="size-3" /> Urgent</span>
                  </div>
                )}
                
                <div className="flex items-start justify-between mb-4 mt-2">
                  <div>
                    <h3 className="font-semibold text-lg text-primary">{apt.name}</h3>
                    <div className="flex items-center text-xs text-muted-foreground mt-1 gap-2">
                      <span className="flex items-center"><User className="size-3 mr-1" /> {apt.age} yrs, {apt.gender}</span>
                    </div>
                  </div>
                  <Badge variant="secondary" className="bg-primary/10 text-primary capitalize text-xs">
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
                  
                  <div className="grid grid-cols-2 gap-2">
                    <div className="flex items-center text-xs text-muted-foreground bg-muted/50 px-2 py-1.5 rounded-md">
                      <Phone className="size-3 mr-1.5" />
                      {apt.phone}
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground bg-muted/50 px-2 py-1.5 rounded-md">
                      <Stethoscope className="size-3 mr-1.5" />
                      {apt.department}
                    </div>
                  </div>
                  
                  <div className="bg-muted/30 p-3 rounded-xl border border-border/50 flex-1">
                    <div className="flex items-center text-xs font-semibold text-primary mb-1">
                      <FileText className="size-3 mr-1" /> Reason for Visit
                    </div>
                    <p className="text-sm text-muted-foreground leading-relaxed line-clamp-3">
                      {apt.reason}
                    </p>
                  </div>
                </div>
                <div className="mt-5 pt-4 border-t border-border/50 flex flex-col gap-3">
                  <a href={`https://meet.google.com/new`} target="_blank" rel="noopener noreferrer" className="w-full flex items-center justify-center gap-2 bg-[#235056] hover:bg-[#1A3B40] text-white py-2.5 rounded-xl text-sm font-semibold transition-colors shadow-sm">
                    <Video className="size-4" /> Start Video Call
                  </a>
                  <div className="text-[10px] text-muted-foreground text-center font-medium">
                    Booked: {format(new Date(apt.createdAt), "MMM dd, yyyy 'at' hh:mm a")}
                  </div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      )}
    </div>
  );
}
