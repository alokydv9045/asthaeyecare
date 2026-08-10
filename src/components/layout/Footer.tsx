import Link from "next/link";
import { Heart, Phone, Mail, MapPin, HeartPulse } from "lucide-react";
import { Separator } from "@/components/ui/separator";

const footerLinks = {
  clinic: [
    { name: "About Us", href: "/about" },
    { name: "Our Services", href: "/services" },
    { name: "Gallery", href: "/gallery" },
    { name: "FAQ", href: "/faq" },
  ],
  patients: [
    { name: "Book Appointment", href: "/appointment" },
    { name: "Contact Us", href: "/contact" },
  ],
};

export function Footer() {
  return (
    <footer className="bg-primary text-primary-foreground">
      {/* Main Footer */}
      <div className="container max-w-screen-xl mx-auto px-4 md:px-6 pt-16 pb-8">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10 lg:gap-12">
          {/* Brand */}
          <div className="sm:col-span-2 lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-4">
              <div className="w-9 h-9 rounded-lg bg-white flex items-center justify-center shadow-sm">
                <HeartPulse className="w-6 h-6 text-[#E29547] animate-heartbeat" />
              </div>
              <span className="font-heading text-xl font-bold">Shivani Clinic</span>
            </div>
            <p className="text-primary-foreground/70 text-sm leading-relaxed max-w-xs">
              Providing compassionate and comprehensive medical care for the whole family since 2010.
            </p>
          </div>

          {/* Clinic Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/90">Clinic</h4>
            <ul className="space-y-3">
              {footerLinks.clinic.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/60 hover:text-accent transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Patient Links */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/90">For Patients</h4>
            <ul className="space-y-3">
              {footerLinks.patients.map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-sm text-primary-foreground/60 hover:text-accent transition-colors duration-200"
                  >
                    {link.name}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="font-semibold text-sm uppercase tracking-wider mb-4 text-primary-foreground/90">Contact</h4>
            <ul className="space-y-3">
              <li>
                <a href="tel:+919876543210" className="flex items-center gap-2.5 text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                  <Phone className="size-4 shrink-0" />
                  +91 98765 43210
                </a>
              </li>
              <li>
                <a href="mailto:info@shivaniclinic.com" className="flex items-center gap-2.5 text-sm text-primary-foreground/60 hover:text-accent transition-colors">
                  <Mail className="size-4 shrink-0" />
                  info@shivaniclinic.com
                </a>
              </li>
              <li className="flex items-start gap-2.5 text-sm text-primary-foreground/60">
                <MapPin className="size-4 shrink-0 mt-0.5" />
                Nakatiya, Shajanpur Road, Bareilly, Uttar Pradesh
              </li>
            </ul>
          </div>
        </div>

        <Separator className="my-8 bg-primary-foreground/10" />

        {/* Bottom Bar */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-primary-foreground/50">
          <div className="flex flex-col sm:flex-row items-center gap-2 sm:gap-4 text-center sm:text-left">
            <p>&copy; {new Date().getFullYear()} Shivani Clinic. All rights reserved.</p>
            <p className="hidden sm:block opacity-30">•</p>
            <p>Developed by <a href="https://alokyadav.me" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline font-medium">Rao Alok yadav</a></p>
            <p className="hidden sm:block opacity-30">•</p>
            <Link href="/admin/login" className="hover:text-accent transition-colors">Admin Login</Link>
          </div>
          <p className="flex items-center gap-1">
            Made with <Heart className="size-3 fill-accent text-accent" /> for better healthcare
          </p>
        </div>
      </div>
    </footer>
  );
}
