"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { CheckCircle2, XCircle, Loader2, Check } from "lucide-react";
import { toast } from "@/components/ui/toast";

export function AppointmentStatusActions({
  id,
  currentStatus,
}: {
  id: string;
  currentStatus: "pending" | "confirmed" | "cancelled";
}) {
  const router = useRouter();
  const [updating, setUpdating] = useState<string | null>(null);

  async function updateStatus(status: "confirmed" | "cancelled") {
    setUpdating(status);
    try {
      const res = await fetch(`/api/appointments/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(data.error || "Update failed");
      }
      toast.add({
        title: `Appointment ${status}`,
        description: `Status updated to ${status}.`,
        type: "success",
      });
      router.refresh();
    } catch (error) {
      toast.add({
        title: "Update Failed",
        description:
          error instanceof Error ? error.message : "Could not update status",
        type: "error",
      });
    } finally {
      setUpdating(null);
    }
  }

  return (
    <div className="grid grid-cols-2 gap-2">
      <button
        type="button"
        disabled={updating !== null || currentStatus === "confirmed"}
        onClick={() => updateStatus("confirmed")}
        className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-[#235056] text-white hover:bg-[#1A3B40] disabled:opacity-45 transition-colors"
      >
        {updating === "confirmed" ? (
          <Loader2 className="size-3.5 animate-spin" />
        ) : (
          <CheckCircle2 className="size-3.5" />
        )}
        Confirm
      </button>
      <button
        type="button"
        disabled={updating !== null || currentStatus === "cancelled"}
        onClick={() => updateStatus("cancelled")}
        className="flex items-center justify-center gap-1.5 py-2 px-3 rounded-xl text-xs font-semibold bg-rose-50 text-rose-700 border border-rose-200 hover:bg-rose-100 disabled:opacity-45 transition-colors"
      >
        {updating === "cancelled" ? (
          <Loader2 className="size-3.5 animate-spin" />
        ) : (
          <XCircle className="size-3.5" />
        )}
        Cancel
      </button>
    </div>
  );
}

export function InquiryStatusAction({
  id,
  currentStatus,
}: {
  id: string;
  currentStatus: "new" | "resolved";
}) {
  const router = useRouter();
  const [updating, setUpdating] = useState(false);

  async function toggleStatus() {
    setUpdating(true);
    const nextStatus = currentStatus === "new" ? "resolved" : "new";
    try {
      const res = await fetch(`/api/inquiries/${id}`, {
        method: "PATCH",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ status: nextStatus }),
      });
      if (!res.ok) throw new Error("Update failed");
      toast.add({
        title: "Inquiry Updated",
        description: `Marked as ${nextStatus}.`,
        type: "success",
      });
      router.refresh();
    } catch {
      toast.add({
        title: "Error",
        description: "Unable to update inquiry status.",
        type: "error",
      });
    } finally {
      setUpdating(false);
    }
  }

  return (
    <button
      type="button"
      disabled={updating}
      onClick={toggleStatus}
      className="inline-flex items-center gap-1.5 text-xs font-semibold px-3 py-1.5 rounded-lg border border-[#235056]/20 bg-[#F0F4F4] text-[#235056] hover:bg-[#E2ECEC] disabled:opacity-50"
    >
      {updating ? (
        <Loader2 className="size-3.5 animate-spin" />
      ) : (
        <Check className="size-3.5" />
      )}
      {currentStatus === "new" ? "Mark Resolved" : "Reopen"}
    </button>
  );
}
