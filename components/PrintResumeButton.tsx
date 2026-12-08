"use client";

import React from "react";
import { Printer } from "lucide-react";

export function PrintResumeButton() {
  return (
    <button
      type="button"
      onClick={() => window.print()}
      className="brutal-pill inline-flex cursor-pointer items-center gap-2 bg-[#FFD400] px-5 py-2 text-xs font-extrabold tracking-wider text-[#111111] transition-transform hover:-translate-y-0.5"
    >
      <Printer className="h-4 w-4" aria-hidden="true" />
      PRINT / SAVE PDF
    </button>
  );
}
