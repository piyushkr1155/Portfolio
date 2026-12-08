"use client";

import React, { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Pause, Play, Sparkles } from "lucide-react";
import { SKILL_MARQUEE_ROWS, type SkillBadgeItem } from "@/data/portfolio";
import { useSmoothScroll } from "./SmoothScrollProvider";

function SkillBadgeIcon({ iconKey }: { iconKey: SkillBadgeItem["iconKey"] }) {
  switch (iconKey) {
    case "python":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M12 2c-3.5 0-3.3 1.5-3.3 1.5v1.8h3.4v.6H6.9S4 5.5 4 9.2s2.5 3.6 2.5 3.6h1.5v-1.7s-.1-2.5 2.4-2.5h3.9s2.2 0 2.2-2.1V3.8S16.8 2 12 2zm-1.8 1.2a.7.7 0 1 1 0 1.4.7.7 0 0 1 0-1.4z"
            fill="currentColor"
          />
          <path
            d="M12 22c3.5 0 3.3-1.5 3.3-1.5v-1.8h-3.4v-.6h5.2s2.9.4 2.9-3.3-2.5-3.6-2.5-3.6H16v1.7s.1 2.5-2.4 2.5H9.7s-2.2 0-2.2 2.1v2.7S7.2 22 12 22zm1.8-1.2a.7.7 0 1 1 0-1.4.7.7 0 0 1 0 1.4z"
            fill="currentColor"
            opacity="0.72"
          />
        </svg>
      );
    case "fastapi":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M13 5.5L8.5 13h3.3l-.8 5.5L15.5 11h-3.3l.8-5.5z" fill="currentColor" />
        </svg>
      );
    case "nextjs":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <circle cx="12" cy="12" r="9.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M8.5 16V8l8.5 10.5M15.5 8v4.5" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "supabase":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path d="M13.5 3L5.5 13.5h6.2L10.5 21l8-10.5h-6.2L13.5 3z" fill="currentColor" />
        </svg>
      );
    case "pgvector":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <polygon points="12,3 20,7.5 20,16.5 12,21 4,16.5 4,7.5" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <circle cx="12" cy="12" r="2.6" fill="currentColor" />
          <path d="M12 3v6.4M20 7.5l-5.6 3.2M4 16.5l5.6-3.2" stroke="currentColor" strokeWidth="1.8" />
        </svg>
      );
    case "langflow":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect x="3.5" y="4.5" width="6" height="5" rx="1.2" fill="currentColor" />
          <rect x="14.5" y="4.5" width="6" height="5" rx="1.2" fill="currentColor" />
          <rect x="9" y="14.5" width="6" height="5" rx="1.2" fill="currentColor" />
          <path d="M6.5 9.5v2.5h11V9.5M12 12v2.5" stroke="currentColor" strokeWidth="2.2" fill="none" />
        </svg>
      );
    case "gemini":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path d="M12 2.5C12.8 8.2 15.8 11.2 21.5 12C15.8 12.8 12.8 15.8 12 21.5C11.2 15.8 8.2 12.8 2.5 12C8.2 11.2 11.2 8.2 12 2.5Z" fill="currentColor" />
        </svg>
      );
    case "postgres":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <ellipse cx="12" cy="7" rx="7.5" ry="3.2" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M4.5 7v10c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2V7" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M4.5 12c0 1.8 3.4 3.2 7.5 3.2s7.5-1.4 7.5-3.2" fill="none" stroke="currentColor" strokeWidth="1.9" />
        </svg>
      );
    case "tailwind":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M12 6c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C15.6 7.1 14.5 6 12 6zM7 12c-2.7 0-4.3 1.3-5 4 1-1.3 2.2-1.8 3.5-1.5.8.2 1.3.8 1.9 1.4 1 1 2.1 2.1 4.6 2.1 2.7 0 4.3-1.3 5-4-1 1.3-2.2 1.8-3.5 1.5-.8-.2-1.3-.8-1.9-1.4C10.6 13.1 9.5 12 7 12z"
            fill="currentColor"
          />
        </svg>
      );
    case "typescript":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="3" fill="none" stroke="currentColor" strokeWidth="2.2" />
          <path d="M7.5 11.5h4.5M9.75 11.5V17M14.5 16.5c.6.4 1.3.6 2 .5.9 0 1.5-.4 1.5-1.1 0-.7-.5-1-1.6-1.4-1-.4-1.7-.9-1.7-1.9 0-1 .8-1.7 2-1.7.7 0 1.3.2 1.8.4" stroke="currentColor" strokeWidth="2" strokeLinecap="round" fill="none" />
        </svg>
      );
    case "whatsapp":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M12 3.5a8.5 8.5 0 0 0-7.4 12.7L3.5 20.5l4.4-1.1A8.5 8.5 0 1 0 12 3.5z"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
          <path d="M9.5 9.2c.3-.5.7-.5 1-.2l.8 1.2c.2.3.1.6-.1.9l-.5.6c.5 1 1.3 1.7 2.2 2.2l.6-.5c.3-.2.6-.3.9-.1l1.2.8c.3.3.3.7-.2 1-.7.6-1.8.8-2.8.3-1.9-.9-3.6-2.6-4.5-4.5-.5-1-.3-2.1.4-2.7z" fill="currentColor" />
        </svg>
      );
    case "vercel":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <polygon points="12,4 21,19.5 3,19.5" fill="currentColor" />
        </svg>
      );
    case "github":
      return (
        <svg viewBox="0 0 24 24" className="h-6 w-6 shrink-0" aria-hidden="true">
          <path
            d="M12 3a9 9 0 0 0-2.85 17.54c.45.08.62-.2.62-.44v-1.7c-2.5.54-3.03-1.06-3.03-1.06-.4-1.04-.99-1.32-.99-1.32-.82-.56.06-.55.06-.55.9.06 1.38.93 1.38.93.8 1.38 2.1.98 2.62.75.08-.58.31-.98.57-1.2-2-.23-4.1-1-4.1-4.44 0-.98.35-1.78.93-2.41-.09-.23-.4-1.15.09-2.39 0 0 .76-.24 2.48.92a8.6 8.6 0 0 1 4.52 0c1.72-1.16 2.48-.92 2.48-.92.49 1.24.18 2.16.09 2.39.58.63.93 1.43.93 2.41 0 3.45-2.1 4.21-4.11 4.43.32.28.61.82.61 1.66v2.46c0 .24.16.53.62.44A9 9 0 0 0 12 3z"
            fill="currentColor"
          />
        </svg>
      );
  }
}

export function HeroSection({
  skillsActive,
  onToggleSkills,
}: {
  skillsActive: boolean;
  onToggleSkills: () => void;
}) {
  const { isPreloaderDone } = useSmoothScroll();
  const [marqueePaused, setMarqueePaused] = useState(false);

  return (
    <section
      id="hero"
      className={`relative min-h-screen overflow-hidden transition-colors duration-500 ${
        skillsActive ? "bg-[#111111]" : "bg-[#F6EBD8]"
      }`}
    >
      {/* Layer B: Dark Skills Marquee Mode */}
      <AnimatePresence>
        {skillsActive && (
          <motion.div
            key="skills-marquee-layer"
            initial={{ opacity: 0, scale: 1.04 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.98 }}
            transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            className={`absolute inset-0 z-10 flex flex-col justify-center gap-4 sm:gap-6 ${
              marqueePaused ? "marquee-paused" : ""
            }`}
            aria-label="Technical skills showcase"
          >
            <div className="pointer-events-none flex -rotate-10 scale-125 flex-col gap-3.5 sm:gap-5">
              {SKILL_MARQUEE_ROWS.map((row, rowIdx) => (
                <div key={rowIdx} className="overflow-hidden py-1">
                  <div
                    style={
                      {
                        "--marquee-duration": row.duration,
                      } as React.CSSProperties
                    }
                    className={`flex w-max gap-4 ${
                      row.direction === "left"
                        ? "animate-marquee-left"
                        : "animate-marquee-right"
                    }`}
                  >
                    {[...row.items, ...row.items].map((skill, idx) => (
                      <div
                        key={`${rowIdx}-${skill.label}-${idx}`}
                        style={{
                          backgroundColor: skill.accent,
                          color: skill.textColor ?? "#111111",
                        }}
                        className="flex shrink-0 items-center gap-3 rounded-2xl border-[3px] border-[#111111] px-5 py-3 shadow-[5px_5px_0px_#000000] sm:px-7 sm:py-4"
                      >
                        <SkillBadgeIcon iconKey={skill.iconKey} />
                        <span className="font-display text-2xl tracking-wide sm:text-4xl">
                          {skill.label}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              ))}
            </div>

            {/* Subtle dark radial vignette for toggle contrast */}
            <div
              className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(17,17,17,0.72)_0%,rgba(17,17,17,0.22)_58%,transparent_100%)]"
              aria-hidden="true"
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Container */}
      <div className="relative z-20 mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center px-4 pt-24 pb-16 sm:px-8">
        {/* Layer A: Default Editorial Headline */}
        <AnimatePresence mode="wait">
          {!skillsActive ? (
            <motion.div
              key="hero-default-layer"
              initial={{ opacity: 0, y: 24 }}
              animate={
                isPreloaderDone
                  ? { opacity: 1, y: 0 }
                  : { opacity: 0, y: 24 }
              }
              exit={{ opacity: 0, y: -16, scale: 0.96 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
              className="relative flex w-full flex-col items-center text-center"
            >
              {/* Decorative Neo-Brutalist corner stamps (desktop) */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-6 left-2 hidden -rotate-6 rounded-xl border-2 border-[#111111] bg-[#FFD400] px-3 py-1.5 text-xs font-extrabold tracking-wider text-[#111111] shadow-[4px_4px_0px_#111111] lg:block"
              >
                B.TECH CSE (DS) • HIT
              </div>
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -top-4 right-4 hidden rotate-6 items-center gap-1.5 rounded-xl border-2 border-[#111111] bg-[#25A9F4] px-3 py-1.5 text-xs font-extrabold tracking-wider text-[#111111] shadow-[4px_4px_0px_#111111] lg:flex"
              >
                <Sparkles className="h-3.5 w-3.5" />
                MULTI-AGENT AI
              </div>

              <div className="brutal-pill mb-6 inline-flex items-center gap-2.5 bg-white px-4 py-2 text-xs font-bold tracking-wide text-[#2E1C17] sm:text-sm">
                <span
                  className="inline-block h-2.5 w-2.5 rounded-full bg-[#22C55E] ring-2 ring-[#111111]"
                  aria-hidden="true"
                />
                <span>Piyush Kumar • Full-Stack &amp; AI Engineer</span>
              </div>

              <h1 className="font-display max-w-5xl text-[clamp(3.15rem,10.5vw,8.4rem)] leading-[0.88] text-[#2E1C17] drop-shadow-[3px_3px_0px_rgba(17,17,17,0.08)]">
                TURNING IDEAS INTO{" "}
                <span className="relative inline-block text-[#156BF5]">
                  AI-DRIVEN
                </span>{" "}
                EXPERIENCES.
              </h1>
            </motion.div>
          ) : (
            <motion.div
              key="hero-skills-header"
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -12 }}
              transition={{ duration: 0.35 }}
              className="mb-4 flex flex-col items-center text-center"
            >
              <div className="brutal-pill inline-flex items-center gap-2 bg-[#FFD400] px-4 py-1.5 text-xs font-extrabold tracking-widest text-[#111111] sm:text-sm">
                <span className="inline-block h-2.5 w-2.5 rounded-full bg-[#22C55E] ring-2 ring-[#111111]" />
                STACK OVERDRIVE • 13 CORE TECHNOLOGIES
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Centerpiece Tactile 3D Pill Switch (Always z-20) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={
            isPreloaderDone
              ? { opacity: 1, scale: 1 }
              : { opacity: 0, scale: 0.9 }
          }
          transition={{ duration: 0.5, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative z-20 mt-8 flex flex-col items-center gap-4 sm:mt-10"
        >
          <button
            type="button"
            role="switch"
            aria-checked={skillsActive}
            aria-label={
              skillsActive
                ? "Skills mode active. Click to switch back to hero intro."
                : "Default mode active. Click to flip into skills marquee mode."
            }
            onClick={onToggleSkills}
            className={`group relative flex h-22 w-46 -rotate-6 cursor-pointer items-center rounded-full border-4 border-[#111111] p-2 transition-all duration-300 focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#FFD400] sm:h-26 sm:w-56 sm:p-2.5 ${
              skillsActive
                ? "justify-end bg-[#22C55E] shadow-[0_10px_0_#111111,0_0_35px_#22C55E,inset_0_5px_10px_rgba(0,0,0,0.22)]"
                : "justify-start bg-[#156BF5] shadow-[0_10px_0_#111111,0_0_28px_rgba(21,107,245,0.45),inset_0_5px_10px_rgba(0,0,0,0.25)] hover:shadow-[0_12px_0_#111111,0_0_38px_rgba(21,107,245,0.65),inset_0_5px_10px_rgba(0,0,0,0.25)]"
            }`}
          >
            {/* Internal Track Labels */}
            <span
              aria-hidden="true"
              className={`absolute left-5 font-display text-sm tracking-wider transition-opacity sm:left-6 sm:text-base ${
                skillsActive ? "text-[#111111] opacity-100" : "text-white opacity-0"
              }`}
            >
              STACK
            </span>
            <span
              aria-hidden="true"
              className={`absolute right-5 font-display text-sm tracking-wider transition-opacity sm:right-6 sm:text-base ${
                skillsActive ? "text-[#111111] opacity-0" : "text-white opacity-95"
              }`}
            >
              SKILLS
            </span>

            {/* Tactile 3D Thumb Knob */}
            <motion.span
              layout
              transition={{ type: "spring", stiffness: 520, damping: 32 }}
              className={`relative z-10 flex h-16 w-16 items-center justify-center rounded-full border-[3px] border-[#111111] shadow-[0_5px_0_#111111,inset_0_3px_0_rgba(255,255,255,0.8)] transition-colors sm:h-19 sm:w-19 ${
                skillsActive ? "bg-[#FFD400]" : "bg-[#F6EBD8]"
              }`}
            >
              {/* Gloss Highlight & Grip Dots */}
              <span className="flex flex-col gap-1" aria-hidden="true">
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                </span>
                <span className="flex gap-1">
                  <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                  <span className="h-1.5 w-1.5 rounded-full bg-[#111111]" />
                </span>
              </span>
            </motion.span>
          </button>

          {/* Hint Label with Playful Curved Arrow */}
          <div className="flex items-center gap-2 pt-1">
            <svg
              viewBox="0 0 28 24"
              className={`h-5 w-6 -rotate-12 ${
                skillsActive ? "text-[#FFD400]" : "text-[#E64937]"
              }`}
              aria-hidden="true"
            >
              <path
                d="M4 20C5 11 11 6 22 6M22 6l-5-4M22 6l-4 5"
                fill="none"
                stroke="currentColor"
                strokeWidth="2.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span
              className={`rounded-full border-2 border-[#111111] px-3 py-1 text-[11px] font-extrabold tracking-widest uppercase shadow-[2px_2px_0px_#111111] sm:text-xs ${
                skillsActive
                  ? "bg-[#FFD400] text-[#111111]"
                  : "bg-white text-[#111111]"
              }`}
            >
              {skillsActive ? "SKILLS MODE ON • FLIP BACK" : "CLICK TO FLIP MODE"}
            </span>
          </div>
        </motion.div>

        {/* Bottom Controls: Pause/Play Marquee (WCAG 2.2.2) or Scroll Prompt */}
        {skillsActive ? (
          <div className="absolute right-4 bottom-6 z-30 sm:right-8">
            <button
              type="button"
              onClick={() => setMarqueePaused((p) => !p)}
              className="brutal-pill inline-flex cursor-pointer items-center gap-2 bg-[#F6EBD8] px-4 py-2 text-xs font-extrabold tracking-wider text-[#111111] transition-transform hover:-translate-y-0.5"
            >
              {marqueePaused ? (
                <>
                  <Play className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  PLAY TICKER
                </>
              ) : (
                <>
                  <Pause className="h-3.5 w-3.5 fill-current" aria-hidden="true" />
                  PAUSE TICKER
                </>
              )}
            </button>
          </div>
        ) : (
          <motion.div
            initial={{ opacity: 0 }}
            animate={isPreloaderDone ? { opacity: 1 } : { opacity: 0 }}
            transition={{ delay: 0.45, duration: 0.5 }}
            className="pointer-events-none absolute bottom-6 left-1/2 -translate-x-1/2 text-xs font-extrabold tracking-[0.2em] text-[#2E1C17]/75 uppercase"
          >
            SCROLL TO EXPLORE ↓
          </motion.div>
        )}
      </div>
    </section>
  );
}
