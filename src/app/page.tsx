"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Accordion,
  AccordionItem,
  AccordionTrigger,
  AccordionContent,
} from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import { fadeUp } from "@/lib/animations";
import {
  ASTHA_CLINIC_IMAGES,
  CLINIC_INFO,
  EYECARE_STOCK_IMAGES,
  EYE_CARE_SERVICES,
} from "@/config/clinic";
import {
  Eye,
  ScanEye,
  Glasses,
  ShieldCheck,
  Clock,
  Award,
  Star,
  ArrowRight,
  Phone,
  MapPin,
  CheckCircle2,
  Sparkles,
  HeartHandshake,
  Navigation,
  Calendar,
  Quote,
  CircleCheck,
  Microscope,
  Focus,
} from "lucide-react";

const HERO_SLIDES = [
  {
    src: ASTHA_CLINIC_IMAGES.autorefractometerExam,
    caption: "Computerized Autorefractometry (Matronix QK30+)",
  },
  {
    src: ASTHA_CLINIC_IMAGES.visionChartTesting,
    caption: "Digital LED Vision Chart & Trial Frame Refraction",
  },
  {
    src: ASTHA_CLINIC_IMAGES.equipmentUnit,
    caption: "Slit-Lamp Biomicroscope & Ophthalmic Workstation",
  },
  {
    src: ASTHA_CLINIC_IMAGES.slitLampRoom,
    caption: "Anterior Segment & Lens Counseling Suite",
  },
];

const FACILITY_PREVIEW = [
  {
    src: ASTHA_CLINIC_IMAGES.autorefractometerExam,
    title: "Computerized Eye Power Testing",
  },
  {
    src: ASTHA_CLINIC_IMAGES.equipmentUnit,
    title: "Matronix QK30+ & Slit-Lamp Suite",
  },
  {
    src: ASTHA_CLINIC_IMAGES.patientRefraction,
    title: "Subjective Trial-Lens Refraction",
  },
  {
    src: EYECARE_STOCK_IMAGES.glaucomaScan,
    title: "Glaucoma & Optic Nerve Screening",
  },
  {
    src: EYECARE_STOCK_IMAGES.myopiaDiagram,
    title: "Myopia Control & Child Vision",
  },
  {
    src: EYECARE_STOCK_IMAGES.eyewearVisionTest,
    title: "Prescription Eyewear & Optical Care",
  },
];

export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % HERO_SLIDES.length);
    }, 4200);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="flex flex-col w-full overflow-x-hidden">
      {/* HERO */}
      <section className="relative overflow-hidden pt-16 pb-20 md:pt-24 md:pb-28">
        <div className="absolute inset-0 z-0">
          <Image
            src={EYECARE_STOCK_IMAGES.digitalEyeLab}
            alt="Ophthalmology and Digital Vision Diagnostics"
            fill
            sizes="100vw"
            className="object-cover"
            priority
          />
          <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/88 to-background/95" />
        </div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none z-0" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none z-0" />

        <div className="container px-4 md:px-6 mx-auto max-w-screen-xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <motion.div
              className="flex-1 space-y-6 text-center lg:text-left"
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              <Badge
                variant="secondary"
                className="inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-semibold tracking-wide uppercase rounded-full bg-accent/15 text-[#9a5713] border-none"
              >
                <Eye className="size-3.5 text-accent" /> {CLINIC_INFO.specialty}
              </Badge>

              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-[1.1]">
                Clear Vision,{" "}
                <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent">
                  Trusted Eye Care.
                </span>
              </h1>

              <p className="text-base sm:text-lg text-muted-foreground max-w-xl mx-auto lg:mx-0 leading-relaxed">
                Welcome to <strong className="text-foreground">{CLINIC_INFO.name}</strong> — offering computerized eye power testing, slit-lamp diagnostics, cataract and glaucoma screening, pediatric myopia care, and precision optical fitting.
              </p>

              <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center lg:justify-start">
                <Button
                  asChild
                  size="lg"
                  className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-md font-semibold h-12 px-8 text-base"
                >
                  <Link href="/appointment">
                    Book Eye Checkup <ArrowRight className="size-4 ml-1" />
                  </Link>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 px-7 text-base font-medium bg-background/80"
                >
                  <a href={CLINIC_INFO.phoneHref}>
                    <Phone className="size-4 mr-1.5 text-primary" />
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                </Button>
              </div>

              <div className="flex flex-wrap items-center justify-center lg:justify-start gap-4 pt-2 text-xs text-muted-foreground font-medium">
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-primary" /> Computerized Refraction
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-primary" /> Slit-Lamp Exam
                </span>
                <span className="flex items-center gap-1.5">
                  <CheckCircle2 className="size-4 text-primary" /> Glaucoma &amp; Cataract Care
                </span>
              </div>
            </motion.div>

            <motion.div
              className="flex-1 relative w-full max-w-lg lg:max-w-none"
              initial={{ opacity: 0, scale: 0.96 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.15 }}
            >
              <div className="aspect-[4/3] rounded-2xl shadow-2xl ring-1 ring-primary/20 relative overflow-hidden bg-muted">
                {HERO_SLIDES.map((slide, index) => (
                  <Image
                    key={slide.src}
                    src={slide.src}
                    alt={slide.caption}
                    fill
                    sizes="(max-width: 768px) 100vw, 50vw"
                    className={`object-cover scale-[1.05] transition-opacity duration-700 ease-in-out ${
                      index === currentImageIndex ? "opacity-100" : "opacity-0"
                    }`}
                    priority={index === 0}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent pointer-events-none" />
                <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between gap-3 z-10">
                  <p className="text-xs sm:text-sm font-medium text-white drop-shadow">
                    {HERO_SLIDES[currentImageIndex].caption}
                  </p>
                  <div className="flex items-center gap-1.5 shrink-0">
                    {HERO_SLIDES.map((slide, idx) => (
                      <button
                        key={slide.src}
                        type="button"
                        onClick={() => setCurrentImageIndex(idx)}
                        aria-label={`View slide ${idx + 1}: ${slide.caption}`}
                        className={`h-2 rounded-full transition-all ${
                          idx === currentImageIndex
                            ? "w-5 bg-[#E29547]"
                            : "w-2 bg-white/50 hover:bg-white/80"
                        }`}
                      />
                    ))}
                  </div>
                </div>
              </div>

              <div className="absolute -bottom-4 -left-4 bg-background rounded-xl shadow-lg border p-3 hidden md:flex items-center gap-3 z-10">
                <div className="w-10 h-10 rounded-full bg-emerald-100 flex items-center justify-center">
                  <CheckCircle2 className="size-5 text-emerald-700" />
                </div>
                <div>
                  <p className="text-sm font-semibold">Walk-in &amp; Pre-Booked</p>
                  <p className="text-xs text-muted-foreground">
                    Call {CLINIC_INFO.phoneDisplay}
                  </p>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* EYE CARE SERVICES */}
      <AnimatedSection className="relative bg-background overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none mix-blend-luminosity">
          <Image
            src="/abstract-hexagons-bg.jpg"
            alt="Clinical pattern background"
            fill
            sizes="100vw"
            className="object-cover"
          />
        </div>
        <div className="container px-4 md:px-6 mx-auto max-w-screen-xl relative z-10">
          <SectionHeading
            eyebrow={CLINIC_INFO.specialty}
            title="Comprehensive Vision & Eye Care"
            subtitle="From routine digital eye power checkups to glaucoma, cataract, and pediatric myopia management."
          />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {EYE_CARE_SERVICES.map((service) => (
              <motion.div key={service.slug} variants={fadeUp}>
                <Card className="group h-full border-border/60 shadow-sm hover:shadow-lg hover:border-primary/25 transition-all duration-300 overflow-hidden bg-white">
                  <div className="relative h-44 w-full overflow-hidden bg-muted">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover scale-[1.04] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/45 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/90 text-[#235056]">
                      {service.category}
                    </span>
                  </div>
                  <CardContent className="p-6">
                    <h3 className="font-heading text-lg font-bold text-[#235056] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <Link
                      href={`/appointment?department=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center text-xs font-semibold text-primary hover:text-accent transition-colors gap-1"
                    >
                      Book Consultation <ArrowRight className="size-3.5" />
                    </Link>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" className="font-medium gap-1.5">
              <Link href="/services">
                Explore All Ophthalmology Services <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>

      {/* SPECIALIST & DIAGNOSTIC WORKSTATION SPOTLIGHT */}
      <section className="py-16 sm:py-20 bg-[#FDFCF9] border-y border-[#F3F2EE] relative overflow-hidden">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Clinical Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              Inside {CLINIC_INFO.name}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5C5C5C] leading-relaxed">
              Every eye exam combines computerized accuracy with unhurried, patient-centered optometric and ophthalmic evaluation.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-[28px] overflow-hidden border border-[#F3F2EE] shadow-lg bg-white aspect-[4/4.2]">
                <Image
                  src={ASTHA_CLINIC_IMAGES.specialistPortrait}
                  alt="Astha Eye Care Center Specialist at Diagnostic Workstation"
                  fill
                  sizes="(max-width: 1024px) 100vw, 40vw"
                  className="object-cover object-top scale-[1.06]"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#235056]/90 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 text-white space-y-1">
                  <p className="text-xl font-serif font-bold">{CLINIC_INFO.name}</p>
                  <p className="text-xs text-[#E29547] font-semibold">
                    {CLINIC_INFO.specialty}
                  </p>
                  <p className="text-[11px] text-cyan-100">
                    Helpline: {CLINIC_INFO.phoneDisplay}
                  </p>
                </div>
              </div>

              <div className="p-4 bg-white rounded-2xl border border-[#235056]/15 text-xs text-[#235056] space-y-2 shadow-2xs">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <ShieldCheck className="w-5 h-5 text-[#235056]" />
                  <span>Diagnostic Equipment &amp; Focus Areas</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {[
                    "Matronix QK30+ Autorefractometer",
                    "Slit-Lamp Biomicroscopy",
                    "Digital LED Vision Chart",
                    "Glaucoma & IOP Screening",
                    "Myopia Management",
                    "Cataract Counseling",
                  ].map((tag) => (
                    <span
                      key={tag}
                      className="px-3 py-1 bg-[#F0F4F4] rounded-full border border-[#235056]/15 font-medium"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 bg-[#FDF4EB] rounded-2xl border border-[#E29547]/30 relative shadow-2xs">
                <Quote className="w-8 h-8 text-[#E29547] absolute top-4 right-4 opacity-40" />
                <p className="text-sm sm:text-base italic font-serif font-medium text-[#235056] leading-relaxed">
                  “Healthy eyesight shapes how we learn, work, and stay independent. At Astha Eye Care Center, every patient receives an accurate computerized diagnosis, clear guidance, and attentive follow-up.”
                </p>
                <span className="block mt-3 text-xs font-bold text-[#E29547] uppercase tracking-wider">
                  — {CLINIC_INFO.name}, {CLINIC_INFO.specialty}
                </span>
              </div>

              <div className="space-y-4 text-sm text-[#4A4A4A] leading-relaxed bg-white p-6 rounded-2xl border border-[#F3F2EE] shadow-2xs">
                <p>
                  Our center is equipped with computerized autorefractometry, precision trial-lens sets, illuminated Snellen vision charts, and slit-lamp biomicroscopy to diagnose refractive errors, dry eye syndrome, corneal irritation, cataracts, and glaucoma risk early.
                </p>

                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#235056] font-semibold">
                  <div className="flex items-center gap-2 p-3 bg-[#F0F4F4] rounded-xl border border-[#235056]/10">
                    <Award className="w-4 h-4 text-[#E29547]" /> Precision Computerized Eye Testing
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-[#F0F4F4] rounded-xl border border-[#235056]/10">
                    <CircleCheck className="w-4 h-4 text-[#235056]" /> Complete Family Eye Care
                  </div>
                </div>
              </div>

              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button
                  asChild
                  className="px-6 py-6 bg-[#E29547] hover:bg-[#d18436] text-white font-bold text-xs sm:text-sm rounded-full shadow-md transition-colors"
                >
                  <Link href="/appointment">Schedule Your Eye Examination</Link>
                </Button>
                <Button asChild variant="outline" className="rounded-full px-6 py-6 text-xs sm:text-sm">
                  <Link href="/about">Learn About Our Clinic</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* WHY CHOOSE US */}
      <section className="py-16 sm:py-20 bg-[#FDFCF9] border-b border-[#F3F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Why Choose Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              Why Patients Trust {CLINIC_INFO.name}
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5C5C5C] leading-relaxed">
              Combining calibrated ophthalmic instruments with warm, transparent eye care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            {[
              {
                icon: ScanEye,
                accent: true,
                title: "Computerized Autorefractometry",
                desc: "Fast, contactless measurement of myopia, hyperopia, and astigmatism before fine-tuning with trial lenses.",
              },
              {
                icon: Microscope,
                accent: false,
                title: "Detailed Slit-Lamp Exam",
                desc: "High-clarity evaluation of the cornea, conjunctiva, iris, and lens to spot early cataract or infection.",
              },
              {
                icon: Focus,
                accent: false,
                title: "Myopia & Digital Eye Strain Care",
                desc: "Tailored vision plans for students and screen-heavy professionals experiencing eye fatigue or blurred vision.",
              },
              {
                icon: Sparkles,
                accent: true,
                title: "Hygienic Diagnostic Suite",
                desc: "Sanitized chin rests, trial frames, and diagnostic surfaces before every patient consultation.",
              },
              {
                icon: Glasses,
                accent: true,
                title: "Optical & Blue-Cut Lens Guidance",
                desc: "Honest lens and frame recommendations matched to your exact prescription and daily lighting habits.",
              },
              {
                icon: HeartHandshake,
                accent: false,
                title: "Priority Appointment Slots",
                desc: "Pre-book online or by calling +91 7906769972 for minimal waiting and organized follow-up care.",
              },
            ].map((item) => (
              <div
                key={item.title}
                className="p-6 bg-white rounded-3xl border border-[#F3F2EE] shadow-2xs hover:shadow-md transition-all"
              >
                <div className="w-12 h-12 rounded-2xl bg-[#F0F4F4] border border-[#235056]/10 flex items-center justify-center mb-4">
                  <item.icon
                    className={`w-6 h-6 ${
                      item.accent ? "text-[#E29547]" : "text-[#235056]"
                    }`}
                  />
                </div>
                <h3 className="text-lg font-bold font-serif text-[#235056] mb-2">
                  {item.title}
                </h3>
                <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">
                  {item.desc}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FACILITY TOUR */}
      <section className="py-16 sm:py-20 bg-[#FDFCF9] border-b border-[#F3F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Facility Tour
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              Our Eye Care Equipment &amp; Clinic
            </h2>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-5">
            {FACILITY_PREVIEW.map((item) => (
              <Link
                key={item.title}
                href="/gallery"
                className="aspect-[4/3] relative rounded-2xl overflow-hidden shadow-md group block"
              >
                <Image
                  src={item.src}
                  alt={item.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className="object-cover scale-[1.05] group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/75 via-black/15 to-transparent" />
                <div className="absolute bottom-3 left-4 right-4">
                  <p className="text-sm font-semibold text-white">{item.title}</p>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-8">
            <Button asChild variant="outline" className="gap-1.5">
              <Link href="/gallery">
                View All 16 Clinic &amp; Eye Care Photos <ArrowRight className="size-3.5" />
              </Link>
            </Button>
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 sm:py-20 bg-muted/40 border-b border-[#F3F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Patient Stories
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              What Our Patients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                name: "Rahul Singh",
                review:
                  "Very accurate computerized eye checkup. The trial-lens verification caught my cylinder power properly and my headaches stopped.",
                rating: 5,
              },
              {
                name: "Priya Sharma",
                review:
                  "Clean, well-equipped eye clinic with polite staff. My father's cataract screening and prescription counseling were explained clearly.",
                rating: 5,
              },
              {
                name: "Amit Verma",
                review:
                  "Visited Astha Eye Care Center for my son's vision checkup. Patient, gentle approach and transparent guidance on screen-time eye strain.",
                rating: 5,
              },
            ].map((t) => (
              <div
                key={t.name}
                className="p-6 bg-white rounded-3xl border border-[#F3F2EE] shadow-sm"
              >
                <div className="flex text-[#E29547] mb-3">
                  {[...Array(t.rating)].map((_, idx) => (
                    <Star key={idx} className="w-4 h-4 fill-current" />
                  ))}
                </div>
                <p className="text-sm text-[#5C5C5C] mb-4 leading-relaxed">
                  &quot;{t.review}&quot;
                </p>
                <p className="text-sm font-bold font-serif text-[#235056]">
                  — {t.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ PREVIEW */}
      <section className="py-16 sm:py-20 bg-background border-b border-[#F3F2EE]">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              FAQ
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              Frequently Asked Questions
            </h2>
          </div>
          <div className="bg-white rounded-3xl border border-[#F3F2EE] shadow-sm p-6 sm:p-8">
            <Accordion className="w-full">
              <AccordionItem value="item-1">
                <AccordionTrigger className="text-base font-serif font-bold text-[#235056]">
                  How long does a computerized eye checkup take?
                </AccordionTrigger>
                <AccordionContent className="text-[#5C5C5C] text-sm leading-relaxed">
                  A standard computerized autorefraction, trial-lens verification, and slit-lamp evaluation takes around 15–20 minutes.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-base font-serif font-bold text-[#235056]">
                  Should I bring my old eyeglasses or previous prescriptions?
                </AccordionTrigger>
                <AccordionContent className="text-[#5C5C5C] text-sm leading-relaxed">
                  Yes, bringing your current spectacles and any prior ophthalmology reports helps us track power progression accurately.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-base font-serif font-bold text-[#235056]">
                  How can I book or reschedule my eye checkup?
                </AccordionTrigger>
                <AccordionContent className="text-[#5C5C5C] text-sm leading-relaxed">
                  You can book online in under a minute or call/WhatsApp us directly at {CLINIC_INFO.phoneDisplay}.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* LOCATION & OPERATING HOURS */}
      <section className="py-16 sm:py-20 bg-[#FDFCF9] border-b border-[#F3F2EE]">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Visit Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              Clinic Location &amp; Operating Hours
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5C5C5C] leading-relaxed">
              Visit {CLINIC_INFO.name} for eye consultations, vision testing, and optical support.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 bg-white rounded-3xl border border-[#F3F2EE] space-y-4 shadow-2xs">
                <h3 className="text-base font-serif font-bold text-[#235056] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#E29547]" /> Consultation Hours
                </h3>
                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="p-3.5 bg-[#F0F4F4] rounded-2xl border border-[#235056]/10 space-y-1">
                    <span className="font-bold text-[#235056] block">Monday – Saturday</span>
                    <span className="text-[#5C5C5C] block">
                      09:00 AM – 07:00 PM (Open · Closes 7 PM)
                    </span>
                  </div>
                  <div className="p-3.5 bg-[#F0F4F4] rounded-2xl border border-[#235056]/10 space-y-1">
                    <span className="font-bold text-[#235056] block">Sunday</span>
                    <span className="text-[#5C5C5C] block">
                      Prior Appointment &amp; Urgent Eye Care
                    </span>
                  </div>
                </div>
                <div className="pt-2 text-xs text-[#235056] bg-[#FDF4EB] p-3.5 rounded-2xl border border-[#E29547]/30">
                  <strong>Eye Emergency / Helpline:</strong> For sudden eye redness, injury, or urgent vision changes, call{" "}
                  <a href={CLINIC_INFO.phoneHref} className="underline font-bold text-[#9a5713]">
                    {CLINIC_INFO.phoneDisplay}
                  </a>
                  .
                </div>
              </div>

              <div className="p-6 bg-[#235056] text-white rounded-3xl space-y-4 shadow-lg">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-[#E29547] shrink-0 mt-1" />
                  <div>
                    <h4 className="text-base font-serif font-bold">{CLINIC_INFO.name}</h4>
                    <p className="text-xs sm:text-sm text-cyan-100 mt-1 leading-relaxed">
                      {CLINIC_INFO.address}
                    </p>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap gap-2">
                  <a
                    href={CLINIC_INFO.mapQueryUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="px-5 py-2.5 bg-[#E29547] hover:bg-[#d18436] text-white font-bold text-xs rounded-full flex items-center gap-1.5 transition-colors shadow-xs"
                  >
                    <Navigation className="w-4 h-4" /> Get Directions
                  </a>
                  <Link
                    href="/appointment"
                    className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-full flex items-center gap-1.5 transition-colors border border-white/20"
                  >
                    <Calendar className="w-4 h-4" /> Book Slot
                  </Link>
                </div>
              </div>
            </div>

            <div className="lg:col-span-7 h-[420px] rounded-3xl overflow-hidden border border-[#F3F2EE] shadow-md">
              <iframe
                title={`${CLINIC_INFO.name} Google Map Location`}
                src={CLINIC_INFO.mapEmbedUrl}
                width="100%"
                height="100%"
                loading="lazy"
                referrerPolicy="no-referrer"
                style={{ border: 0 }}
              />
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image
            src={EYECARE_STOCK_IMAGES.laserEyeSuite}
            alt="Advanced Ophthalmology & Vision Care"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#18383d]/85 backdrop-blur-[2px]" />
        </div>
        <div className="container px-4 md:px-6 mx-auto max-w-screen-md text-center relative z-10">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-white">
              Prioritize Your Eyesight Today
            </h2>
            <p className="text-white/80 text-base sm:text-lg mt-4 max-w-md mx-auto">
              Book your computerized eye examination or call {CLINIC_INFO.phoneDisplay}.
            </p>
            <Button
              asChild
              size="lg"
              className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg font-semibold h-12 px-8 text-base"
            >
              <Link href="/appointment">
                Book Eye Checkup Now <ArrowRight className="size-4 ml-1" />
              </Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
