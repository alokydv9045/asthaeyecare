import Link from "next/link";
import { Eye, Phone, Mail, MapPin, Heart } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { CLINIC_INFO } from "@/config/clinic";

const footerLinks = {
  clinic: [
    { name: "About Us", href: "/about" },
    { name: "Eye Care Services", href: "/services" },
    { name: "Clinic Gallery", href: "/gallery" },
    { name: "FAQ", href: "/faq" },
  ],
  patients: [
    { name: "Book Eye Checkup", href: "/appointment" },
    { name: "Contact Us", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      <div className="container max-w-screen-xl mx-auto px-4 md:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shadow-sm">
                <Eye className="w-5 h-5 text-[#E29547]" />
              </div>
              <div>
                <span className="font-heading text-lg font-bold block leading-tight">
                  {CLINIC_INFO.name}
                </span>
                <span className="text-[11px] text-primary-foreground/70 block">
                  {CLINIC_INFO.specialty}
                </span>
              </div>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              Dedicated to precision vision care, computerized eye diagnostics, cataract and glaucoma screening, and compassionate ophthalmology for every generation.
            </p>
          </div>

          {/* Clinic Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/90">
              Clinic
            </h4>
            <ul className="space-y-3">
              {footerLinks.clinic.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/65 hover:text-accent transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/90">
              For Patients
            </h4>
            <ul className="space-y-3">
              {footerLinks.patients.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/65 hover:text-accent transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/90">
              Contact
            </h4>
            <ul className="space-y-3">
              <li>
                <a
                  href={CLINIC_INFO.phoneHref}
                  className="flex items-center gap-2.5 text-sm text-primary-foreground/75 hover:text-accent transition-colors"
                >
                  <Phone className="size-4 shrink-0 text-accent" />
                  {CLINIC_INFO.phoneDisplay}
                </a>
              </li>
              <li>
                <a
                  href={`mailto:${CLINIC_INFO.email}`}
                  className="flex items-center gap-2.5 text-sm text-primary-foreground/65 hover:text-accent transition-colors"
                >
                  <Mail className="size-4 shrink-0" />
                  {CLINIC_INFO.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-primary-foreground/65">
                <MapPin className="size-4 shrink-0 mt-0.5" />
                {CLINIC_INFO.address}
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/10" />

        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/55">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>
              &copy; {new Date().getFullYear()} {CLINIC_INFO.name}. All rights reserved.
            </p>
            <p className="hidden sm:block opacity-30">•</p>
            <Link href="/admin/login" className="hover:text-accent transition-colors">
              Admin Portal
            </Link>
          </div>
          <p className="flex items-center gap-1">
            Crafted with <Heart className="size-3 fill-accent text-accent" /> for clearer vision
          </p>
        </div>
      </div>
    </footer>
  );
}
