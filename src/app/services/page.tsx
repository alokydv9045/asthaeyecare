"use client";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { Activity, HeartPulse, Stethoscope, Users, Syringe, TestTube, ArrowRight } from "lucide-react";

const services = [
  { title: "General Checkup", description: "Comprehensive health assessments including vitals, history review, and preventive screening.", icon: Stethoscope },
  { title: "Cardiology", description: "Advanced heart care including ECG, blood pressure management, and specialist referrals.", icon: HeartPulse },
  { title: "Pediatrics", description: "Child-focused healthcare including vaccinations, growth monitoring, and illness treatment.", icon: Users },
  { title: "Diagnostics", description: "In-house laboratory for blood tests, urine analysis, and rapid diagnostic testing.", icon: Activity },
  { title: "Vaccination", description: "Routine, travel, and seasonal immunizations for all age groups with WHO-approved vaccines.", icon: Syringe },
  { title: "Pathology", description: "Accurate pathology reports with quick turnaround for informed treatment decisions.", icon: TestTube },
];

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full">
      <AnimatedSection className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="container px-4 md:px-6 mx-auto max-w-screen-xl relative z-10">
          <SectionHeading eyebrow="What We Offer" title="Our Services" subtitle="Comprehensive, patient-first medical treatments tailored to your needs." />
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {services.map((s, idx) => (
              <motion.div key={idx} variants={fadeUp}>
                <Card className="group h-full border-border/50 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 bg-background">
                  <CardContent className="p-6">
                    <div className="w-14 h-14 rounded-xl bg-primary/10 flex items-center justify-center mb-5 text-primary group-hover:bg-primary group-hover:text-primary-foreground transition-colors duration-300">
                      <s.icon className="size-7" />
                    </div>
                    <h3 className="font-heading text-xl font-semibold mb-2">{s.title}</h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">{s.description}</p>
                  </CardContent>
                </Card>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* CTA */}
      <section className="relative py-16 overflow-hidden">
        <div className="absolute inset-0 z-0">
          <Image src="/clinic-detail.jpg" alt="Clinic Detail" fill className="object-cover" />
          <div className="absolute inset-0 bg-primary/90 backdrop-blur-sm mix-blend-multiply" />
        </div>
        <div className="container px-4 md:px-6 mx-auto max-w-screen-md text-center relative z-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-primary-foreground">Need a consultation?</h2>
          <p className="text-primary-foreground/70 mt-3">Our experts are ready to help you.</p>
          <Button asChild size="lg" className="mt-6 bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-12 px-8">
            <Link href="/appointment">Book Appointment <ArrowRight className="size-4 ml-1" /></Link>
          </Button>
        </div>
      </section>
    </div>
  );
}
