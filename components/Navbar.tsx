"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function Navbar() {
  const { isPreloaderDone, scrollTo } = useSmoothScroll();

  return (
    <motion.header
      initial={{ opacity: 0, y: -24 }}
      animate={
        isPreloaderDone
          ? { opacity: 1, y: 0 }
          : { opacity: 0, y: -24 }
      }
      transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
      className={`fixed top-3 left-1/2 z-40 w-[calc(100%-1.5rem)] max-w-fit -translate-x-1/2 ${
        isPreloaderDone ? "pointer-events-auto" : "pointer-events-none"
      }`}
    >
      <nav
        aria-label="Primary navigation"
        className="brutal-pill flex items-center justify-between gap-0.5 bg-[#F6EBD8]/95 px-1.5 py-1.5 backdrop-blur-sm sm:gap-2 sm:px-2.5 sm:py-2"
      >
        <button
          type="button"
          onClick={() => scrollTo(0)}
          className="cursor-pointer rounded-full border-2 border-[#111111] bg-[#FFD400] px-2.5 py-1 font-display text-xs tracking-wider text-[#111111] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 sm:px-4 sm:text-base"
        >
          PIYUSH
        </button>

        <div className="flex items-center gap-0.5 sm:gap-1.5">
          <button
            type="button"
            onClick={() => scrollTo("#projects")}
            className="cursor-pointer rounded-full px-2 py-1.5 text-[10px] font-bold tracking-wide text-[#2E1C17] transition-colors hover:bg-[#111111] hover:text-[#F6EBD8] sm:px-3.5 sm:text-xs"
          >
            PROJECTS
          </button>
          <button
            type="button"
            onClick={() => scrollTo("#journey")}
            className="cursor-pointer rounded-full px-2 py-1.5 text-[10px] font-bold tracking-wide text-[#2E1C17] transition-colors hover:bg-[#111111] hover:text-[#F6EBD8] sm:px-3.5 sm:text-xs"
          >
            JOURNEY
          </button>
          <Link
            href="/resume"
            className="inline-flex items-center gap-0.5 rounded-full px-2 py-1.5 text-[10px] font-bold tracking-wide text-[#2E1C17] transition-colors hover:bg-[#156BF5] hover:text-white sm:px-3.5 sm:text-xs"
          >
            RESUME
            <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
          </Link>
          <button
            type="button"
            onClick={() => scrollTo("#contact")}
            className="cursor-pointer rounded-full border-2 border-[#111111] bg-[#E64937] px-2.5 py-1 text-[10px] font-bold tracking-wide text-white shadow-[2px_2px_0px_#111111] transition-transform duration-150 hover:-translate-y-0.5 active:translate-y-0 sm:px-4 sm:text-xs"
          >
            CONTACT
          </button>
        </div>
      </nav>
    </motion.header>
  );
}
