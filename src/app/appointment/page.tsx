"use client";

import { Suspense, useState, useSyncExternalStore } from "react";
import { useSearchParams } from "next/navigation";
import { toast } from "@/components/ui/toast";
import { User, Eye, Calendar as CalendarIcon, Loader2, Phone } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { APPOINTMENT_DEPARTMENTS, CLINIC_INFO } from "@/config/clinic";

const TIME_SLOTS = [
  "09:00 AM - 09:30 AM",
  "09:30 AM - 10:00 AM",
  "10:00 AM - 10:30 AM",
  "10:30 AM - 11:00 AM",
  "11:00 AM - 11:30 AM",
  "11:30 AM - 12:00 PM",
  "12:00 PM - 12:30 PM",
  "12:30 PM - 01:00 PM",
  "03:00 PM - 03:30 PM",
  "04:00 PM - 04:30 PM",
  "05:00 PM - 05:30 PM",
  "05:30 PM - 06:00 PM",
  "06:00 PM - 06:30 PM",
  "06:30 PM - 07:00 PM",
];

function formatLocalDate(date: Date): string {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

function resolveInitialDepartment(requestedDept: string): string {
  if (!requestedDept) return APPOINTMENT_DEPARTMENTS[0];
  const normalized = requestedDept.toLowerCase();
  const match = APPOINTMENT_DEPARTMENTS.find(
    (dept) =>
      dept.toLowerCase() === normalized ||
      dept.toLowerCase().includes(normalized.split(" ")[0])
  );
  return match ?? APPOINTMENT_DEPARTMENTS[0];
}

const subscribeNoop = () => () => {};

function AppointmentFormInner({ requestedDept }: { requestedDept: string }) {
  const isClient = useSyncExternalStore(
    subscribeNoop,
    () => true,
    () => false
  );

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");
  const [department, setDepartment] = useState<string>(() =>
    resolveInitialDepartment(requestedDept)
  );
  const [selectedDate, setSelectedDate] = useState("");
  const [{ minDate, defaultDate }] = useState(() => {
    const today = new Date();
    const tomorrow = new Date(
      today.getFullYear(),
      today.getMonth(),
      today.getDate() + 1
    );
    return {
      minDate: formatLocalDate(today),
      defaultDate: formatLocalDate(tomorrow),
    };
  });

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();

    if (!selectedTime) {
      toast.add({
        title: "Time Slot Required",
        description: "Please select a preferred eye checkup slot.",
        type: "error",
      });
      return;
    }

    setIsSubmitting(true);
    try {
      const formElement = e.currentTarget;
      const formData = new FormData(formElement);
      const data = Object.fromEntries(formData.entries());

      const response = await fetch("/api/appointments", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ ...data, timeSlot: selectedTime }),
      });

      const result = await response.json();

      if (!response.ok) {
        throw new Error(result.error || "Failed to book appointment");
      }

      toast.add({
        title: "Eye Checkup Requested!",
        description: `Your slot for ${selectedTime} has been logged. For urgent confirmation, call ${CLINIC_INFO.phoneDisplay}.`,
        type: "success",
      });
      formElement.reset();
      setSelectedTime("");
      setSelectedDate("");
      setDepartment(APPOINTMENT_DEPARTMENTS[0]);
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Please try again later.";
      toast.add({
        title: "Unable to Book Slot",
        description: message,
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AnimatedSection className="relative overflow-hidden bg-[#FDFCF9]">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-luminosity">
        <Image
          src="/abstract-hexagons-bg.jpg"
          alt="Clinical pattern background"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>
      <div className="container px-4 md:px-6 mx-auto max-w-screen-md relative z-10">
        <SectionHeading
          eyebrow={CLINIC_INFO.name}
          title="Book an Eye Checkup"
          subtitle={`Schedule your Eye Care & Ophthalmology consultation or call ${CLINIC_INFO.phoneDisplay} for immediate assistance.`}
        />
        <div className="border border-[#F3F2EE] shadow-md bg-white rounded-3xl overflow-hidden">
          <form onSubmit={onSubmit} className="p-6 sm:p-10 space-y-6">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#235056] flex items-center gap-2">
                <User className="w-4 h-4 text-[#E29547]" /> Patient Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                    Patient Full Name <span className="text-rose-500">*</span>
                  </label>
                  <input
                    name="fullName"
                    required
                    placeholder="E.g. Ramesh Verma"
                    className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
                    type="text"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                    Mobile Number <span className="text-rose-500">*</span>
                  </label>
                  <input
                    name="phone"
                    required
                    pattern="[0-9]{10}"
                    placeholder="10-digit mobile number"
                    className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
                    type="tel"
                  />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                    Email Address (Optional)
                  </label>
                  <input
                    name="email"
                    placeholder="For appointment confirmation"
                    className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
                    type="email"
                  />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                      Age <span className="text-rose-500">*</span>
                    </label>
                    <input
                      name="age"
                      required
                      min="1"
                      max="120"
                      placeholder="Yrs"
                      className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
                      type="number"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                      Gender
                    </label>
                    <select
                      name="gender"
                      required
                      className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
                    >
                      <option value="Male">Male</option>
                      <option value="Female">Female</option>
                      <option value="Other">Other</option>
                    </select>
                  </div>
                </div>
              </div>
            </div>

            <div className="space-y-4 pt-2">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#235056] flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#E29547]" /> Eye Care Department &amp; Timing
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                    Select Eye Care Service
                  </label>
                  <select
                    name="department"
                    required
                    value={department}
                    onChange={(e) => setDepartment(e.target.value)}
                    className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
                  >
                    {APPOINTMENT_DEPARTMENTS.map((dept) => (
                      <option key={dept} value={dept}>
                        {dept}
                      </option>
                    ))}
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                    Consultation Date <span className="text-rose-500">*</span>
                  </label>
                  <input
                    name="date"
                    required
                    min={isClient ? minDate : undefined}
                    value={selectedDate || (isClient ? defaultDate : "")}
                    onChange={(e) => setSelectedDate(e.target.value)}
                    className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
                    type="date"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-[#4A4A4A] mb-2">
                  Choose Time Slot <span className="text-rose-500">*</span>
                </label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {TIME_SLOTS.map((slot) => (
                    <button
                      key={slot}
                      type="button"
                      onClick={() => setSelectedTime(slot)}
                      className={`p-2.5 text-xs font-semibold rounded-full border transition-all ${
                        selectedTime === slot
                          ? "bg-[#235056] text-white border-[#235056] shadow-xs"
                          : "bg-[#F3F2EE] text-[#4A4A4A] border-[#F3F2EE] hover:bg-[#E6EBEB]"
                      }`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-2">
              <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                Vision Concerns / Symptoms <span className="text-rose-500">*</span>
              </label>
              <textarea
                name="reason"
                required
                rows={3}
                placeholder="E.g., Blurred distance vision, spectacle power check, watering/redness, cataract screening, eye strain..."
                className="w-full text-xs sm:text-sm p-3.5 rounded-2xl border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
              />
            </div>

            <div className="p-4 bg-[#FDF4EB] rounded-2xl border border-[#E29547]/30 flex items-center gap-3">
              <input
                name="isUrgent"
                value="true"
                id="emergency"
                className="w-4 h-4 text-[#235056] rounded border-[#F3F2EE] focus:ring-[#235056]"
                type="checkbox"
              />
              <label
                htmlFor="emergency"
                className="text-xs text-[#235056] font-bold cursor-pointer"
              >
                Mark as Urgent Priority Eye Evaluation (Sudden redness, injury, or acute vision change)
              </label>
            </div>

            <div className="pt-4 space-y-3">
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full py-4 bg-[#E29547] hover:bg-[#d18436] text-white font-bold text-sm sm:text-base rounded-full shadow-md transition-all disabled:opacity-50 flex items-center justify-center gap-2"
              >
                {isSubmitting ? (
                  <Loader2 className="w-5 h-5 animate-spin" />
                ) : (
                  <CalendarIcon className="w-5 h-5 text-white" />
                )}
                {isSubmitting ? "Confirming..." : "Confirm Eye Checkup Slot"}
              </button>
              <p className="text-center text-xs text-muted-foreground">
                Prefer booking over phone? Call{" "}
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="font-semibold text-primary underline inline-flex items-center gap-1"
                >
                  <Phone className="size-3" /> {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
}

function AppointmentFormContent() {
  const searchParams = useSearchParams();
  const requestedDept = searchParams.get("department") || "";
  return <AppointmentFormInner key={requestedDept} requestedDept={requestedDept} />;
}

export default function AppointmentPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-[60vh] flex items-center justify-center text-sm text-muted-foreground">
          Loading booking form...
        </div>
      }
    >
      <AppointmentFormContent />
    </Suspense>
  );
}
