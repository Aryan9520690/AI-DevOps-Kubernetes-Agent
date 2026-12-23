"use client";

import { useHealth } from "@/hooks/useHealth";

export default function SystemStatus() {
  const { isPending, isError } = useHealth();
  const status = isPending ? "Checking..." : isError ? "Backend unavailable" : "Ready";

  return (
    <p className="text-sm text-slate-600">
      System Status: <span className="font-medium text-slate-900">{status}</span>
    </p>
  );
}
