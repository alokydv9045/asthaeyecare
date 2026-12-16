"use client";
import { motion } from "framer-motion";
import { staggerContainer, defaultViewport } from "@/lib/animations";
import { useReducedMotion } from "@/hooks/useReducedMotion";

export function AnimatedSection({
  children,
  className = "",
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.section
      className={`py-16 md:py-24 ${className}`}
      variants={prefersReducedMotion ? undefined : staggerContainer}
      initial={prefersReducedMotion ? false : "hidden"}
      whileInView={prefersReducedMotion ? undefined : "visible"}
      viewport={defaultViewport}
    >
      {children}
    </motion.section>
  );
}
