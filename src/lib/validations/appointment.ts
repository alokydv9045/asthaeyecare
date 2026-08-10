import { z } from "zod";

export const appointmentSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  phone: z.string().regex(/^[0-9]{10}$/, "Enter a valid 10-digit phone number"),
  email: z.string().email().optional().or(z.literal("")),
  age: z.number().min(1).max(120),
  gender: z.string(),
  department: z.string(),
  date: z.date({ message: "Please select a date" }),
  timeSlot: z.string().min(1, "Please select a time slot"),
  reason: z.string().min(5, "Please briefly describe your reason for visit").max(500),
  isUrgent: z.boolean().optional().default(false),
});

export type AppointmentFormValues = z.infer<typeof appointmentSchema>;
