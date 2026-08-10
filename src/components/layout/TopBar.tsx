import { Phone } from "lucide-react";

export function TopBar() {
  return (
    <div className="bg-[#235056] text-xs sm:text-sm py-2 px-4">
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-2 sm:gap-4 text-center sm:text-left">
        <div className="flex items-center gap-2 justify-center">
          <span className="flex h-2 w-2 rounded-full bg-[#E29547] animate-ping shrink-0"></span>
          <span className="font-semibold text-white">Clinic Open Today:</span>
          <span className="text-white/90">09:00 AM - 01:30 PM &amp; 05:00 PM - 08:30 PM</span>
        </div>
        <div className="flex items-center gap-3 sm:gap-4 justify-center">
          <a href="tel:+919876500000" className="flex items-center gap-1.5 font-semibold text-[#E29547] hover:underline transition-colors bg-white/10 px-2.5 py-1 rounded-full sm:bg-transparent sm:px-0 sm:py-0">
            <Phone className="w-3.5 h-3.5" /> Emergency: +91 98765 00000
          </a>
          <span className="hidden md:inline text-white/30">|</span>
          <span className="hidden md:inline text-cyan-100/80">Reg: MCI-IND-384920</span>
        </div>
      </div>
    </div>
  );
}
