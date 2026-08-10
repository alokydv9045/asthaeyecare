"use client";
import { motion } from "framer-motion";
import { staggerContainer, defaultViewport } from "@/lib/animations";

export function AnimatedSection({ children, className = "" }: { children: React.ReactNode, className?: string }) {
  return (
    <motion.section
      className={`py-16 md:py-24 ${className}`}
      variants={staggerContainer}
      initial="hidden"
      whileInView="visible"
      viewport={defaultViewport}
    >
      {children}
    </motion.section>
  );
}
