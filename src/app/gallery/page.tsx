"use client";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Image from "next/image";
import { ImageIcon } from "lucide-react";

const galleryItems = [
  { src: "/clinic-overview.jpg", label: "Main Reception & Overview", span: "md:col-span-2 md:row-span-2" },
  { src: "/Surgical operating room.jpg", label: "Surgical Operating Room", span: "" },
  { src: "/download (1).jpg", label: "Diagnostic Facility", span: "" },
  { src: "/community-care.jpg", label: "Community Care", span: "md:col-span-2" },
  { src: "/medical-tech-doctor.jpg", label: "Advanced Technology", span: "" },
  { src: "/clinic-detail.jpg", label: "Clinic Interiors", span: "" },
];

export default function GalleryPage() {
  return (
    <div className="flex flex-col w-full">
      <AnimatedSection className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="container px-4 md:px-6 mx-auto max-w-screen-xl relative z-10">
          <SectionHeading eyebrow="Our Facility" title="Clinic Gallery" subtitle="Take a virtual tour of our state-of-the-art facility." />
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px] md:auto-rows-[220px]">
            {galleryItems.map((item, idx) => (
              <motion.div
                key={idx}
                variants={fadeUp}
                className={`group relative rounded-xl bg-muted overflow-hidden border border-border/50 shadow-sm hover:shadow-md hover:border-primary/20 transition-all cursor-pointer ${item.span}`}
              >
                <Image src={item.src} alt={item.label} fill sizes="(max-width: 768px) 100vw, 50vw" className="object-cover group-hover:scale-105 transition-transform duration-700" />
                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm font-bold text-white tracking-wide">{item.label}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
