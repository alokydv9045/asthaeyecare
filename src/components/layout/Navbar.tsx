"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState, useEffect } from "react";
import { Button, buttonVariants } from "@/components/ui/button";
import { Sheet, SheetContent, SheetTrigger } from "@/components/ui/sheet";
import { Menu, Phone, Eye } from "lucide-react";
import { cn } from "@/lib/utils";
import { CLINIC_INFO } from "@/config/clinic";

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services" },
  { name: "Gallery", href: "/gallery" },
  { name: "Contact", href: "/contact" },
  { name: "FAQ", href: "/faq" },
];

export function Navbar() {
  const pathname = usePathname();
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <header
      className={cn(
        "sticky top-0 z-50 w-full transition-all duration-300",
        scrolled
          ? "bg-background/95 backdrop-blur-md border-b border-border/50 shadow-sm"
          : "bg-background/80 backdrop-blur-sm border-b border-border/20"
      )}
    >
      <div className="container flex h-16 md:h-18 max-w-screen-xl items-center justify-between mx-auto px-4 md:px-6">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2.5 group">
          <div className="w-9 h-9 rounded-lg bg-[#235056] flex items-center justify-center transition-transform group-hover:scale-105 shadow-xs">
            <Eye className="w-5 h-5 text-[#E29547]" />
          </div>
          <div className="flex flex-col">
            <span className="font-heading text-base sm:text-lg font-bold text-primary leading-tight">
              {CLINIC_INFO.name}
            </span>
            <span className="text-[10px] text-muted-foreground leading-tight hidden sm:block">
              {CLINIC_INFO.specialty}
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav className="hidden lg:flex items-center gap-1" aria-label="Main navigation">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={cn(
                "relative px-3.5 py-2 text-sm font-medium rounded-lg transition-colors duration-200",
                pathname === link.href
                  ? "text-primary bg-primary/8"
                  : "text-muted-foreground hover:text-foreground hover:bg-muted/60"
              )}
            >
              {link.name}
              {pathname === link.href && (
                <span className="absolute bottom-0 left-1/2 -translate-x-1/2 w-5 h-0.5 bg-primary rounded-full" />
              )}
            </Link>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden lg:flex items-center gap-3">
          <Button asChild variant="ghost" size="sm" className="text-muted-foreground gap-1.5">
            <a href={CLINIC_INFO.phoneHref}>
              <Phone className="size-3.5 text-primary" />
              <span className="hidden xl:inline">{CLINIC_INFO.phoneDisplay}</span>
              <span className="xl:hidden">Call</span>
            </a>
          </Button>
          <Button
            asChild
            size="default"
            className="bg-accent text-accent-foreground hover:bg-accent/90 shadow-sm font-semibold px-5"
          >
            <Link href="/appointment">Book Eye Checkup</Link>
          </Button>
        </div>

        {/* Mobile Menu */}
        <div className="flex lg:hidden items-center gap-2">
          <Button asChild variant="ghost" size="icon" className="text-primary" aria-label="Call clinic">
            <a href={CLINIC_INFO.phoneHref}>
              <Phone className="size-4" />
            </a>
          </Button>
          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger className={cn(buttonVariants({ variant: "ghost", size: "icon" }))}>
              <Menu className="size-5" />
              <span className="sr-only">Open menu</span>
            </SheetTrigger>
            <SheetContent side="right" className="w-72 p-0">
              <div className="flex flex-col h-full">
                <div className="flex items-center justify-between p-4 border-b">
                  <div className="flex items-center gap-2">
                    <Eye className="size-4 text-[#E29547]" />
                    <span className="font-heading font-bold text-primary">
                      {CLINIC_INFO.shortName}
                    </span>
                  </div>
                </div>
                <nav className="flex-1 overflow-y-auto py-4 px-3" aria-label="Mobile navigation">
                  {navLinks.map((link) => (
                    <Link
                      key={link.href}
                      href={link.href}
                      onClick={() => setMobileOpen(false)}
                      className={cn(
                        "flex items-center px-4 py-3 rounded-lg text-base font-medium transition-colors mb-1",
                        pathname === link.href
                          ? "bg-primary/10 text-primary"
                          : "text-muted-foreground hover:bg-muted hover:text-foreground"
                      )}
                    >
                      {link.name}
                    </Link>
                  ))}
                </nav>
                <div className="p-4 border-t space-y-2">
                  <a
                    href={CLINIC_INFO.phoneHref}
                    className="flex items-center justify-center gap-2 text-xs font-semibold text-primary py-2"
                  >
                    <Phone className="size-3.5" /> {CLINIC_INFO.phoneDisplay}
                  </a>
                  <Button
                    asChild
                    className="w-full bg-accent text-accent-foreground hover:bg-accent/90 font-semibold h-12 text-base"
                    onClick={() => setMobileOpen(false)}
                  >
                    <Link href="/appointment">Book Eye Checkup</Link>
                  </Button>
                </div>
              </div>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}
