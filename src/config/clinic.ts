export interface EyeCareService {
  slug: string;
  title: string;
  shortTitle: string;
  description: string;
  details: string[];
  image: string;
  imageAlt: string;
  category: "diagnostics" | "treatment" | "optical";
}

export interface GalleryPhoto {
  id: string;
  src: string;
  label: string;
  caption: string;
  category: "clinic" | "eyecare";
  span?: string;
  cropEdge?: boolean;
}

export const CLINIC_INFO = {
  name: "Astha Eye Care Center",
  shortName: "Astha Eye Care",
  specialty: "Eye Care & Ophthalmology",
  tagline: "Precision Vision Care, Diagnostics & Ophthalmology",
  phoneDisplay: "+91 7906769972",
  phoneHref: "tel:+917906769972",
  whatsappNumber: "917906769972",
  whatsappHref:
    "https://wa.me/917906769972?text=Hello%20Astha%20Eye%20Care%20Center%2C%20I%20would%20like%20to%20book%20an%20eye%20checkup.",
  email: "care@asthaeyecare.in",
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL || "https://asthaeyecare.in",
  address: "Dhanaura Rd, Gajraula, Uttar Pradesh 244235",
  mapQueryUrl:
    "https://maps.google.com/?q=Astha+Eye+Care+Center,+Dhanaura+Rd,+Gajraula,+Uttar+Pradesh+244235",
  mapEmbedUrl:
    "https://maps.google.com/maps?q=Dhanaura+Rd,+Gajraula,+Uttar+Pradesh+244235&t=&z=15&ie=UTF8&iwloc=&output=embed",
  hours: {
    weekdays: "Mon – Sat: 09:00 AM – 07:00 PM (Closes 7 PM)",
    sunday: "Sun: Prior Appointment & Urgent Eye Care",
  },
} as const;

export const ASTHA_CLINIC_IMAGES = {
  autorefractometerExam:
    "/astha eye care images/Screenshot 2026-12-16 152105.png",
  visionChartTesting:
    "/astha eye care images/Screenshot 2026-12-16 152122.png",
  equipmentUnit: "/astha eye care images/Screenshot 2026-12-16 152136.png",
  trialLensRefraction:
    "/astha eye care images/Screenshot 2026-12-16 152205.png",
  slitLampConsultation:
    "/astha eye care images/Screenshot 2026-12-16 152225.png",
  specialistPortrait:
    "/astha eye care images/Screenshot 2026-12-16 152247.png",
  patientRefraction:
    "/astha eye care images/Screenshot 2026-12-16 152307.png",
  overheadDiagnostics:
    "/astha eye care images/Screenshot 2026-12-16 152330.png",
  patientConsoleExam:
    "/astha eye care images/Screenshot 2026-12-16 152352.png",
  slitLampRoom: "/astha eye care images/Screenshot 2026-12-16 152426.png",
} as const;

export const EYECARE_STOCK_IMAGES = {
  glaucomaScan:
    "/eyecare/Alcon eyecare leader acquires Israeli glaucoma care company.jpg",
  lasikProcedure:
    "/eyecare/Best Lasik Surgeons in Ahmedabad – Complete Guide to LASIK Surgery and Benefits.jpg",
  eyewearVisionTest: "/eyecare/download.jpg",
  myopiaDiagram: "/eyecare/How can you effectively slow down Myopia_.jpg",
  digitalEyeLab: "/eyecare/Laboratory.jpg",
  laserEyeSuite:
    "/eyecare/LASIK Surgery in Andheri Near Me _ Vr Healthy Guide.jpg",
} as const;

export const APPOINTMENT_DEPARTMENTS = [
  "Comprehensive Eye Checkup & Refraction",
  "Cataract Evaluation & Surgery Consultation",
  "Glaucoma Screening & IOP Check",
  "Myopia Control & Pediatric Eye Care",
  "Retina, Diabetic Eye & Squint Care",
  "Dry Eye, Cornea & Contact Lens Fitting",
] as const;

export const EYE_CARE_SERVICES: EyeCareService[] = [
  {
    slug: "comprehensive-refraction",
    title: "Comprehensive Eye Checkup & Refraction",
    shortTitle: "Computerized Eye Testing",
    description:
      "Digital autorefractometry paired with precision trial-frame subjective refraction and LED Snellen visual acuity testing.",
    details: [
      "Matronix QK30+ computerized autorefraction",
      "Subjective trial-lens power verification",
      "Near & distance vision prescription accuracy",
    ],
    image: ASTHA_CLINIC_IMAGES.autorefractometerExam,
    imageAlt: "Computerized autorefractometer eye checkup at Astha Eye Care Center",
    category: "diagnostics",
  },
  {
    slug: "slit-lamp-biomicroscopy",
    title: "Slit-Lamp & Anterior Segment Evaluation",
    shortTitle: "Slit-Lamp Examination",
    description:
      "High-magnification microscopic inspection of the cornea, iris, crystalline lens, and tear film for early detection of ocular conditions.",
    details: [
      "Corneal clarity & dry-eye tear film assessment",
      "Early cataract & lens opacity grading",
      "Foreign body removal & red-eye triage",
    ],
    image: ASTHA_CLINIC_IMAGES.slitLampRoom,
    imageAlt: "Slit-lamp anterior segment examination at Astha Eye Care Center",
    category: "diagnostics",
  },
  {
    slug: "glaucoma-screening",
    title: "Glaucoma Screening & Eye Pressure Check",
    shortTitle: "Glaucoma & IOP Care",
    description:
      "Preventive intraocular pressure screening and optic nerve assessment to protect peripheral vision before silent damage occurs.",
    details: [
      "Intraocular pressure (IOP) monitoring",
      "Optic disc & visual field risk screening",
      "Long-term glaucoma medication follow-ups",
    ],
    image: EYECARE_STOCK_IMAGES.glaucomaScan,
    imageAlt: "Digital glaucoma and iris diagnostic visualization",
    category: "treatment",
  },
  {
    slug: "myopia-pediatric-care",
    title: "Myopia Control & Pediatric Eye Care",
    shortTitle: "Myopia & Child Vision",
    description:
      "Child-friendly vision screening, progressive myopia management, amblyopia detection, and digital eye strain counseling.",
    details: [
      "School-age myopia progression monitoring",
      "Screen-time & digital eye strain management",
      "Blue-cut & anti-fatigue lens guidance",
    ],
    image: EYECARE_STOCK_IMAGES.myopiaDiagram,
    imageAlt: "Myopia focal anatomy and vision correction diagram",
    category: "treatment",
  },
  {
    slug: "cataract-lasik-counseling",
    title: "Cataract & Refractive Surgery Consultation",
    shortTitle: "Cataract & LASIK Guidance",
    description:
      "Pre-operative evaluation, IOL lens counseling, LASIK candidacy screening, and structured post-operative follow-up care.",
    details: [
      "Cataract maturity & visual impact assessment",
      "Pre-LASIK corneal & refractive workup",
      "Post-surgery recovery monitoring",
    ],
    image: EYECARE_STOCK_IMAGES.lasikProcedure,
    imageAlt: "Precision refractive laser and surgical eye care",
    category: "treatment",
  },
  {
    slug: "optical-eyewear-fitting",
    title: "Prescription Eyewear & Contact Lens Fitting",
    shortTitle: "Optical & Lens Fitting",
    description:
      "Accurate pupillary distance measurement, progressive lens fitting, blue-cut digital protection, and contact lens trials.",
    details: [
      "Single-vision, bifocal & progressive fitting",
      "Anti-glare & blue-light filter options",
      "Contact lens hygiene & wear coaching",
    ],
    image: EYECARE_STOCK_IMAGES.eyewearVisionTest,
    imageAlt: "Patient checking prescription eyeglasses with vision chart",
    category: "optical",
  },
];

export const GALLERY_PHOTOS: GalleryPhoto[] = [
  {
    id: "clinic-autorefract",
    src: ASTHA_CLINIC_IMAGES.autorefractometerExam,
    label: "Computerized Autorefractometry Suite",
    caption:
      "Digital eye power measurement using our Matronix QK30+ autorefractometer and illuminated LED vision chart.",
    category: "clinic",
    span: "md:col-span-2 md:row-span-2",
    cropEdge: true,
  },
  {
    id: "clinic-specialist",
    src: ASTHA_CLINIC_IMAGES.specialistPortrait,
    label: "Specialist Eye Care Workstation",
    caption:
      "Lead eye care consultant with integrated slit-lamp and digital diagnostic unit.",
    category: "clinic",
    cropEdge: true,
  },
  {
    id: "clinic-equipment",
    src: ASTHA_CLINIC_IMAGES.equipmentUnit,
    label: "Matronix QK30+ & Slit-Lamp Unit",
    caption:
      "Dual diagnostic ophthalmic workstation for corneal, lens, and refractive evaluation.",
    category: "clinic",
    cropEdge: true,
  },
  {
    id: "clinic-snellen",
    src: ASTHA_CLINIC_IMAGES.visionChartTesting,
    label: "Digital LED Visual Acuity Testing",
    caption:
      "Subjective trial-frame refraction with mirror-calibrated digital Snellen chart.",
    category: "clinic",
    cropEdge: true,
  },
  {
    id: "clinic-slitlamp-room",
    src: ASTHA_CLINIC_IMAGES.slitLampRoom,
    label: "Slit-Lamp Biomicroscopy Exam",
    caption:
      "Detailed anterior segment eye examination with dedicated blue-cut lens counseling.",
    category: "clinic",
    cropEdge: true,
  },
  {
    id: "clinic-trial-set",
    src: ASTHA_CLINIC_IMAGES.trialLensRefraction,
    label: "Full Ophthalmic Trial Lens Set",
    caption:
      "Precision trial-lens drawer and near-vision chart verification for accurate prescriptions.",
    category: "clinic",
    cropEdge: true,
  },
  {
    id: "clinic-patient-refract",
    src: ASTHA_CLINIC_IMAGES.patientRefraction,
    label: "Subjective Power Verification",
    caption:
      "Patient comfort-focused refraction testing for crisp distance and reading clarity.",
    category: "clinic",
    cropEdge: true,
  },
  {
    id: "clinic-slitlamp-consult",
    src: ASTHA_CLINIC_IMAGES.slitLampConsultation,
    label: "Guided Refraction Consultation",
    caption:
      "Step-by-step vision evaluation and prescription counseling for every patient.",
    category: "clinic",
    cropEdge: true,
  },
  {
    id: "clinic-overhead",
    src: ASTHA_CLINIC_IMAGES.overheadDiagnostics,
    label: "Digital Retinal & Corneal Focus",
    caption:
      "High-precision alignment screen during computerized ocular screening.",
    category: "clinic",
    cropEdge: true,
  },
  {
    id: "clinic-console",
    src: ASTHA_CLINIC_IMAGES.patientConsoleExam,
    label: "Diagnostic Console Screening",
    caption:
      "Rapid non-invasive ocular alignment and refractive power capture.",
    category: "clinic",
    cropEdge: true,
  },
  {
    id: "eyecare-lab",
    src: EYECARE_STOCK_IMAGES.digitalEyeLab,
    label: "Digital Ophthalmology Diagnostics",
    caption:
      "Modern digital eye diagnostics combining high-resolution imaging and chart evaluation.",
    category: "eyecare",
    span: "md:col-span-2",
  },
  {
    id: "eyecare-glaucoma",
    src: EYECARE_STOCK_IMAGES.glaucomaScan,
    label: "Glaucoma & Optic Nerve Screening",
    caption:
      "Early detection of elevated eye pressure and optic nerve stress to preserve sight.",
    category: "eyecare",
  },
  {
    id: "eyecare-myopia",
    src: EYECARE_STOCK_IMAGES.myopiaDiagram,
    label: "Myopia Control & Retinal Focus",
    caption:
      "Evidence-based myopia evaluation helping children and adults manage nearsightedness.",
    category: "eyecare",
  },
  {
    id: "eyecare-eyewear",
    src: EYECARE_STOCK_IMAGES.eyewearVisionTest,
    label: "Prescription Eyewear Verification",
    caption:
      "Clear, comfortable vision with custom-fitted frames and anti-reflective lenses.",
    category: "eyecare",
  },
  {
    id: "eyecare-lasik",
    src: EYECARE_STOCK_IMAGES.lasikProcedure,
    label: "LASIK & Refractive Pre-Screening",
    caption:
      "Comprehensive pre-surgical corneal evaluation and laser vision counseling.",
    category: "eyecare",
  },
  {
    id: "eyecare-laser-suite",
    src: EYECARE_STOCK_IMAGES.laserEyeSuite,
    label: "Advanced Laser Vision Care",
    caption:
      "Precision refractive and cataract referral guidance with post-care support.",
    category: "eyecare",
    span: "md:col-span-2",
  },
];
