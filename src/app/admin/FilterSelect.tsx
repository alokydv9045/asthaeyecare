"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { Filter } from "lucide-react";

export function FilterSelect() {
  const router = useRouter();
  const searchParams = useSearchParams();
  const currentFilter = searchParams.get("filter") || "all";

  return (
    <div className="flex items-center gap-2 bg-white border border-[#F3F2EE] rounded-xl px-3 py-1 shadow-sm">
      <Filter className="size-4 text-muted-foreground" />
      <select
        value={currentFilter}
        onChange={(e) => router.push(`?filter=${e.target.value}`)}
        className="bg-transparent text-sm font-medium focus:outline-none py-1.5 min-w-[140px] cursor-pointer"
      >
        <option value="all">All Appointments</option>
        <option value="urgent">Urgent Priority</option>
        <option value="pending">Pending Status</option>
        <option value="confirmed">Confirmed Status</option>
        <option value="cancelled">Cancelled</option>
      </select>
    </div>
  );
}
