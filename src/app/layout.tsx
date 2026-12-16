import type { Metadata } from "next";
import { Inter, Lora } from "next/font/google";
import "./globals.css";
import { TopBar } from "@/components/layout/TopBar";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { FloatingWidgets } from "@/components/layout/FloatingWidgets";
import { Toaster } from "@/components/ui/toast";
import { CLINIC_INFO, EYECARE_STOCK_IMAGES } from "@/config/clinic";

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
  metadataBase: new URL(CLINIC_INFO.siteUrl),
  title: {
    default: `${CLINIC_INFO.name} | ${CLINIC_INFO.specialty}`,
    template: `%s | ${CLINIC_INFO.name}`,
  },
  description:
    "Astha Eye Care Center offers expert Eye Care & Ophthalmology services including computerized eye testing, slit-lamp diagnostics, cataract & glaucoma screening, myopia care, and prescription eyewear.",
  keywords: [
    "Astha Eye Care Center",
    "Eye Care and Ophthalmology",
    "eye clinic near me",
    "computerized eye testing",
    "cataract evaluation",
    "glaucoma screening",
    "myopia control",
    "eye care Gajraula",
    "Astha Eye Care Center Gajraula",
    "slit lamp eye exam",
  ],
  authors: [{ name: CLINIC_INFO.name }],
  creator: CLINIC_INFO.name,
  publisher: CLINIC_INFO.name,
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  alternates: {
    canonical: "/",
  },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: CLINIC_INFO.name,
    title: `${CLINIC_INFO.name} | ${CLINIC_INFO.specialty}`,
    description:
      "Comprehensive eye exams, computerized autorefractometry, slit-lamp diagnostics, glaucoma & cataract care. Call +91 7906769972.",
    images: [
      {
        url: EYECARE_STOCK_IMAGES.digitalEyeLab,
        width: 1200,
        height: 630,
        alt: `${CLINIC_INFO.name} — ${CLINIC_INFO.specialty}`,
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: `${CLINIC_INFO.name} | ${CLINIC_INFO.specialty}`,
    description:
      "Precision computerized vision testing, cataract & glaucoma screening, and optical care.",
    images: [EYECARE_STOCK_IMAGES.digitalEyeLab],
  },
};

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "MedicalClinic",
  name: CLINIC_INFO.name,
  description:
    "Specialized Eye Care & Ophthalmology clinic offering computerized autorefraction, slit-lamp biomicroscopy, glaucoma screening, myopia management, and optical consultation.",
  image: `${CLINIC_INFO.siteUrl}${EYECARE_STOCK_IMAGES.digitalEyeLab}`,
  url: CLINIC_INFO.siteUrl,
  telephone: CLINIC_INFO.phoneDisplay,
  email: CLINIC_INFO.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: "Dhanaura Rd",
    addressLocality: "Gajraula",
    addressRegion: "Uttar Pradesh",
    postalCode: "244235",
    addressCountry: "IN",
  },
  medicalSpecialty: [
    "Ophthalmology",
    "Optometry",
    "Glaucoma Screening",
    "Cataract Care",
    "Pediatric Vision",
  ],
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: [
        "Monday",
        "Tuesday",
        "Wednesday",
        "Thursday",
        "Friday",
        "Saturday",
      ],
      opens: "09:00",
      closes: "19:00",
    },
  ],
  priceRange: "$$",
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
        className={`${inter.variable} ${lora.variable} antialiased min-h-screen flex flex-col font-sans`}
      >
        <Toaster>
          <TopBar />
          <Navbar />
          <main className="flex-1">{children}</main>
          <Footer />
          <FloatingWidgets />
        </Toaster>
      </body>
    </html>
  );
}
