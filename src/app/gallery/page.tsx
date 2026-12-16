"use client";

import { useState } from "react";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import Image from "next/image";
import { ZoomIn } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  CLINIC_INFO,
  GALLERY_PHOTOS,
  type GalleryPhoto,
} from "@/config/clinic";

type FilterCategory = "all" | "clinic" | "eyecare";

const FILTER_OPTIONS: { value: FilterCategory; label: string }[] = [
  { value: "all", label: "All Photos (16)" },
  { value: "clinic", label: "Astha Clinic & Equipment (10)" },
  { value: "eyecare", label: "Eye Care & Treatments (6)" },
];

export default function GalleryPage() {
  const [filter, setFilter] = useState<FilterCategory>("all");
  const [selectedPhoto, setSelectedPhoto] = useState<GalleryPhoto | null>(null);

  const visiblePhotos =
    filter === "all"
      ? GALLERY_PHOTOS
      : GALLERY_PHOTOS.filter((item) => item.category === filter);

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
            eyebrow="Our Facility"
            title={`${CLINIC_INFO.name} Gallery`}
            subtitle="Explore our real eye testing equipment, patient refraction suite, and ophthalmology visuals."
          />

          {/* Interactive Category Filter */}
          <div
            className="flex flex-wrap items-center justify-center gap-2 mb-8"
            role="group"
            aria-label="Gallery filter"
          >
            {FILTER_OPTIONS.map((opt) => (
              <button
                key={opt.value}
                type="button"
                onClick={() => setFilter(opt.value)}
                className={`px-4 py-2 rounded-full text-xs sm:text-sm font-semibold transition-all border ${
                  filter === opt.value
                    ? "bg-[#235056] text-white border-[#235056] shadow-sm"
                    : "bg-white text-[#235056] border-border hover:bg-[#F0F4F4]"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[220px] md:auto-rows-[240px]">
            {visiblePhotos.map((item) => (
              <motion.button
                key={item.id}
                type="button"
                variants={fadeUp}
                onClick={() => setSelectedPhoto(item)}
                className={`group relative rounded-2xl bg-muted overflow-hidden border border-border/50 shadow-sm hover:shadow-md hover:border-primary/30 transition-all cursor-pointer text-left focus:outline-none focus-visible:ring-2 focus-visible:ring-primary ${
                  filter === "all" && item.span ? item.span : ""
                }`}
              >
                <Image
                  src={item.src}
                  alt={item.label}
                  fill
                  sizes="(max-width: 768px) 100vw, 33vw"
                  className={`object-cover ${
                    item.cropEdge ? "scale-[1.06]" : ""
                  } group-hover:scale-110 transition-transform duration-700`}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/15 to-transparent opacity-80 sm:opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                <div className="absolute top-3 right-3 w-8 h-8 rounded-full bg-white/90 text-[#235056] flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity shadow-sm">
                  <ZoomIn className="size-4" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-4 sm:translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                  <p className="text-sm font-bold text-white tracking-wide">
                    {item.label}
                  </p>
                  <p className="text-xs text-white/80 line-clamp-1 mt-0.5">
                    {item.caption}
                  </p>
                </div>
              </motion.button>
            ))}
          </div>
        </div>
      </AnimatedSection>

      {/* Lightbox Dialog */}
      <Dialog
        open={Boolean(selectedPhoto)}
        onOpenChange={(open) => {
          if (!open) setSelectedPhoto(null);
        }}
      >
        <DialogContent className="sm:max-w-3xl p-4 sm:p-6 bg-white">
          {selectedPhoto && (
            <>
              <DialogHeader>
                <DialogTitle className="font-heading text-lg sm:text-xl text-[#235056]">
                  {selectedPhoto.label}
                </DialogTitle>
                <DialogDescription>{selectedPhoto.caption}</DialogDescription>
              </DialogHeader>
              <div className="relative w-full aspect-[16/10] rounded-xl overflow-hidden bg-muted border">
                <Image
                  src={selectedPhoto.src}
                  alt={selectedPhoto.label}
                  fill
                  sizes="(max-width: 768px) 95vw, 800px"
                  className="object-contain bg-black/5"
                />
              </div>
            </>
          )}
        </DialogContent>
      </Dialog>
    </div>
  );
}
