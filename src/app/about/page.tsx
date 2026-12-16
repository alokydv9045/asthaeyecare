import { Calendar, CircleCheck, Phone, Eye } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import {
  ASTHA_CLINIC_IMAGES,
  CLINIC_INFO,
  EYECARE_STOCK_IMAGES,
} from "@/config/clinic";

export const metadata = {
  title: `About ${CLINIC_INFO.name}`,
  description: `Learn about ${CLINIC_INFO.name} — ${CLINIC_INFO.specialty}, diagnostic instruments, and patient-first eye care.`,
};

export default function AboutPage() {
  return (
    <div className="flex-1 relative overflow-hidden bg-[#FDFCF9] py-12 min-h-screen">
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-luminosity">
        <Image
          src="/abstract-hexagons-bg.jpg"
          alt="Clinical pattern background"
          fill
          sizes="100vw"
          className="object-cover"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 space-y-12">
        {/* Header Section */}
        <AnimatedSection className="bg-[#235056] text-white rounded-[32px] p-8 sm:p-12 shadow-xl relative overflow-hidden border border-[#193B40]">
          <div className="max-w-3xl relative z-10 space-y-4">
            <span className="px-3.5 py-1 bg-[#E29547] text-white font-bold text-xs rounded-full uppercase tracking-wider inline-block">
              About {CLINIC_INFO.name}
            </span>
            <h1 className="text-3xl sm:text-4xl lg:text-5xl font-serif font-bold">
              Dedicated to Precision {CLINIC_INFO.specialty}
            </h1>
            <p className="text-sm sm:text-base text-cyan-100/90 leading-relaxed">
              {CLINIC_INFO.name} delivers accurate vision diagnostics, computerized autorefraction, slit-lamp evaluation, cataract and glaucoma screening, and compassionate eye care for patients of all ages.
            </p>
          </div>
          <div className="absolute top-0 right-0 p-12 opacity-10 pointer-events-none hidden md:block">
            <Eye className="w-64 h-64 text-white" />
          </div>
        </AnimatedSection>

        {/* Clinic Specialist & Workstation Profile */}
        <AnimatedSection className="bg-white rounded-[32px] p-8 sm:p-10 border border-[#F3F2EE] shadow-sm grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-5 space-y-4">
            <div className="relative h-96 w-full rounded-3xl overflow-hidden shadow-md border border-[#F3F2EE] bg-muted">
              <Image
                src={ASTHA_CLINIC_IMAGES.specialistPortrait}
                alt={`${CLINIC_INFO.name} Eye Care Specialist`}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover object-top scale-[1.06]"
              />
            </div>
            <div className="p-4 bg-[#F0F4F4] rounded-2xl border border-[#235056]/20 text-xs space-y-1.5 text-[#235056] font-medium">
              <p>
                <strong>Department:</strong> {CLINIC_INFO.specialty}
              </p>
              <p>
                <strong>Diagnostic Suite:</strong> Matronix QK30+ Autorefractometer &amp; Slit-Lamp Unit
              </p>
              <p>
                <strong>Direct Helpline:</strong>{" "}
                <a href={CLINIC_INFO.phoneHref} className="underline font-semibold">
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>

          <div className="lg:col-span-7 space-y-6">
            <div>
              <h2 className="text-2xl sm:text-3xl font-serif font-bold text-[#235056]">
                {CLINIC_INFO.name} Care Team
              </h2>
              <p className="text-sm font-bold text-[#E29547] mt-1">
                {CLINIC_INFO.specialty}
              </p>
              <p className="text-xs text-[#5C5C5C] font-semibold">
                Clinical Optometry, Refraction &amp; Ophthalmic Screening
              </p>
            </div>

            <p className="text-sm text-[#4A4A4A] leading-relaxed">
              Every patient at {CLINIC_INFO.name} receives a thorough multi-step eye examination—beginning with computerized autorefraction, followed by subjective trial-frame testing on an illuminated LED vision chart and magnified slit-lamp evaluation of the anterior segment. We take time to explain eye health, lens choices, and preventive care in clear language.
            </p>

            <div className="p-5 bg-[#FDF4EB] rounded-2xl border border-[#E29547]/30 text-xs sm:text-sm text-[#235056] leading-relaxed font-serif italic">
              <span className="font-bold text-[#E29547] block mb-1 uppercase text-xs tracking-wider font-sans not-italic">
                Our Vision Philosophy:
              </span>
              “Clear vision requires both modern ophthalmic instruments and unhurried clinical attention. We verify every prescription carefully so you enjoy effortless, strain-free sight.”
            </div>

            <div>
              <h3 className="text-xs font-bold uppercase tracking-wider text-[#235056] mb-3">
                Core Ophthalmology &amp; Optometry Capabilities
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs">
                {[
                  "Computerized Eye Power Testing",
                  "Slit-Lamp Anterior Segment Exam",
                  "Cataract & Glaucoma Screening",
                  "Myopia Control & Pediatric Care",
                  "Dry Eye & Digital Strain Relief",
                  "Precision Spectacle & Lens Fitting",
                ].map((spec) => (
                  <div
                    key={spec}
                    className="flex items-center gap-2 p-3 bg-[#F0F4F4] rounded-full border border-[#235056]/10"
                  >
                    <CircleCheck className="w-4 h-4 text-[#235056] shrink-0" />
                    <span className="font-semibold text-[#235056]">{spec}</span>
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-2 flex flex-wrap gap-3">
              <Link
                href="/appointment"
                className="inline-flex px-6 py-3.5 bg-[#E29547] hover:bg-[#d18436] text-white font-bold text-xs rounded-full shadow-md transition-colors items-center gap-2"
              >
                <Calendar className="w-4 h-4" /> Book Eye Checkup
              </Link>
              <a
                href={CLINIC_INFO.phoneHref}
                className="inline-flex px-6 py-3.5 bg-[#F0F4F4] hover:bg-[#E6EBEB] text-[#235056] font-bold text-xs rounded-full transition-colors items-center gap-2"
              >
                <Phone className="w-4 h-4" /> Call {CLINIC_INFO.phoneDisplay}
              </a>
            </div>
          </div>
        </AnimatedSection>

        {/* Patient Diagnostic Journey */}
        <AnimatedSection className="bg-white rounded-[32px] p-8 sm:p-10 border border-[#F3F2EE] shadow-sm space-y-6">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Diagnostic Process
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              What Happens During Your Eye Exam
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5C5C5C] leading-relaxed">
              A structured four-step ophthalmic evaluation designed for comfort and accuracy.
            </p>
          </div>

          <div className="space-y-4 max-w-3xl mx-auto">
            {[
              {
                step: "Step 01",
                title: "Visual History & Symptom Review",
                desc: "We review existing spectacles, screen habits, diabetes/hypertension history, and eye discomfort.",
              },
              {
                step: "Step 02",
                title: "Computerized Autorefractometry",
                desc: "Rapid digital baseline measurement using our Matronix QK30+ autorefractometer.",
              },
              {
                step: "Step 03",
                title: "Trial-Lens & LED Chart Verification",
                desc: "Fine-tuned subjective refraction for both distance and reading clarity without eye strain.",
              },
              {
                step: "Step 04",
                title: "Slit-Lamp Examination & Care Plan",
                desc: "Magnified inspection of the cornea, tear film, and lens with personalized treatment or eyewear guidance.",
              },
            ].map((item) => (
              <div
                key={item.step}
                className="p-4 bg-[#F0F4F4] rounded-2xl border border-[#235056]/10 flex items-start gap-4 hover:shadow-md transition-shadow"
              >
                <span className="px-3.5 py-1.5 bg-[#235056] text-white font-bold text-xs rounded-full shrink-0">
                  {item.step}
                </span>
                <div>
                  <h4 className="text-sm font-bold text-[#235056]">{item.title}</h4>
                  <p className="text-xs sm:text-sm text-[#5C5C5C] mt-1 leading-relaxed">
                    {item.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>

        {/* Facility Gallery Preview */}
        <AnimatedSection className="bg-white rounded-[32px] p-8 sm:p-10 border border-[#F3F2EE] shadow-sm space-y-6">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Our Equipment &amp; Clinic
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              Inside {CLINIC_INFO.name}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5C5C5C] leading-relaxed">
              Real photographs of our diagnostic unit, testing room, and ophthalmic capabilities.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                img: ASTHA_CLINIC_IMAGES.autorefractometerExam,
                title: "Computerized Autorefractometry Suite",
                desc: "Patient comfortably seated at the Matronix QK30+ unit for fast, precise power screening.",
              },
              {
                img: ASTHA_CLINIC_IMAGES.visionChartTesting,
                title: "LED Snellen & Trial-Frame Refraction",
                desc: "Subjective lens verification to finalize crisp, headache-free prescriptions.",
              },
              {
                img: ASTHA_CLINIC_IMAGES.equipmentUnit,
                title: "Slit-Lamp & Diagnostic Console",
                desc: "Dedicated anterior segment biomicroscope for corneal, dry-eye, and cataract evaluations.",
              },
              {
                img: ASTHA_CLINIC_IMAGES.trialLensRefraction,
                title: "Ophthalmic Trial Lens Cabinet",
                desc: "Complete spherical, cylindrical, and prism trial set for personalized eye testing.",
              },
              {
                img: EYECARE_STOCK_IMAGES.glaucomaScan,
                title: "Glaucoma & Optic Nerve Care",
                desc: "Early eye pressure screening to safeguard long-term peripheral and central vision.",
              },
              {
                img: EYECARE_STOCK_IMAGES.lasikProcedure,
                title: "Cataract & LASIK Counseling",
                desc: "Objective pre-operative assessment and post-surgical eye monitoring.",
              },
            ].map((facility) => (
              <div
                key={facility.title}
                className="rounded-2xl overflow-hidden border border-[#F3F2EE] shadow-sm group hover:shadow-md transition-shadow bg-white"
              >
                <div className="relative h-48 w-full overflow-hidden bg-muted">
                  <Image
                    alt={facility.title}
                    src={facility.img}
                    fill
                    sizes="(max-width: 1024px) 100vw, 33vw"
                    className="object-cover scale-[1.05] group-hover:scale-110 transition-transform duration-500"
                  />
                </div>
                <div className="p-5 bg-white">
                  <h4 className="text-sm font-bold text-[#235056] leading-tight">
                    {facility.title}
                  </h4>
                  <p className="text-xs text-[#5C5C5C] mt-2 leading-relaxed">
                    {facility.desc}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </AnimatedSection>
      </div>
    </div>
  );
}
