"use client";

import React from "react";
import Link from "next/link";
import { ArrowUp } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";

const TICKER_PHRASE =
  "★ LET'S BUILD SOMETHING COOL ★ OPEN FOR INTERNSHIPS & FREELANCE ";

export function Footer() {
  const { scrollTo } = useSmoothScroll();

  return (
    <footer className="relative overflow-x-clip bg-[#F6EBD8] pt-8">
      {/* Slanted (-rotate-2) Infinite Marquee Ribbon */}
      <div className="relative z-20 -mb-6 overflow-x-clip py-4">
        <div className="marquee-hover-pause -mx-6 -rotate-2 border-y-4 border-[#111111] bg-[#FFD400] py-3.5 shadow-[0_6px_0_#111111]">
          <div
            style={{ "--marquee-duration": "24s" } as React.CSSProperties}
            className="animate-marquee-left flex w-max"
          >
            {[0, 1, 2, 3].map((idx) => (
              <span
                key={idx}
                className="font-display pr-6 text-2xl tracking-wider whitespace-nowrap text-[#111111] sm:text-3xl"
              >
                {TICKER_PHRASE}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Deep Espresso Edge-to-Edge Giant Footer */}
      <div className="relative bg-[#2E1C17] px-4 pt-16 pb-4 text-[#F6EBD8] sm:px-8 sm:pt-20">
        <div className="mx-auto max-w-6xl">
          <div className="flex flex-col items-start justify-between gap-8 border-b-2 border-[#F6EBD8]/15 pb-10 md:flex-row md:items-center">
            <div>
              <p className="text-xs font-extrabold tracking-[0.2em] text-[#FFD400] uppercase">
                PIYUSH KUMAR • PORTFOLIO 2026
              </p>
              <p className="mt-2 max-w-md text-sm leading-relaxed font-medium text-[#F6EBD8]/80">
                B.Tech CSE (Data Science) at Haldia Institute of Technology.
                Crafting Multi-Agent AI Systems, RAG Pipelines, and Full-Stack
                Web Apps.
              </p>
            </div>

            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => scrollTo("#projects")}
                className="cursor-pointer rounded-full border-2 border-[#F6EBD8]/25 px-4 py-2 text-xs font-extrabold tracking-wider text-[#F6EBD8] transition-colors hover:border-[#FFD400] hover:text-[#FFD400]"
              >
                PROJECTS
              </button>
              <button
                type="button"
                onClick={() => scrollTo("#journey")}
                className="cursor-pointer rounded-full border-2 border-[#F6EBD8]/25 px-4 py-2 text-xs font-extrabold tracking-wider text-[#F6EBD8] transition-colors hover:border-[#FFD400] hover:text-[#FFD400]"
              >
                JOURNEY
              </button>
              <button
                type="button"
                onClick={() => scrollTo("#services")}
                className="cursor-pointer rounded-full border-2 border-[#F6EBD8]/25 px-4 py-2 text-xs font-extrabold tracking-wider text-[#F6EBD8] transition-colors hover:border-[#FFD400] hover:text-[#FFD400]"
              >
                SERVICES
              </button>
              <Link
                href="/resume"
                className="rounded-full border-2 border-[#F6EBD8]/25 px-4 py-2 text-xs font-extrabold tracking-wider text-[#F6EBD8] transition-colors hover:border-[#FFD400] hover:text-[#FFD400]"
              >
                RESUME
              </Link>
              <button
                type="button"
                onClick={() => scrollTo(0)}
                className="brutal-pill inline-flex cursor-pointer items-center gap-1.5 bg-[#FFD400] px-4 py-2 text-xs font-extrabold tracking-wider text-[#111111] transition-transform hover:-translate-y-0.5"
              >
                TOP
                <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>

        {/* Edge-to-Edge Oversized Display Typography */}
        <div className="mt-8 w-full overflow-hidden select-none">
          <p className="font-display w-full text-center text-[15.2vw] leading-[0.82] tracking-[-0.01em] whitespace-nowrap text-[#F6EBD8]">
            PIYUSH KUMAR
          </p>
        </div>
      </div>
    </footer>
  );
}
