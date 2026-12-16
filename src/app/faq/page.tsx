"use client";
import { AnimatedSection } from "@/components/shared/AnimatedSection";
import { SectionHeading } from "@/components/shared/SectionHeading";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import Image from "next/image";
import { ArrowRight, HelpCircle } from "lucide-react";
import { motion } from "framer-motion";
import { fadeUp } from "@/lib/animations";
import { CLINIC_INFO } from "@/config/clinic";

const faqs = [
  {
    q: "What are the operating hours at Astha Eye Care Center?",
    a: "We are open Monday through Saturday from 09:00 AM to 07:00 PM (Closes 7 PM). Sunday visits are available by prior appointment and for urgent eye care.",
  },
  {
    q: "Do I need an appointment for a computerized eye checkup?",
    a: "Walk-in patients are welcome, though booking online or calling +91 7906769972 in advance ensures minimal waiting time.",
  },
  {
    q: "What should I bring to my eye examination?",
    a: "Please bring your current eyeglasses or contact lens prescription, any previous ophthalmology reports, and a list of ongoing medications (especially for diabetes or blood pressure).",
  },
  {
    q: "Will eye drops be used during my examination?",
    a: "Routine computerized autorefraction and slit-lamp exams usually do not require dilation. If a dilated retinal evaluation is needed, we will explain beforehand since near vision may stay blurry for a few hours.",
  },
  {
    q: "Do you check children's eyes and myopia progression?",
    a: "Yes. We provide child-friendly visual acuity testing, myopia control guidance, and screening for digital eye strain from screens and study habits.",
  },
  {
    q: "How can I cancel or reschedule my appointment?",
    a: `Please call or WhatsApp us at ${CLINIC_INFO.phoneDisplay} at least 3–4 hours before your scheduled time slot so we can adjust your booking.`,
  },
];

export default function FaqPage() {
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
        <div className="container px-4 md:px-6 mx-auto max-w-screen-md relative z-10">
          <SectionHeading
            eyebrow="Help Center"
            title="Eye Care Frequently Asked Questions"
            subtitle={`Common answers about eye examinations, spectacles, and appointments at ${CLINIC_INFO.name}.`}
          />
          <motion.div variants={fadeUp}>
            <Accordion className="w-full space-y-3">
              {faqs.map((faq, idx) => (
                <AccordionItem
                  key={idx}
                  value={`item-${idx}`}
                  className="border rounded-xl px-5 bg-background shadow-sm data-[state=open]:shadow-md data-[state=open]:border-primary/20 transition-all"
                >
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
            <Button
              asChild
              className="bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-11 px-6"
            >
              <Link href="/contact">
                Contact {CLINIC_INFO.shortName} <ArrowRight className="size-4 ml-1" />
              </Link>
            </Button>
          </div>
        </div>
      </AnimatedSection>
    </div>
  );
}
