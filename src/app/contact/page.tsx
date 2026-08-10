"use client";

import { useState } from "react";
import { Phone, MessageSquare, Mail, Clock, Send, Navigation } from "lucide-react";
import { toast } from "@/components/ui/toast";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import Image from "next/image";

export default function ContactPage() {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    // Simulate form submission
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    toast.add({
      title: "Inquiry Sent Successfully!",
      description: "Our clinic coordinator will respond within 2-4 hours.",
      type: "success"
    });
    
    (e.target as HTMLFormElement).reset();
    setIsSubmitting(false);
  };

  return (
    <div className="flex-1 relative overflow-hidden bg-[#FDFCF9]">
      <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
        <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
      </div>
      
      <div className="py-12 min-h-screen space-y-12 relative z-10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          
          {/* Header Section */}
          <AnimatedSection className="bg-[#235056] text-white rounded-[32px] p-8 sm:p-12 shadow-xl space-y-4 border border-[#193B40] relative overflow-hidden">
            <div className="relative z-10">
              <span className="px-3.5 py-1 bg-[#E29547] text-white font-bold text-xs rounded-full uppercase tracking-wider inline-block mb-2">Get In Touch</span>
              <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold mb-4">Contact Shivani Clinic Desk</h1>
              <p className="text-sm sm:text-base text-cyan-100/90 max-w-2xl leading-relaxed">
                Have questions about health checkup packages, lab reports, or doctor consultation schedules? Reach out directly via phone, WhatsApp, or message.
              </p>
            </div>
            {/* Soft background pattern/glow could go here */}
            <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none">
              <Phone className="w-64 h-64 text-white" />
            </div>
          </AnimatedSection>

          {/* Main Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            
            {/* Left Column: Contact Info & Timings */}
            <div className="lg:col-span-5 space-y-6">
              <AnimatedSection className="bg-white rounded-3xl p-6 border border-[#F3F2EE] shadow-sm space-y-4">
                <h3 className="text-base font-serif font-bold text-[#235056]">Direct Contact Hotlines</h3>
                <div className="space-y-3 text-xs sm:text-sm">
                  <a href="tel:+919876543210" className="p-3 bg-[#F0F4F4] hover:bg-[#E6EBEB] rounded-2xl border border-[#235056]/10 flex items-center gap-3 transition-colors block">
                    <Phone className="w-5 h-5 text-[#235056] shrink-0" />
                    <div>
                      <span className="text-[#5C5C5C] block text-[11px]">General Desk Hotline</span>
                      <span className="font-bold text-[#1C1C1C] font-mono">+91 98765 43210</span>
                    </div>
                  </a>
                  
                  <a href="tel:+919876500000" className="p-3 bg-[#FDF4EB] hover:bg-[#f3e3d3] rounded-2xl border border-[#E29547]/30 flex items-center gap-3 transition-colors block">
                    <Phone className="w-5 h-5 text-[#E29547] shrink-0" />
                    <div>
                      <span className="text-[#235056] font-bold block text-[11px]">24/7 Emergency Line</span>
                      <span className="font-extrabold text-[#1C1C1C] font-mono">+91 98765 00000</span>
                    </div>
                  </a>
                  
                  <a href="https://wa.me/919876543210" target="_blank" rel="noopener noreferrer" className="p-3 bg-[#235056] text-white rounded-2xl hover:bg-[#193B40] flex items-center gap-3 transition-colors block shadow-sm">
                    <MessageSquare className="w-5 h-5 text-[#E29547] shrink-0" />
                    <div>
                      <span className="block text-[11px] font-medium text-cyan-100">WhatsApp Helpdesk</span>
                      <span className="font-bold">Chat Live on WhatsApp</span>
                    </div>
                  </a>
                  
                  <a href="mailto:care@shivaniclinic.com" className="p-3 bg-[#F0F4F4] hover:bg-[#E6EBEB] rounded-2xl border border-[#235056]/10 flex items-center gap-3 transition-colors block">
                    <Mail className="w-5 h-5 text-[#235056] shrink-0" />
                    <div>
                      <span className="text-[#5C5C5C] block text-[11px]">Email Desk</span>
                      <span className="font-bold text-[#1C1C1C]">care@shivaniclinic.com</span>
                    </div>
                  </a>
                </div>
              </AnimatedSection>
              
              <AnimatedSection className="bg-white rounded-3xl p-6 border border-[#F3F2EE] shadow-sm space-y-3">
                <h3 className="text-base font-serif font-bold text-[#235056] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#235056]" /> Operating Timings
                </h3>
                <div className="text-xs text-[#4A4A4A] space-y-2">
                  <div className="p-3 bg-[#F0F4F4] rounded-xl border border-[#235056]/10">
                    <span className="font-bold text-[#235056] block">Mon - Sat:</span>
                    <span>09:00 AM - 01:30 PM & 05:00 PM - 08:30 PM</span>
                  </div>
                  <div className="p-3 bg-[#F0F4F4] rounded-xl border border-[#235056]/10">
                    <span className="font-bold text-[#235056] block">Sunday:</span>
                    <span>10:00 AM - 01:00 PM (Prior appointments only)</span>
                  </div>
                </div>
              </AnimatedSection>
            </div>

            {/* Right Column: Contact Form */}
            <AnimatedSection className="lg:col-span-7 bg-white rounded-3xl p-6 sm:p-8 border border-[#F3F2EE] shadow-sm space-y-6">
              <div>
                <h2 className="text-xl font-serif font-bold text-[#235056]">Send an Online Inquiry</h2>
                <p className="text-xs text-[#5C5C5C] mt-1">Our clinic coordinator will respond within 2-4 hours.</p>
              </div>
              
              <form onSubmit={handleSubmit} className="space-y-4">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Your Full Name <span className="text-rose-500">*</span></label>
                    <input required placeholder="E.g., Anjali Mehta" className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none" type="text" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Mobile Number <span className="text-rose-500">*</span></label>
                    <input required placeholder="10-digit number" className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none" type="tel" pattern="[0-9]{10}" />
                  </div>
                </div>
                
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Email Address (Optional)</label>
                    <input placeholder="name@example.com" className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none" type="email" />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Subject</label>
                    <select className="w-full text-xs sm:text-sm p-3 rounded-full border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none">
                      <option value="General Inquiry">General Inquiry</option>
                      <option value="Health Checkup Package">Health Checkup Package</option>
                      <option value="Diagnostic Lab Report Query">Diagnostic Lab Report Query</option>
                      <option value="Home Sample Collection">Home Sample Collection</option>
                    </select>
                  </div>
                </div>
                
                <div>
                  <label className="block text-xs font-bold text-[#4A4A4A] mb-1">Your Message <span className="text-rose-500">*</span></label>
                  <textarea rows={4} required placeholder="Write your question or query here..." className="w-full text-xs sm:text-sm p-3.5 rounded-2xl border border-[#F3F2EE] bg-[#FDFCF9] focus:ring-2 focus:ring-[#235056] focus:border-[#235056] outline-none resize-none"></textarea>
                </div>
                
                <button 
                  type="submit" 
                  disabled={isSubmitting}
                  className="w-full py-3.5 bg-[#E29547] hover:bg-[#d18436] text-white font-bold text-xs sm:text-sm rounded-full shadow-md transition-all flex items-center justify-center gap-2 disabled:opacity-50"
                >
                  <Send className="w-4 h-4 text-white" /> 
                  {isSubmitting ? "Sending..." : "Send Message"}
                </button>
              </form>
            </AnimatedSection>
          </div>

          {/* Map Location Section */}
          <AnimatedSection className="bg-white rounded-[32px] p-6 border border-[#F3F2EE] shadow-sm space-y-4">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between px-2 gap-4">
              <div>
                <h3 className="text-base font-serif font-bold text-[#235056]">Map Location & Parking</h3>
                <p className="text-xs text-[#5C5C5C] mt-1">Nakatiya, Shajanpur Road, Bareilly, Uttar Pradesh</p>
              </div>
              <a href="https://maps.google.com/?q=Nakatiya,+Bareilly,+Uttar+Pradesh" target="_blank" rel="noopener noreferrer" className="shrink-0 px-4 py-2 bg-[#235056] hover:bg-[#193B40] text-white font-bold text-xs rounded-full flex items-center justify-center gap-1.5 shadow-sm transition-colors">
                <Navigation className="w-3.5 h-3.5 text-[#E29547]" /> Open in Maps
              </a>
            </div>
            
            <div className="h-80 rounded-2xl overflow-hidden border border-[#F3F2EE]">
              <iframe 
                title="Shivani Clinic Map Location" 
                src="https://maps.google.com/maps?q=Nakatiya,+Bareilly,+Uttar+Pradesh&t=&z=14&ie=UTF8&iwloc=&output=embed" 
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
