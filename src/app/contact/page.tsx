"use client";

import { useState } from "react";
import {
  Phone,
  MessageSquare,
  Mail,
  Clock,
  Send,
  Navigation,
  Loader2,
} from "lucide-react";
import { toast } from "@/components/ui/toast";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import Image from "next/image";
import { CLINIC_INFO } from "@/config/clinic";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);

    try {
      const formElement = e.currentTarget;
      const formData = new FormData(formElement);
      const payload = Object.fromEntries(formData.entries());

      const response = await fetch("/api/inquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(payload),
      });

      const result = await response.json();
      if (!response.ok) {
        throw new Error(result.error || "Unable to submit inquiry");
      }

      toast.add({
        title: "Inquiry Received!",
        description: `Our ${CLINIC_INFO.name} coordinator will reach out shortly.`,
        type: "success",
      });
      formElement.reset();
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Please try again or call us.";
      toast.add({
        title: "Submission Failed",
        description: message,
        type: "error",
      });
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="flex-1 relative overflow-hidden bg-[#FDFCF9]">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-luminosity">
        <Image
          src="/abstract-hexagons-bg.jpg"
          alt="Clinical pattern background"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="py-12 min-h-screen space-y-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          {/* Header Section */}
          <AnimatedSection className="bg-[#235056] text-white rounded-[32px] p-8 sm:p-12 shadow-xl space-y-4 border border-[#193B40] relative overflow-hidden">
            <div className="relative z-10">
              <span className="px-3.5 py-1 bg-[#E29547] text-white font-bold text-xs rounded-full uppercase tracking-wider inline-block mb-2">
                Get In Touch
              </span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">
                Contact {CLINIC_INFO.name}
              </h1>
              <p className="text-sm sm:text-base text-cyan-100/90 max-w-2xl leading-relaxed">
                Questions about computerized eye testing, cataract/glaucoma screening, spectacle prescriptions, or appointment slots? Reach our {CLINIC_INFO.specialty} desk directly.
              </p>
            </div>
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
              <Phone className="w-64 h-64 text-white" />
            </div>
          </AnimatedSection>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Left Column: Contact Info & Timings */}
            <div className="lg:col-span-5 space-y-6">
              <AnimatedSection className="bg-white rounded-3xl p-6 border border-[#F3F2EE] shadow-sm space-y-4 py-6 md:py-6">
                <h3 className="text-base font-serif font-bold text-[#235056]">
                  Direct Eye Care Hotlines
                </h3>
                <div className="space-y-3 text-xs sm:text-sm">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="p-3.5 bg-[#F0F4F4] hover:bg-[#E6EBEB] rounded-2xl border border-[#235056]/10 flex items-center gap-3 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#235056] shrink-0" />
                    <div>
                      <span className="text-[#5C5C5C] block text-[11px]">
                        Clinic &amp; Appointment Helpline
                      </span>
                      <span className="font-bold text-[#1C1C1C] font-mono">
                        {CLINIC_INFO.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="p-3.5 bg-[#FDF4EB] hover:bg-[#f3e3d3] rounded-2xl border border-[#E29547]/30 flex items-center gap-3 transition-colors"
                  >
                    <Phone className="w-5 h-5 text-[#E29547] shrink-0" />
                    <div>
                      <span className="text-[#235056] font-bold block text-[11px]">
                        Urgent Eye Care Assistance
                      </span>
                      <span className="font-extrabold text-[#1C1C1C] font-mono">
                        {CLINIC_INFO.phoneDisplay}
                      </span>
                    </div>
                  </a>

                  <a
                    href={CLINIC_INFO.whatsappHref}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="p-3.5 bg-[#235056] text-white rounded-2xl hover:bg-[#193B40] flex items-center gap-3 transition-colors shadow-sm"
                  >
                    <MessageSquare className="w-5 h-5 text-[#E29547] shrink-0" />
                    <div>
                      <span className="block text-[11px] font-medium text-cyan-100">
                        WhatsApp Desk
                      </span>
                      <span className="font-bold">Chat Live on WhatsApp</span>
                    </div>
                  </a>

                  <a
                    href={`mailto:${CLINIC_INFO.email}`}
                    className="p-3.5 bg-[#F0F4F4] hover:bg-[#E6EBEB] rounded-2xl border border-[#235056]/10 flex items-center gap-3 transition-colors"
                  >
                    <Mail className="w-5 h-5 text-[#235056] shrink-0" />
                    <div>
                      <span className="text-[#5C5C5C] block text-[11px]">
                        Email Desk
                      </span>
                      <span className="font-bold text-[#1C1C1C]">
                        {CLINIC_INFO.email}
                      </span>
                    </div>
                  </a>
                </div>
              </AnimatedSection>

              <AnimatedSection className="bg-white rounded-3xl p-6 border border-[#F3F2EE] shadow-sm space-y-3 py-6 md:py-6">
                <h3 className="text-base font-serif font-bold text-[#235056] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#235056]" /> Operating Timings
                </h3>
                <div className="text-xs text-[#4A4A4A] space-y-2">
                  <div className="p-3 bg-[#F0F4F4] rounded-xl border border-[#235056]/10">
                    <span className="font-bold text-[#235056] block">Mon – Sat:</span>
                    <span>09:00 AM – 07:00 PM (Open · Closes 7 PM)</span>
                  </div>
                  <div className="p-3 bg-[#F0F4F4] rounded-xl border border-[#235056]/10">
                    <span className="font-bold text-[#235056] block">Sunday:</span>
                    <span>Prior Appointments &amp; Urgent Eye Care</span>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Column: Real Inquiry Form */}
            <AnimatedSection className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#F3F2EE] shadow-sm space-y-6 py-6 md:py-8">
              <div>
                <h2 className="text-xl font-serif font-bold text-[#235056]">
                  Send an Eye Care Inquiry
                </h2>
                <p className="text-xs text-[#5C5C5C] mt-1">
                  Submit your question below and our front desk will follow up promptly.
                </p>
              </div>

              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                      Your Full Name <span className="text-rose-500">*</span>
                    </label>
                    <input
                      name="name"
                      required
                      placeholder="E.g., Anjali Mehta"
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
                      placeholder="10-digit number"
                      className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
                      type="tel"
                      pattern="[0-9]{10}"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                      Email Address (Optional)
                    </label>
                    <input
                      name="email"
                      placeholder="name@example.com"
                      className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
                      type="email"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                      Subject
                    </label>
                    <select
                      name="subject"
                      className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none"
                    >
                      <option value="Eye Checkup Inquiry">Eye Checkup Inquiry</option>
                      <option value="Cataract / Glaucoma Screening">
                        Cataract / Glaucoma Screening
                      </option>
                      <option value="Spectacles & Contact Lenses">
                        Spectacles &amp; Contact Lenses
                      </option>
                      <option value="Pediatric & Myopia Care">
                        Pediatric &amp; Myopia Care
                      </option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">
                    Your Message <span className="text-rose-500">*</span>
                  </label>
                  <textarea
                    name="message"
                    rows={4}
                    required
                    placeholder="Write your question or preferred callback time here..."
                    className="w-full text-xs sm:text-sm p-3.5 rounded-2xl border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none resize-none"
                  />
                </div>

                <button
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#E29547] hover:bg-[#d18436] text-white font-bold text-xs sm:text-sm rounded-full shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  {isSubmitting ? (
                    <Loader2 className="w-4 h-4 animate-spin" />
                  ) : (
                    <Send className="w-4 h-4 text-white" />
                  )}
                  {isSubmitting ? "Sending..." : "Send Inquiry"}
                </button>
              </form>
            </AnimatedSection>
          </div>

          {/* Map Location Section */}
          <AnimatedSection className="bg-white rounded-[32px] p-6 border border-[#F3F2EE] shadow-sm space-y-4 py-6 md:py-6">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between px-2 gap-4">
              <div>
                <h3 className="text-base font-serif font-bold text-[#235056]">
                  Map Location &amp; Access
                </h3>
                <p className="text-xs text-[#5C5C5C] mt-1">{CLINIC_INFO.address}</p>
              </div>
              <a
                href={CLINIC_INFO.mapQueryUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="shrink-0 px-4 py-2 bg-[#235056] hover:bg-[#193B40] text-white font-bold text-xs rounded-full flex items-center justify-center gap-1.5 shadow-sm transition-colors"
              >
                <Navigation className="w-3.5 h-3.5 text-[#E29547]" /> Open in Maps
              </a>
            </div>

            <div className="h-80 rounded-2xl overflow-hidden border border-[#F3F2EE]">
              <iframe
                title={`${CLINIC_INFO.name} Map Location`}
                src={CLINIC_INFO.mapEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer"
                style={{ border: 0 }}
              />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </div>
  );
}
