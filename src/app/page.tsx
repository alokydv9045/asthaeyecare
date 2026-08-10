"use client";
import { useState, useEffect } from "react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import { Badge } from "@/components/ui/badge";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import {
  Activity, HeartPulse, Stethoscope, Users, ShieldCheck,
  Clock, Award, Star, ArrowRight, Phone, MapPin, CheckCircle2,
  UserCheck, TestTube, Sparkles, HeartHandshake,
  Navigation, Calendar, Quote, CircleCheck
} from "lucide-react";

const services = [
  { title: "General Checkup", description: "Comprehensive health assessments tailored to your needs.", icon: Stethoscope },
  { title: "Cardiology", description: "Advanced heart care, ECG monitoring, and consultations.", icon: HeartPulse },
  { title: "Pediatrics", description: "Gentle and compassionate care for children.", icon: Users },
  { title: "Diagnostics", description: "State-of-the-art lab testing for accurate diagnosis.", icon: Activity },
];



export default function HomePage() {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const heroImages = ["/download (1).jpg", "/Surgical operating room.jpg"];

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentImageIndex((prev) => (prev + 1) % heroImages.length);
    }, 4000);
    return () => clearInterval(interval);
  }, [heroImages.length]);

  return (
    <div className="flex flex-col w-full">
      {/* HERO */}
      <section className="relative overflow-hidden pt-20 pb-24 md:pt-28 md:pb-32">
        {/* Background Image with Overlay */}
        <div className="absolute inset-0 z-0">
          <Image src="/community-care.jpg" alt="Clinic Community Care" fill sizes="100vw" className="object-cover" priority />
          <div className="absolute inset-0 bg-gradient-to-br from-background/95 via-background/80 to-background/95" />
        </div>
        <div className="absolute -top-24 -right-24 w-96 h-96 bg-primary/10 rounded-full blur-3xl pointer-events-none z-0" />
        <div className="absolute -bottom-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-3xl pointer-events-none z-0" />
        <div className="container px-4 md:px-6 mx-auto max-w-screen-xl relative z-10">
          <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
            <motion.div className="flex-1 space-y-6 text-center lg:text-left" initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6 }}>
              <Badge variant="secondary" className="inline-flex items-center gap-1.5 px-3.5 py-1 text-xs font-semibold tracking-wide uppercase rounded-full bg-accent/15 text-accent border-none">
                <ShieldCheck className="size-3.5" /> Excellence in Healthcare
              </Badge>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-foreground leading-[1.1]">
                {["Your", "Health", "Is", "Our"].map((word, i) => (
                  <motion.span
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.5, delay: i * 0.15 }}
                    className="inline-block mr-3 lg:mr-4"
                  >
                    {word}
                  </motion.span>
                ))}
                <br className="hidden sm:block" />
                <motion.span 
                  className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-accent inline-block"
                  initial={{ opacity: 0, scale: 0.9, filter: "blur(10px)" }}
                  animate={{ opacity: 1, scale: 1, filter: "blur(0px)" }}
                  transition={{ duration: 0.8, delay: 0.7, type: "spring" }}
                >
                  Top Priority.
                </motion.span>
              </h1>
              <p className="text-lg text-muted-foreground max-w-lg mx-auto lg:mx-0 leading-relaxed">
                Shivani Clinic offers world-class medical facilities with compassionate care by Dr. K. M. Sharma.
              </p>
              <div className="flex flex-col sm:flex-row gap-3 pt-2 justify-center lg:justify-start">
                <Button asChild size="lg" className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-md font-semibold h-12 px-8 text-base">
                  <Link href="/appointment">Book Appointment <ArrowRight className="size-4 ml-1" /></Link>
                </Button>
                <Button asChild size="lg" variant="outline" className="h-12 px-8 text-base font-medium">
                  <Link href="/services">Our Services</Link>
                </Button>
              </div>
            </motion.div>
            <motion.div className="flex-1 relative w-full max-w-lg lg:max-w-none" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.6, delay: 0.2 }}>
              <div className="aspect-[4/3] rounded-2xl shadow-2xl ring-1 ring-primary/20 flex items-center justify-center relative overflow-hidden group">
                {heroImages.map((src, index) => (
                  <Image 
                    key={src}
                    src={src} 
                    alt={`Clinic Facility ${index + 1}`} 
                    fill 
                    sizes="(max-width: 768px) 100vw, 50vw" 
                    className={`object-cover transition-opacity duration-1000 ease-in-out ${index === currentImageIndex ? "opacity-100" : "opacity-0"}`} 
                    priority={index === 0}
                  />
                ))}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent pointer-events-none" />
              </div>
              <div className="absolute -bottom-4 -left-4 bg-background rounded-xl shadow-lg border p-3 hidden md:flex items-center gap-3 z-10">
                <div className="w-10 h-10 rounded-full bg-green-100 flex items-center justify-center"><CheckCircle2 className="size-5 text-green-600" /></div>
                <div><p className="text-sm font-semibold">Available Today</p><p className="text-xs text-muted-foreground">Next slot: 10:30 AM</p></div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>


      {/* SERVICES */}
      <AnimatedSection className="relative bg-background overflow-hidden">
        {/* Subtle Background */}
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="container px-4 md:px-6 mx-auto max-w-screen-xl relative z-10">
          <SectionHeading eyebrow="Our Services" title="Comprehensive Medical Care" subtitle="A wide range of services for your family." />
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {services.map((s, idx) => (
              <motion.div key={idx} variants={fadeUp}>
                <Card className="group h-full border-border/50 shadow-sm hover:shadow-md hover:border-primary/20 transition-all duration-300">
                  <CardContent className="p-6">
                    <div className="w-12 h-12 rounded-xl bg-primary/10 flex items-center justify-center mb-5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300"><s.icon className="size-6" /></div>
                    <h3 className="font-heading text-lg font-semibold mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
          <div className="text-center mt-10">
            <Button asChild variant="outline" className="font-medium gap-1.5"><Link href="/services">View All Services <ArrowRight className="size-3.5" /></Link></Button>
          </div>
        </div>
      </AnimatedSection>

      {/* ABOUT PREVIEW */}
      <section className="py-16 sm:py-20 bg-[#FDFCF9] bg-medical-pattern-6 border-b border-[#F3F2EE] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">Lead Physician</span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">Meet Dr. K. M. Sharma</h2>
            <p className="mt-3 text-base sm:text-lg text-[#5C5C5C] leading-relaxed">Dedicated to evidence-based healthcare, continuous medical learning, and empathetic doctor-patient relationships.</p>
          </div>
          
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
            <div className="lg:col-span-5 space-y-4">
              <div className="relative rounded-[32px] overflow-hidden border border-[#F3F2EE] shadow-lg bg-white">
                <img alt="Dr. K. M. Sharma" referrerPolicy="no-referrer" className="w-full h-96 sm:h-[420px] object-cover object-top" src="https://images.unsplash.com/photo-1622253692010-333f2da6031d?auto=format&fit=crop&q=80&w=800" />
                <div className="absolute inset-0 bg-gradient-to-t from-[#235056]/90 via-transparent to-transparent"></div>
                <div className="absolute bottom-6 left-6 right-6 text-white space-y-1">
                  <p className="text-xl font-serif font-bold">Dr. K. M. Sharma</p>
                  <p className="text-xs text-[#E29547] font-semibold">MBBS, MD (Internal Medicine), Fellow in Diabetes Management</p>
                  <p className="text-[11px] text-cyan-100">Registration: MCI-384920 / DMC-78192</p>
                </div>
              </div>
              <div className="p-4 bg-white rounded-2xl border border-[#235056]/20 text-xs text-[#235056] space-y-2 shadow-xs">
                <div className="flex items-center gap-2 font-bold text-sm">
                  <ShieldCheck className="w-5 h-5 text-[#235056]" />
                  <span>Specialties &amp; Core Focus</span>
                </div>
                <div className="flex flex-wrap gap-1.5 pt-1">
                  <span className="px-3 py-1 bg-[#F0F4F4] rounded-full border border-[#235056]/20 font-medium">Internal Medicine</span>
                  <span className="px-3 py-1 bg-[#F0F4F4] rounded-full border border-[#235056]/20 font-medium">Chronic Illness Care</span>
                  <span className="px-3 py-1 bg-[#F0F4F4] rounded-full border border-[#235056]/20 font-medium">Diabetes &amp; Hypertension Management</span>
                  <span className="px-3 py-1 bg-[#F0F4F4] rounded-full border border-[#235056]/20 font-medium">Pediatric Health</span>
                  <span className="px-3 py-1 bg-[#F0F4F4] rounded-full border border-[#235056]/20 font-medium">Preventive Wellness</span>
                </div>
              </div>
            </div>
            
            <div className="lg:col-span-7 space-y-6">
              <div className="p-6 bg-[#FDF4EB] rounded-2xl border border-[#E29547]/30 relative shadow-2xs">
                <Quote className="w-8 h-8 text-[#E29547] absolute top-4 right-4 opacity-40" />
                <p className="text-sm sm:text-base italic font-serif font-medium text-[#235056] leading-relaxed">“Healthcare is a sacred covenant between physician and patient. My goal is not merely to treat illness, but to empower patients with knowledge, warm care, and sustainable lifestyle practices.”</p>
                <span className="block mt-3 text-xs font-bold text-[#E29547] uppercase tracking-wider">— Dr. K. M. Sharma, Founder &amp; Senior Consultant</span>
              </div>
              
              <div className="space-y-4 text-sm text-[#4A4A4A] leading-relaxed bg-white/80 p-6 rounded-2xl border border-[#F3F2EE] shadow-2xs">
                <p>Dr. K. M. Sharma is a renowned senior physician with over 22 years of clinical excellence in Internal Medicine and Family Healthcare. Having served in leading tertiary care hospitals before founding Shivani Clinic, Dr. Sharma combines deep clinical acumen with genuine patient empathy. He focuses on evidence-based treatment, early diagnosis, and personalized long-term wellness plans for families across all age groups.</p>
                
                <div className="pt-2 grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs text-[#235056] font-semibold">
                  <div className="flex items-center gap-2 p-3 bg-[#F0F4F4] rounded-xl border border-[#235056]/10">
                    <Award className="w-4 h-4 text-[#E29547]" /> 22+ Years Senior MD Practice
                  </div>
                  <div className="flex items-center gap-2 p-3 bg-[#F0F4F4] rounded-xl border border-[#235056]/10">
                    <CircleCheck className="w-4 h-4 text-[#235056]" /> 45,000+ Patients Healed
                  </div>
                </div>
              </div>
              
              <div className="pt-2 flex flex-wrap items-center gap-4">
                <Button asChild className="px-6 py-6 bg-[#E29547] hover:bg-[#d18436] text-white font-bold text-xs sm:text-sm rounded-full shadow-md transition-colors">
                  <Link href="/appointment">Schedule Consultation with Dr. Sharma</Link>
                </Button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CLINIC EXCELLENCE / WHY CHOOSE US */}
      <section className="py-16 sm:py-20 bg-[#FDFCF9] border-b border-[#F3F2EE] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Clinic Excellence
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              Why Families Trust Shivani Clinic
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5C5C5C] leading-relaxed">
              Combining advanced clinical medical standards with warm, approachable patient care.
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
            <div className="p-6 bg-white rounded-3xl border border-[#F3F2EE] shadow-xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#F0F4F4] border border-[#235056]/10 flex items-center justify-center mb-4">
                <Clock className="w-6 h-6 text-[#E29547]" />
              </div>
              <h3 className="text-lg font-bold font-serif text-[#235056] mb-2">Priority Queue &amp; Zero Wait Time</h3>
              <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">Online pre-booked appointments guarantee priority entry so you don't waste hours in crowded clinic waiting rooms.</p>
            </div>
            
            <div className="p-6 bg-white rounded-3xl border border-[#F3F2EE] shadow-xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#F0F4F4] border border-[#235056]/10 flex items-center justify-center mb-4">
                <UserCheck className="w-6 h-6 text-[#235056]" />
              </div>
              <h3 className="text-lg font-bold font-serif text-[#235056] mb-2">Direct MD Physician Care</h3>
              <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">Every consultation is personally conducted by Dr. K. M. Sharma (22+ years exp.), ensuring senior doctor expertise.</p>
            </div>
            
            <div className="p-6 bg-white rounded-3xl border border-[#F3F2EE] shadow-xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#F0F4F4] border border-[#235056]/10 flex items-center justify-center mb-4">
                <TestTube className="w-6 h-6 text-[#235056]" />
              </div>
              <h3 className="text-lg font-bold font-serif text-[#235056] mb-2">In-House ECG &amp; Diagnostics</h3>
              <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">Get 12-lead digital ECGs, blood sugar tests, and phlebotomy services right under one hygienic roof.</p>
            </div>
            
            <div className="p-6 bg-white rounded-3xl border border-[#F3F2EE] shadow-xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#F0F4F4] border border-[#235056]/10 flex items-center justify-center mb-4">
                <Sparkles className="w-6 h-6 text-[#E29547]" />
              </div>
              <h3 className="text-lg font-bold font-serif text-[#235056] mb-2">Sterile &amp; Hygienic Environment</h3>
              <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">UV sterilization, disinfected surface protocols, clean diagnostic instruments, and air purifiers throughout the clinic.</p>
            </div>
            
            <div className="p-6 bg-white rounded-3xl border border-[#F3F2EE] shadow-xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#F0F4F4] border border-[#235056]/10 flex items-center justify-center mb-4">
                <HeartHandshake className="w-6 h-6 text-[#E29547]" />
              </div>
              <h3 className="text-lg font-bold font-serif text-[#235056] mb-2">Patient-First Compassionate Care</h3>
              <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">Dr. Sharma takes time to listen to your full medical narrative, avoiding rushed 2-minute prescriptions.</p>
            </div>
            
            <div className="p-6 bg-white rounded-3xl border border-[#F3F2EE] shadow-xs hover:shadow-md transition-all">
              <div className="w-12 h-12 rounded-2xl bg-[#F0F4F4] border border-[#235056]/10 flex items-center justify-center mb-4">
                <ShieldCheck className="w-6 h-6 text-[#235056]" />
              </div>
              <h3 className="text-lg font-bold font-serif text-[#235056] mb-2">Transparent &amp; Affordable Pricing</h3>
              <p className="text-xs sm:text-sm text-[#5C5C5C] leading-relaxed">Fair consultation fees and test pricing with zero hidden charges. Digital billing and instant receipt copies.</p>
            </div>
          </div>
        </div>
      </section>

      {/* GALLERY */}
      <section className="py-16 sm:py-20 bg-[#FDFCF9] border-b border-[#F3F2EE] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Facility Tour
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              State-of-the-art Clinic
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {['/clinic-overview.jpg', '/download (1).jpg', '/Surgical operating room.jpg'].map((src, i) => (
              <div key={i} className="aspect-[4/3] relative rounded-2xl overflow-hidden shadow-md group">
                <Image src={src} alt="Clinic Gallery" fill sizes="(max-width: 768px) 100vw, 33vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TESTIMONIALS */}
      <section className="py-16 sm:py-20 bg-muted/40 border-b border-[#F3F2EE] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Patient Reviews
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              What Our Patients Say
            </h2>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              { name: "Rahul Singh", review: "Dr. Sharma is very patient and listens to all problems. The clinic is very clean and hygienic.", rating: 5 },
              { name: "Priya Sharma", review: "Best clinic in Sector 12. Got my ECG done in 10 minutes. Very professional staff.", rating: 5 },
              { name: "Amit Verma", review: "Highly recommend for family checkups. Doctor gives clear explanations and doesn't rush.", rating: 5 }
            ].map((t, i) => (
              <div key={i} className="p-6 bg-white rounded-3xl border border-[#F3F2EE] shadow-sm">
                <div className="flex text-[#E29547] mb-3">
                  {[...Array(t.rating)].map((_, idx) => <Star key={idx} className="w-4 h-4 fill-current" />)}
                </div>
                <p className="text-sm text-[#5C5C5C] mb-4 leading-relaxed">&quot;{t.review}&quot;</p>
                <p className="text-sm font-bold font-serif text-[#235056]">- {t.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="py-16 sm:py-20 bg-background border-b border-[#F3F2EE] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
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
                <AccordionTrigger className="text-base font-serif font-bold text-[#235056]">Do I need to book an appointment in advance?</AccordionTrigger>
                <AccordionContent className="text-[#5C5C5C] text-sm leading-relaxed">
                  While walk-ins are welcome, we highly recommend booking an appointment in advance to guarantee priority entry and avoid waiting times.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-2">
                <AccordionTrigger className="text-base font-serif font-bold text-[#235056]">Is online consultation available?</AccordionTrigger>
                <AccordionContent className="text-[#5C5C5C] text-sm leading-relaxed">
                  Yes, Dr. Sharma provides online video consultations for follow-up patients and minor ailments. Please contact the front desk to schedule one.
                </AccordionContent>
              </AccordionItem>
              <AccordionItem value="item-3">
                <AccordionTrigger className="text-base font-serif font-bold text-[#235056]">How quickly do I get ECG reports?</AccordionTrigger>
                <AccordionContent className="text-[#5C5C5C] text-sm leading-relaxed">
                  Our in-house 12-lead digital ECG machine provides instant reports within 5-10 minutes, allowing Dr. Sharma to immediately review your cardiac health.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>



      {/* LOCATION / VISIT US */}
      <section className="py-16 sm:py-20 bg-[#FDFCF9] border-b border-[#F3F2EE] relative overflow-hidden">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="mb-10 text-center max-w-3xl mx-auto">
            <span className="inline-block px-3.5 py-1 mb-3 text-xs font-semibold tracking-wider text-[#235056] uppercase bg-[#F0F4F4] rounded-full border border-[#235056]/20">
              Visit Us
            </span>
            <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold font-serif tracking-tight text-[#235056]">
              Clinic Location &amp; Operating Hours
            </h2>
            <p className="mt-3 text-base sm:text-lg text-[#5C5C5C] leading-relaxed">
              Conveniently situated in Sector 12 with dedicated patient parking and easy public transit access.
            </p>
          </div>
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            <div className="lg:col-span-5 space-y-6">
              <div className="p-6 bg-white rounded-3xl border border-[#F3F2EE] space-y-4 shadow-2xs">
                <h3 className="text-base font-serif font-bold text-[#235056] flex items-center gap-2">
                  <Clock className="w-5 h-5 text-[#E29547]" /> Clinic Consultation Hours
                </h3>
                <div className="space-y-3 text-xs sm:text-sm">
                  <div className="p-3.5 bg-[#F0F4F4] rounded-2xl border border-[#235056]/10 space-y-1">
                    <span className="font-bold text-[#235056] block">Monday - Saturday</span>
                    <span className="text-[#5C5C5C] block">09:00 AM - 01:30 PM &amp; 05:00 PM - 08:30 PM</span>
                  </div>
                  <div className="p-3.5 bg-[#F0F4F4] rounded-2xl border border-[#235056]/10 space-y-1">
                    <span className="font-bold text-[#235056] block">Sunday</span>
                    <span className="text-[#5C5C5C] block">10:00 AM - 01:00 PM (Emergency &amp; Prior Booking)</span>
                  </div>
                </div>
                <div className="pt-2 text-xs text-[#235056] bg-[#FDF4EB] p-3.5 rounded-2xl border border-[#E29547]/30">
                  <strong>Emergency Triage:</strong> For urgent medical emergencies outside regular hours, please call our emergency line at <a href="tel:+919876500000" className="underline font-bold text-[#E29547]">+91 98765 00000</a>.
                </div>
              </div>
              <div className="p-6 bg-[#235056] text-white rounded-3xl space-y-4 shadow-lg">
                <div className="flex items-start gap-3">
                  <MapPin className="w-6 h-6 text-[#E29547] shrink-0 mt-1" />
                  <div>
                    <h4 className="text-base font-serif font-bold">Shivani Clinic Address</h4>
                    <p className="text-xs sm:text-sm text-cyan-100 mt-1 leading-relaxed">Plot 14, Main Medical Hub Road, Opposite District Civil Hospital, Sector 12, Delhi NCR - 110001</p>
                  </div>
                </div>
                <div className="pt-2 flex flex-wrap gap-2">
                  <a href="https://maps.google.com/?q=Plot%2014%2C%20Main%20Medical%20Hub%20Road%2C%20Opposite%20District%20Civil%20Hospital%2C%20Sector%2012%2C%20Delhi%20NCR%20-%20110001" target="_blank" rel="noopener noreferrer" className="px-5 py-2.5 bg-[#E29547] hover:bg-[#d18436] text-white font-bold text-xs rounded-full flex items-center gap-1.5 transition-colors shadow-xs">
                    <Navigation className="w-4 h-4" /> Get Directions on Google Maps
                  </a>
                  <button className="px-5 py-2.5 bg-white/10 hover:bg-white/20 text-white font-bold text-xs rounded-full flex items-center gap-1.5 transition-colors border border-white/20">
                    <Calendar className="w-4 h-4" /> Book Slot
                  </button>
                </div>
              </div>
            </div>
            <div className="lg:col-span-7 h-[420px] rounded-3xl overflow-hidden border border-[#F3F2EE] shadow-md">
              <iframe title="Shivani Clinic Google Map Location" src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3502.562145321856!2d77.20902131508215!3d28.61393918242289!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390cfd5b347eb62d%3A0x37205b029db0f533!2sConnaught%20Place%2C%20New%20Delhi%2C%20Delhi!5e0!3m2!1sen!2sin!4v1680000000000!5m2!1sen!2sin" width="100%" height="100%" loading="lazy" referrerPolicy="no-referrer" style={{ border: 0 }}></iframe>
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="relative py-20 md:py-24 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Background" fill sizes="100vw" className="object-cover" />
          <div className="absolute inset-0 bg-primary/90 backdrop-blur-sm mix-blend-multiply" />
        </div>
        <div className="container px-4 md:px-6 mx-auto max-w-screen-md text-center relative z-10">
          <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.5 }}>
            <h2 className="font-heading text-3xl sm:text-4xl font-bold text-primary-foreground">Ready to consult with us?</h2>
            <p className="text-primary-foreground/70 text-lg mt-4 max-w-md mx-auto">Schedule your visit today.</p>
            <Button asChild size="lg" className="mt-8 bg-accent text-accent-foreground hover:bg-accent/90 shadow-lg font-semibold h-12 px-8 text-base">
              <Link href="/appointment">Book an Appointment Now <ArrowRight className="size-4 ml-1" /></Link>
            </Button>
          </motion.div>
        </div>
      </section>
    </div>
  );
}
