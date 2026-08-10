import { Calendar, CircleCheck } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";

export const metadata = {
  title: "About Dr. K. M. Sharma",
  description: "Learn more about Dr. K. M. Sharma and the history of Shivani Clinic.",
};

export default function AboutPage() {
  return (
    <div className="flex-1 relative overflow-hidden bg-[#FDFCF9] py-12 min-h-screen">
      {/* Background Pattern */}
      <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
        <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header Section */}
        <AnimatedSection className="bg-[#235056] text-white rounded-[32px] p-8 sm:p-12 shadow-xl relative overflow-hidden border border-[#193B40]">
          <div className="max-w-3xl relative z-10 space-y-4">
            <span className="px-3.5 py-1 bg-[#E29547] text-white font-bold text-xs rounded-full uppercase tracking-wider inline-block">
              About Shivani Clinic
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold">
              22 Years of Medical Care &amp; Clinical Leadership
            </h1>
            <p className="text-sm sm:text-base text-cyan-100/90 leading-relaxed">
              Founded by Dr. K. M. Sharma, Shivani Clinic has grown into a trusted family medical center committed to accurate diagnosis, preventive health screening, and compassionate treatment.
            </p>
          </div>
          {/* Decorative subtle icon in background */}
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none hidden md:block">
            <CircleCheck className="w-64 h-64 text-white" />
          </div>
        </AnimatedSection>

        {/* Profile Section */}
        <AnimatedSection className="bg-white rounded-[32px] p-8 sm:p-10 border border-[#F3F2EE] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <img 
              alt="Dr. K. M. Sharma" 
              referrerPolicy="no-referrer" 
              className="w-full h-96 object-cover object-top rounded-3xl shadow-md border border-[#F3F2EE]" 
              src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800" 
            />
            <div className="p-4 bg-[#F0F4F4] rounded-2xl border border-[#235056]/20 text-xs space-y-1 text-[#235056] font-medium">
              <p><strong>Medical Council Registration:</strong> MCI-384920 / DMC-78192</p>
              <p><strong>Clinical Focus:</strong> Internal Medicine, Chronic Care, Pediatrics</p>
              <p><strong>Consultation Days:</strong> Mon - Sat (Morning & Evening)</p>
            </div>
          </div>
          
          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#235056]">Dr. K. M. Sharma</h2>
              <p className="text-sm font-bold text-[#E29547] mt-1">MBBS, MD (Internal Medicine), Fellow in Diabetes Management</p>
              <p className="text-xs text-[#5C5C5C] font-semibold">Consultant Senior Physician</p>
            </div>
            
            <p className="text-sm text-[#4A4A4A] leading-relaxed">
              Dr. K. M. Sharma is a renowned senior physician with over 22 years of clinical excellence in Internal Medicine and Family Healthcare. Having served in leading tertiary care hospitals before founding Shivani Clinic, Dr. Sharma combines deep clinical acumen with genuine patient empathy. He focuses on evidence-based treatment, early diagnosis, and personalized long-term wellness plans for families across all age groups.
            </p>
            
            <div className="p-5 bg-[#FDF4EB] rounded-2xl border border-[#E29547]/30 text-xs sm:text-sm text-[#235056] leading-relaxed font-serif italic">
              <span className="font-bold text-[#E29547] block mb-1 uppercase text-xs tracking-wider font-sans not-italic">Philosophy of Care:</span>
              “Healthcare is a sacred covenant between physician and patient. My goal is not merely to treat illness, but to empower patients with knowledge, warm care, and sustainable lifestyle practices.”
            </div>
            
            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#235056] mb-3">Core Medical Credentials &amp; Specializations</h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  "Internal Medicine", 
                  "Chronic Illness Care", 
                  "Diabetes & Hypertension Management", 
                  "Pediatric Health", 
                  "Preventive Wellness"
                ].map((spec, i) => (
                  <div key={i} className="flex items-center gap-2 p-3 bg-[#F0F4F4] rounded-full border border-[#235056]/10">
                    <CircleCheck className="w-4 h-4 text-[#235056] shrink-0" />
                    <span className="font-semibold text-[#235056]">{spec}</span>
                  </div>
                ))}
              </div>
            </div>
            
            <div className="pt-2">
              <Link href="/appointment" className="inline-flex px-6 py-3.5 bg-[#E29547] hover:bg-[#d18436] text-white font-bold text-xs rounded-full shadow-md transition-colors items-center gap-2">
                <Calendar className="w-4 h-4" /> Book Appointment with Dr. Sharma
              </Link>
            </div>
          </div>
        </AnimatedSection>

        {/* Clinical Milestone Section */}
        <AnimatedSection className="bg-white rounded-[32px] p-8 sm:p-10 border border-[#F3F2EE] shadow-sm space-y-6">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Clinical Milestone
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              Dr. Sharma's Professional Career Journey
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5C5C5C] leading-relaxed">
              Over two decades of dedication to patient care and medical science.
            </p>
          </div>
          
          <div className="space-y-4 max-w-3xl mx-auto">
            {[
              { year: "2002", title: "MBBS Graduation", desc: "Graduated with distinctions in Pharmacology and Medicine from Maulana Azad Medical College." },
              { year: "2006", title: "MD (Internal Medicine)", desc: "Completed post-graduation research on early cardiovascular risk detection." },
              { year: "2010", title: "Establishment of Shivani Clinic", desc: "Founded Shivani Clinic with a vision to provide accessible, patient-centered medical care." },
              { year: "2018", title: "Excellence in Community Health Award", desc: "Recognized for exemplary preventive healthcare drives and diabetes awareness campaigns." },
              { year: "2024", title: "Modernization & Digital Healthcare Integration", desc: "Expanded facility with advanced point-of-care diagnostics and online patient care systems." },
            ].map((milestone, idx) => (
              <div key={idx} className="p-4 bg-[#F0F4F4] rounded-2xl border border-[#235056]/10 flex items-start gap-4 hover:shadow-md transition-shadow">
                <span className="px-3.5 py-1.5 bg-[#235056] text-white font-bold text-xs rounded-full shrink-0">
                  {milestone.year}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#235056]">{milestone.title}</h4>
                  <p className="text-xs sm:text-sm text-[#5C5C5C] mt-1 leading-relaxed">{milestone.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Facility Gallery */}
        <AnimatedSection className="bg-white rounded-[32px] p-8 sm:p-10 border border-[#F3F2EE] shadow-sm space-y-6">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Modern Facility
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              A Glimpse Into Shivani Clinic
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5C5C5C] leading-relaxed">
              Clean, comfortable, and well-equipped consultation rooms designed for patient peace of mind.
            </p>
          </div>
          
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              { img: "https://images.unsplash.com/photo-1519494026892-80bbd2d6fd0d?auto=format&fit=crop&q=80&w=1200", title: "Main Reception & Waiting Lounge", desc: "Air-conditioned, comfortable waiting lounge with peaceful ambiance and patient queue display." },
              { img: "https://images.unsplash.com/photo-1586773860418-d37222d8fce3?auto=format&fit=crop&q=80&w=1200", title: "Doctor's Private Consultation Chamber", desc: "Well-equipped consultation chamber ensuring maximum patient privacy and diagnostic clarity." },
              { img: "https://images.unsplash.com/photo-1579684385127-1ef15d508118?auto=format&fit=crop&q=80&w=1200", title: "12-Lead Digital ECG & Diagnostic Area", desc: "Modern diagnostic equipment for rapid cardiovascular and vital screening." },
            ].map((facility, idx) => (
              <div key={idx} className="rounded-2xl overflow-hidden border border-[#F3F2EE] shadow-sm group hover:shadow-md transition-shadow bg-white">
                <div className="overflow-hidden">
                  <img 
                    alt={facility.title} 
                    referrerPolicy="no-referrer" 
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-500" 
                    src={facility.img} 
                  />
                </div>
                <div className="p-5 bg-white">
                  <h4 className="text-sm font-bold text-[#235056] leading-tight">{facility.title}</h4>
                  <p className="text-xs text-[#5C5C5C] mt-2 leading-relaxed">{facility.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
