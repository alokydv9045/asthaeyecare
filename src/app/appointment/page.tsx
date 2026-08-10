"use client";
import { useState } from "react";
import { toast } from "@/components/ui/toast";
import { User, Stethoscope, Calendar as CalendarIcon, Loader2 } from "lucide-react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import Image from "next/image";
import { SectionHeading } from "@/components/shared/SectionHeading";

export default function AppointmentPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [selectedTime, setSelectedTime] = useState("");

  const TIME_SLOTS = [
    '09:00 AM - 09:30 AM', '09:30 AM - 10:00 AM', '10:00 AM - 10:30 AM', '10:30 AM - 11:00 AM', 
    '11:00 AM - 11:30 AM', '11:30 AM - 12:00 PM', '12:00 PM - 12:30 PM', '12:30 PM - 01:00 PM', 
    '05:00 PM - 05:30 PM', '05:30 PM - 06:00 PM', '06:00 PM - 06:30 PM', '06:30 PM - 07:00 PM', 
    '07:30 PM - 08:00 PM'
  ];

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    
    if (!selectedTime) {
      toast.add({ title: "Time Slot Required", description: "Please select a preferred consultation time.", type: "error" });
      return;
    }
    
    setIsSubmitting(true);
    try {
      const formData = new FormData(e.currentTarget);
      const data = Object.fromEntries(formData.entries());
      const response = await fetch('/api/appointments', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ ...data, timeSlot: selectedTime })
      });
      
      const result = await response.json();
      
      if (!response.ok) {
        throw new Error(result.error || "Failed to book appointment");
      }
      
      toast.add({ title: "Appointment Confirmed!", description: `Your slot for ${selectedTime} has been reserved. Check your SMS for details.`, type: "success" });
      (e.target as HTMLFormElement).reset();
      setSelectedTime("");
    } catch (error: any) {
      toast.add({ title: "Something went wrong.", description: error.message || "Please try again later.", type: "error" });
    } finally {
      setIsSubmitting(false);
    }
  }

  return (
    <AnimatedSection className="relative overflow-hidden bg-[#FDFCF9]">
      <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
        <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
      </div>
      <div className="container px-4 md:px-6 mx-auto max-w-screen-md relative z-10">
        <SectionHeading title="Book an Appointment" subtitle="Fill out the form below to request an appointment with Dr. K. M. Sharma." />
        <div className="border border-[#F3F2EE] shadow-md bg-white rounded-3xl overflow-hidden">
          <form onSubmit={onSubmit} className="p-6 sm:p-10 space-y-6">
            <div className="space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#235056] flex items-center gap-2">
                <User className="w-4 h-4 text-[#E29547]" /> Patient Information
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Patient Full Name <span className="text-rose-500">*</span></label>
                  <input name="fullName" required placeholder="E.g. Ramesh Verma" className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none" type="text" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Mobile Number <span className="text-rose-500">*</span></label>
                  <input name="phone" required pattern="[0-9]{10}" placeholder="10-digit number (e.g. 9876543210)" className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none" type="tel" />
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Email Address (Optional)</label>
                  <input name="email" placeholder="For receiving digital slip" className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none" type="email" />
                </div>
                <div className="grid grid-cols-2 gap-2">
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Age</label>
                    <input name="age" required min="1" max="110" placeholder="Yrs" className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none" type="number" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Gender</label>
                    <select name="gender" required className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none">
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
                <Stethoscope className="w-4 h-4 text-[#E29547]" /> Department &amp; Timing
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Select Medical Department</label>
                  <select name="department" required className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none">
                    <option value="General Medicine &amp; Health Checkup">General Medicine &amp; Health Checkup</option>
                    <option value="Diabetes &amp; Blood Pressure Management">Diabetes &amp; Blood Pressure Management</option>
                    <option value="Pediatric &amp; Child Wellness">Pediatric &amp; Child Wellness</option>
                    <option value="Cardiac Risk Assessment &amp; In-House ECG">Cardiac Risk Assessment &amp; In-House ECG</option>
                    <option value="In-Clinic Laboratory &amp; Diagnostic Testing">In-Clinic Laboratory &amp; Diagnostic Testing</option>
                    <option value="Preventive Executive Health Packages">Preventive Executive Health Packages</option>
                  </select>
                </div>
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Consultation Date <span className="text-rose-500">*</span></label>
                  <input name="date" required min={new Date().toISOString().split('T')[0]} className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none" type="date" defaultValue={new Date(Date.now() + 86400000).toISOString().split('T')[0]} />
                </div>
              </div>
              
              <div>
                <label className="block text-xs font-bold text-[#4A4A4A] mb-2">Choose Time Slot <span className="text-rose-500">*</span></label>
                <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-2">
                  {TIME_SLOTS.map(slot => (
                    <button 
                      key={slot} 
                      type="button" 
                      onClick={() => setSelectedTime(slot)}
                      className={`p-2.5 text-xs font-semibold rounded-full border transition-all ${selectedTime === slot ? 'bg-[#235056] text-white border-[#235056] shadow-xs' : 'bg-[#F3F2EE] text-[#4A4A4A] border-[#F3F2EE] hover:bg-[#E6EBEB]'}`}
                    >
                      {slot}
                    </button>
                  ))}
                </div>
              </div>
            </div>
            
            <div className="pt-2">
              <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Brief Reason for Visit / Symptoms <span className="text-rose-500">*</span></label>
              <textarea name="reason" required rows={3} placeholder="E.g., Fever for 2 days, quarterly sugar review, chest discomfort, child vaccination..." className="w-full text-xs sm:text-sm p-3.5 rounded-2xl border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"></textarea>
            </div>
            
            <div className="p-4 bg-[#FDF4EB] rounded-2xl border border-[#E29547]/30 flex items-center gap-3">
              <input name="isUrgent" value="true" id="emergency" className="w-4 h-4 text-[#235056] rounded border-[#F3F2EE] focus:ring-[#235056]" type="checkbox" />
              <label htmlFor="emergency" className="text-xs text-[#235056] font-bold cursor-pointer">Mark as Urgent Priority Appointment (Requires urgent physician evaluation)</label>
            </div>
            
            <div className="pt-4">
              <button type="submit" disabled={isSubmitting} className="w-full py-4 bg-[#E29547] hover:bg-[#d18436] text-white font-bold text-sm sm:text-base rounded-full shadow-md transition-all disabled:opacity-50 flex items-center justify-center gap-2">
                {isSubmitting ? <Loader2 className="w-5 h-5 animate-spin" /> : <CalendarIcon className="w-5 h-5 text-white" />}
                {isSubmitting ? "Confirming..." : "Confirm & Get Digital Reference Slip"}
              </button>
            </div>
          </form>
        </div>
      </div>
    </AnimatedSection>
  );
}
