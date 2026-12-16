"use client";

import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { ArrowRight, CheckCircle2, Phone } from "lucide-react";
import {
  CLINIC_INFO,
  EYECARE_STOCK_IMAGES,
  EYE_CARE_SERVICES,
} from "@/config/clinic";

export default function ServicesPage() {
  return (
    <div className="flex flex-col w-full">
      <AnimatedSection className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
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
            title="Our Eye Care Services"
            subtitle={`Specialized diagnostics, vision correction, and preventive ophthalmology at ${CLINIC_INFO.name}.`}
          />

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {EYE_CARE_SERVICES.map((service) => (
              <motion.div key={service.slug} variants={fadeUp}>
                <Card className="group h-full border-border/50 shadow-sm hover:shadow-lg hover:border-primary/20 transition-all duration-300 bg-background overflow-hidden flex flex-col">
                  <div className="relative h-48 w-full overflow-hidden bg-muted">
                    <Image
                      src={service.image}
                      alt={service.imageAlt}
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      className="object-cover scale-[1.04] group-hover:scale-105 transition-transform duration-500"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 via-transparent to-transparent" />
                    <span className="absolute bottom-3 left-3 px-2.5 py-0.5 rounded-full text-[11px] font-semibold uppercase tracking-wider bg-white/90 text-[#235056]">
                      {service.category}
                    </span>
                  </div>
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <h3 className="font-heading text-xl font-bold text-[#235056] mb-2">
                      {service.title}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed mb-4">
                      {service.description}
                    </p>
                    <ul className="space-y-2 mb-6 flex-1">
                      {service.details.map((detail) => (
                        <li
                          key={detail}
                          className="flex items-start gap-2 text-xs text-foreground/85"
                        >
                          <CheckCircle2 className="size-3.5 text-primary shrink-0 mt-0.5" />
                          <span>{detail}</span>
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/appointment?department=${encodeURIComponent(service.title)}`}
                      className="inline-flex items-center justify-center w-full py-2.5 px-4 rounded-xl bg-primary/10 hover:bg-primary text-primary hover:text-white font-semibold text-xs transition-colors gap-1.5"
                    >
                      Book This Service <ArrowRight className="size-3.5" />
                    </Link>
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
          <Image
            src={EYECARE_STOCK_IMAGES.laserEyeSuite}
            alt="Laser Vision and Ophthalmology Care"
            fill
            sizes="100vw"
            className="object-cover"
          />
          <div className="absolute inset-0 bg-[#18383d]/85 backdrop-blur-[2px]" />
        </div>
        <div className="container px-4 md:px-6 mx-auto max-w-screen-md text-center relative z-10">
          <h2 className="font-heading text-2xl sm:text-3xl font-bold text-white">
            Need a Comprehensive Eye Checkup?
          </h2>
          <p className="text-white/80 mt-3">
            Schedule your visit at {CLINIC_INFO.name} or call {CLINIC_INFO.phoneDisplay}.
          </p>
          <div className="mt-6 flex flex-col sm:flex-row gap-3 justify-center">
            <Button
              asChild
              size="lg"
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-12 px-8"
            >
              <Link href="/appointment">
                Book Eye Checkup <ArrowRight className="size-4 ml-1" />
              </Link>
            </Button>
            <Button
              asChild
              size="lg"
              variant="outline"
              className="h-12 px-7 bg-white/10 text-white border-white/30 hover:bg-white/20 hover:text-white"
            >
              <a href={CLINIC_INFO.phoneHref}>
                <Phone className="size-4 mr-1.5" /> {CLINIC_INFO.phoneDisplay}
              </a>
            </Button>
          </div>
        </div>
      </section>
    </div>
  );
}
