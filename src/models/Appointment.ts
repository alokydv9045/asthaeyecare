import mongoose, { Schema, Document } from "mongoose";

export interface IAppointment extends Document {
  name: string;
  phone: string;
  email?: string;
  age: number;
  gender: string;
  department: string;
  date: Date;
  timeSlot: string;
  reason: string;
  isUrgent: boolean;
  status: "pending" | "confirmed" | "cancelled";
  createdAt: Date;
}

const AppointmentSchema = new Schema<IAppointment>({
  name: { type: String, required: true },
  phone: { type: String, required: true },
  email: { type: String, required: false },
  age: { type: Number, required: true },
  gender: { type: String, required: true },
  department: { type: String, required: true },
  date: { type: Date, required: true },
  timeSlot: { type: String, required: true },
  reason: { type: String, required: true },
  isUrgent: { type: Boolean, default: false },
  status: { type: String, enum: ["pending", "confirmed", "cancelled"], default: "pending" },
  createdAt: { type: Date, default: Date.now },
});

export const Appointment = mongoose.models.Appointment || mongoose.model<IAppointment>("Appointment", AppointmentSchema);
