
"use client";

import { AlertCircle, CheckCircle2, Info } from "lucide-react";

interface JsonStatusProps {
  status: "idle" | "success" | "error";
  message: string;
}

export default function JsonStatus({
  status,
  message,
}: JsonStatusProps) {
  if (status === "idle") {
    return (
      <div className="flex items-center gap-2 text-xs text-slate-500">
        <Info size={15} />
        Ready to process JSON
      </div>
    );
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex items-center gap-2 text-xs text-emerald-400"
      >
        <CheckCircle2 size={15} />
        {message}
      </div>
    );
  }

  return (
    <div
      role="alert"
      className="flex items-start gap-2 text-xs leading-5 text-red-400"
    >
      <AlertCircle size={15} className="mt-0.5 shrink-0" />
      {message}
    </div>
  );
}
