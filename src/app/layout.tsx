import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/layout/FloatingWidgets";
import { Toaster } from "@/components/ui/toast";

const inter = Inter({
  variable: "--font-sans",
  subsets: ["latin"],
  display: "swap",
});

const lora = Lora({
  variable: "--font-heading",
  subsets: ["latin"],
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL || 'https://shivaniclinic.in'),
  title: {
    default: "Shivani Clinic | Best Doctor in Town — Dr. K. M. Sharma",
    template: "%s | Shivani Clinic — Dr. K. M. Sharma",
  },
  description: "Shivani Clinic provides world-class, comprehensive medical care. Book your consultation with Dr. K. M. Sharma for expert internal medicine, pediatrics, and preventive healthcare.",
  keywords: ["best clinic near me", "Dr. K. M. Sharma", "Shivani Clinic", "physician", "internal medicine", "pediatrics clinic", "family doctor", "health checkup", "medical consultation"],
  authors: [{ name: "Dr. K. M. Sharma" }],
  creator: "Shivani Clinic",
  publisher: "Shivani Clinic",
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  alternates: {
    canonical: '/',
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Shivani Clinic",
    title: "Shivani Clinic | Trusted Medical Care by Dr. K. M. Sharma",
    description: "Book an appointment for expert medical care. Over 22 years of trusted clinical excellence.",
    images: [
      {
        url: "/clinic-overview.jpg",
        width: 1200,
        height: 630,
        alt: "Shivani Clinic Facility",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Shivani Clinic | Trusted Medical Care by Dr. K. M. Sharma",
    description: "Expert medical care, diagnostics, and family healthcare.",
    images: ["/clinic-overview.jpg"],
  },
};

// JSON-LD Structured Data for Local Medical Clinic
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  "name": "Shivani Clinic",
  "image": "https://shivaniclinic.in/clinic-overview.jpg",
  "url": "https://shivaniclinic.in",
  "telephone": "+919876543210",
  "email": "info@shivaniclinic.in",
  "address": {
    "@type": "PostalAddress",
    "streetAddress": "Nakatiya, Shajanpur Road",
    "addressLocality": "Bareilly",
    "addressRegion": "Uttar Pradesh",
    "postalCode": "243001",
    "addressCountry": "IN"
  },
  "medicalSpecialty": [
    "Internal Medicine",
    "Pediatrics",
    "Primary Care",
    "Preventive Care"
  ],
  "employee": [
    {
      "@type": "Physician",
      "name": "Dr. K. M. Sharma",
      "jobTitle": "Senior Consultant Physician",
      "medicalSpecialty": "Internal Medicine"
    }
  ],
  "openingHoursSpecification": [
    {
      "@type": "OpeningHoursSpecification",
      "dayOfWeek": [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday"
      ],
      "opens": "09:00",
      "closes": "20:00"
    }
  ],
  "priceRange": "$$"
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" data-scroll-behavior="smooth">
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body
        className={`${inter.variable} ${lora.variable} antialiased min-h-screen flex flex-col font-sans`}>
        <Toaster>
          <TopBar />
          <Navbar />
          <main className="flex-1">
            {children}
          </main>
          <Footer />
          <FloatingWidgets />
        </Toaster>
      </body>
    </html>
  );
}
