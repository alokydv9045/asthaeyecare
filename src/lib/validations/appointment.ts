import { z } from "zod";

export const appointmentSchema = z.object({
  name: z.string().trim().min(2, "Please enter your full name"),
  phone: z
    .string()
    .trim()
    .regex(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),
  email: z.string().trim().email("Enter a valid email address").optional().or(z.literal("")),
  age: z.number().int().min(1, "Age must be at least 1").max(120, "Age must be 120 or under"),
  gender: z.enum(["Male", "Female", "Other"]),
  department: z.string().trim().min(2, "Please select an eye care department"),
  date: z.date({ message: "Please select a valid appointment date" }),
  timeSlot: z.string().trim().min(1, "Please select a time slot"),
  reason: z
    .string()
    .trim()
    .min(5, "Please briefly describe your eye concern or symptoms")
    .max(500),
  isUrgent: z.boolean().optional().default(false),
});

export const appointmentStatusSchema = z.object({
  status: z.enum(["pending", "confirmed", "cancelled"]),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;
