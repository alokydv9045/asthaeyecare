import { z } from "zod";

export const inquirySchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name").max(120),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, "Enter a valid 10-digit mobile number"),
  email: z.string().trim().email("Enter a valid email address").optional().or(z.literal("")),
  subject: z.string().trim().min(2, "Please select a subject").max(120),
  message: z
    .string()
    .trim()
    .min(5, "Please enter your message (at least 5 characters)")
    .max(1000),
});

export const inquiryStatusSchema = z.object({
  status: z.enum(["new", "resolved"]),
});

export type InquiryFormValues = z.infer<typeof inquirySchema>;
