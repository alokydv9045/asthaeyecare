"use client";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";

const faqs = [
  { q: "What are the clinic's operating hours?", a: "We are open Monday through Saturday from 9:00 AM to 6:00 PM. We are closed on Sundays and national holidays." },
  { q: "Do I need an appointment or do you accept walk-ins?", a: "While walk-ins are welcome, we highly recommend booking an appointment online to minimize your wait time and ensure availability." },
  { q: "Do I need to bring previous medical reports?", a: "Yes, it is very helpful if you bring any previous medical reports, prescriptions, or test results during your first consultation for a thorough review." },
  { q: "What modes of payment do you accept?", a: "We accept Cash, UPI (Google Pay, PhonePe, Paytm), and all major Credit/Debit cards. We also support select insurance plans." },
  { q: "How can I cancel or reschedule my appointment?", a: "You can call us at +91 98765 43210 or send a WhatsApp message at least 4 hours before your scheduled slot to reschedule or cancel." },
  { q: "Is parking available at the clinic?", a: "Yes, free parking is available for patients in the clinic compound. Two-wheeler and four-wheeler parking is both available." },
];

export default function FaqPage() {
  return (
    <div className="flex flex-col w-full">
      <AnimatedSection className="relative overflow-hidden bg-gradient-to-br from-primary/5 via-background to-accent/5">
        <div className="absolute inset-0 z-0 opacity-25 pointer-events-none mix-blend-luminosity">
          <Image src="/abstract-hexagons-bg.jpg" alt="Abstract Hexagons Background" fill sizes="100vw" className="object-cover" />
        </div>
        <div className="container px-4 md:px-6 mx-auto max-w-screen-md relative z-10">
          <SectionHeading eyebrow="Help Center" title="Frequently Asked Questions" subtitle="Find answers to the most common questions about our clinic and services." />
          <motion.div variants={fadeUp}>
            <Accordion className="w-full space-y-3">
              {faqs.map((faq, idx) => (
                <AccordionItem key={idx} value={`item-${idx}`} className="border rounded-xl px-5 bg-background shadow-sm data-[state=open]:shadow-md data-[state=open]:border-primary/20 transition-all">
                  <AccordionTrigger className="text-left text-base font-medium py-4 hover:no-underline gap-3">
                    <span className="flex items-center gap-3">
                      <HelpCircle className="size-4 text-primary shrink-0" />
                      {faq.q}
                    </span>
                  </AccordionTrigger>
                  <AccordionContent className="text-sm text-muted-foreground pb-4 pl-7 leading-relaxed">
                    {faq.a}
                  </AccordionContent>
                </AccordionItem>
              ))}
            </Accordion>
          </motion.div>
          <div className="text-center mt-12">
            <p className="text-muted-foreground mb-4">Still have questions?</p>
            <Button asChild className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-11 px-6">
              <Link href="/contact">Contact Us <ArrowRight className="size-4 ml-1" /></Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
