"use client";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

interface SectionHeadingProps {
  eyebrow?: string;
  title: string;
  subtitle?: string;
  align?: "center" | "left";
  light?: boolean;
}

export function SectionHeading({ eyebrow, title, subtitle, align = "center", light = false }: SectionHeadingProps) {
  return (
    <motion.div
      variants={fadeUp}
      className={`max-w-2xl mb-12 md:mb-16 ${align === "center" ? "mx-auto text-center" : "text-left"}`}
    >
      {eyebrow && (
        <span className={`inline-block text-xs font-semibold tracking-[0.2em] uppercase mb-3 ${light ? "text-accent" : "text-accent"}`}>
          {eyebrow}
        </span>
      )}
      <h2 className={`font-heading text-3xl sm:text-4xl md:text-[2.5rem] font-bold leading-tight mb-4 ${light ? "text-white" : "text-foreground"}`}>
        {title}
      </h2>
      {subtitle && (
        <p className={`text-base md:text-lg leading-relaxed ${light ? "text-white/70" : "text-muted-foreground"}`}>
          {subtitle}
        </p>
      )}
    </motion.div>
  );
}
