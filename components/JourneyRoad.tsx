"use client";

import React, { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { motion } from "framer-motion";
import { Compass } from "lucide-react";
import { JOURNEY_MILESTONES } from "@/data/portfolio";

function FluffyCloudsSVG() {
  return (
    <svg
      viewBox="0 0 1440 720"
      className="pointer-events-none absolute inset-0 h-full w-full"
      preserveAspectRatio="xMidYMid slice"
      aria-hidden="true"
    >
      {/* Top Left Cloud */}
      <g transform="translate(80, 56)">
        <path
          d="M40,70 C20,70 6,56 6,38 C6,22 18,9 34,9 C39,2 49,-2 60,-2 C78,-2 92,10 95,26 C109,27 120,38 120,52 C120,65 109,70 94,70 Z"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="3.5"
        />
      </g>

      {/* Top Right Cloud */}
      <g transform="translate(1060, 48) scale(1.25)">
        <path
          d="M42,74 C20,74 4,60 4,40 C4,24 17,11 33,10 C40,-2 56,-8 72,-4 C88,0 99,14 102,28 C119,29 132,42 132,57 C132,69 121,74 104,74 Z"
          fill="#FFFFFF"
          stroke="#111111"
          strokeWidth="3"
        />
      </g>

      {/* Mid Horizon Soft Clouds */}
      <g transform="translate(460, 42) scale(0.9)">
        <path
          d="M36,64 C16,64 2,50 2,33 C2,17 15,6 31,6 C38,-4 54,-6 68,2 C80,9 84,21 86,30 C100,32 110,43 110,55 C110,61 102,64 89,64 Z"
          fill="#EBF8FF"
          stroke="#111111"
          strokeWidth="3"
        />
      </g>

      {/* Sun Sticker Top Center-Left */}
      <g transform="translate(320, 90)">
        <circle
          cx="0"
          cy="0"
          r="28"
          fill="#FFD400"
          stroke="#111111"
          strokeWidth="3.5"
        />
        {[0, 45, 90, 135, 180, 225, 270, 315].map((ang) => (
          <line
            key={ang}
            x1="0"
            y1="-36"
            x2="0"
            y2="-45"
            stroke="#111111"
            strokeWidth="3.2"
            strokeLinecap="round"
            transform={`rotate(${ang})`}
          />
        ))}
      </g>
    </svg>
  );
}

const ROAD_PATH =
  "M -20 560 C 160 560, 200 320, 360 320 C 520 320, 500 540, 660 540 C 820 540, 800 280, 960 280 C 1090 280, 1130 410, 1240 400";

const ROAD_BEND_PINS = [
  { x: 178, y: 440 },
  { x: 360, y: 320 },
  { x: 660, y: 540 },
  { x: 960, y: 280 },
];

const DESKTOP_CARD_POSITIONS = [
  "top-[14%] left-[3%]",
  "top-[56%] left-[24%]",
  "top-[14%] left-[49%]",
  "top-[52%] right-[3%]",
];

export function JourneyRoad() {
  const sectionRef = useRef<HTMLElement>(null);
  const desktopStageRef = useRef<HTMLDivElement>(null);
  const skyWindowRef = useRef<HTMLDivElement>(null);
  const roadMaskPathRef = useRef<SVGPathElement>(null);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const stage = desktopStageRef.current;
    const skyWindow = skyWindowRef.current;
    const maskPath = roadMaskPathRef.current;
    if (!section || !stage || !skyWindow || !maskPath) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const totalLength = maskPath.getTotalLength();
          const titleEl = stage.querySelector<HTMLElement>(".journey-title");
          const cards = gsap.utils.toArray<HTMLElement>(".journey-milestone-card");
          const pins = gsap.utils.toArray<HTMLElement>(".journey-road-pin");

          gsap.set(maskPath, {
            strokeDasharray: totalLength,
            strokeDashoffset: totalLength,
          });
          gsap.set(skyWindow, {
            clipPath: "inset(25% 22% 25% 22% round 28px)",
          });
          gsap.set(cards, { scale: 0.78, y: 24, opacity: 0 });
          gsap.set(pins, { scale: 0, opacity: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: stage,
              start: "top top",
              end: "+=2600",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // Phase 1 (0% -> 30%): Expand Sky Blue clipped window to fill viewport
          tl.to(
            skyWindow,
            {
              clipPath: "inset(0% 0% 0% 0% round 0px)",
              duration: 3.0,
              ease: "power2.inOut",
            },
            0
          );

          if (titleEl) {
            tl.to(
              titleEl,
              {
                y: -36,
                scale: 0.85,
                opacity: 0,
                duration: 2.0,
                ease: "power2.in",
              },
              0.8
            );
          }

          // Phase 2 (30% -> 100%): Draw S-curve cartoon road & pop 4 milestone cards
          tl.to(
            maskPath,
            {
              strokeDashoffset: 0,
              duration: 6.6,
              ease: "none",
            },
            3.0
          );

          const triggers = [3.6, 5.2, 6.8, 8.3];
          triggers.forEach((timeOffset, idx) => {
            if (pins[idx]) {
              tl.to(
                pins[idx],
                {
                  scale: 1,
                  opacity: 1,
                  duration: 0.65,
                  ease: "back.out(2)",
                },
                timeOffset
              );
            }
            if (cards[idx]) {
              tl.to(
                cards[idx],
                {
                  scale: 1,
                  y: 0,
                  opacity: 1,
                  duration: 0.95,
                  ease: "back.out(1.6)",
                },
                timeOffset + 0.15
              );
            }
          });
        }
      );

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  return (
    <section
      id="journey"
      ref={sectionRef}
      className="relative bg-[#F6EBD8] text-[#2E1C17]"
    >
      {/* Desktop Pinned Scene (>= 1024px) */}
      <div
        ref={desktopStageRef}
        className="relative hidden h-screen w-full overflow-hidden bg-[#F6EBD8] lg:block"
      >
        {/* Giant Stacked Title Over Warm Cream (visible behind/above expanding window) */}
        <div className="journey-title pointer-events-none relative z-20 flex h-full flex-col items-center justify-between py-10 text-center">
          <span className="brutal-pill bg-[#FFD400] px-4 py-1.5 text-xs font-extrabold tracking-widest text-[#111111]">
            THE ROAD SO FAR
          </span>
          <h2 className="font-display text-[clamp(4rem,8vw,6.8rem)] leading-[0.86] text-[#2E1C17]">
            CAREER
            <br />
            CHRONICLES
          </h2>
          <span className="text-xs font-extrabold tracking-[0.22em] text-[#2E1C17]/75 uppercase">
            SCROLL TO DRIVE THE TIMELINE ↓
          </span>
        </div>

        {/* Expanding Sky Blue Window */}
        <div
          ref={skyWindowRef}
          className="absolute inset-0 z-10 bg-[#25A9F4]"
        >
          <FluffyCloudsSVG />

          {/* Corner Section Label once sky expands */}
          <div className="absolute top-6 left-8 z-20 flex items-center gap-2">
            <span className="brutal-pill inline-flex items-center gap-1.5 bg-[#FFD400] px-4 py-1.5 text-xs font-extrabold tracking-widest text-[#111111]">
              <Compass className="h-3.5 w-3.5" aria-hidden="true" />
              CAREER CHRONICLES
            </span>
          </div>

          {/* Winding S-Curve Cartoon Road */}
          <svg
            viewBox="0 0 1200 720"
            className="pointer-events-none absolute inset-0 z-10 h-full w-full"
            preserveAspectRatio="none"
            aria-hidden="true"
          >
            <defs>
              <mask id="road-reveal-mask">
                <rect width="1200" height="720" fill="black" />
                <path
                  ref={roadMaskPathRef}
                  d={ROAD_PATH}
                  fill="none"
                  stroke="white"
                  strokeWidth="84"
                  strokeLinecap="round"
                />
              </mask>
            </defs>

            <g mask="url(#road-reveal-mask)">
              {/* Outer Ink Border Curb */}
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="#111111"
                strokeWidth="62"
                strokeLinecap="round"
              />
              {/* Dark Asphalt */}
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="#2E1C17"
                strokeWidth="48"
                strokeLinecap="round"
              />
              {/* Dashed Yellow Center Line */}
              <path
                d={ROAD_PATH}
                fill="none"
                stroke="#FFD400"
                strokeWidth="5"
                strokeDasharray="24 18"
                strokeLinecap="round"
              />
            </g>

            {/* Road Bend Pins */}
            {ROAD_BEND_PINS.map((pin, idx) => (
              <g
                key={idx}
                className="journey-road-pin"
                transform={`translate(${pin.x}, ${pin.y})`}
                style={{ transformOrigin: "center" }}
              >
                <circle
                  r="14"
                  fill={JOURNEY_MILESTONES[idx].accent}
                  stroke="#111111"
                  strokeWidth="4"
                />
                <circle r="4.5" fill="#111111" />
              </g>
            ))}
          </svg>

          {/* 4 Milestone Cards Along the Curve */}
          <div className="relative z-20 h-full w-full">
            {JOURNEY_MILESTONES.map((item, idx) => (
              <article
                key={item.id}
                className={`journey-milestone-card brutal-card absolute w-[260px] p-4 xl:w-[290px] xl:p-5 ${DESKTOP_CARD_POSITIONS[idx]}`}
              >
                <div className="flex items-center justify-between gap-2">
                  <span
                    style={{ backgroundColor: item.accent }}
                    className={`brutal-pill px-3 py-0.5 text-[11px] font-extrabold tracking-wider ${
                      item.accent === "#E64937" ? "text-white" : "text-[#111111]"
                    }`}
                  >
                    {item.period}
                  </span>
                  <span className="text-[10px] font-extrabold tracking-widest text-[#2E1C17]/60">
                    {item.badge}
                  </span>
                </div>
                <h3 className="font-display mt-2.5 text-2xl text-[#111111] xl:text-[26px]">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-xs leading-relaxed font-medium text-[#2E1C17]/85 xl:text-sm">
                  {item.subtitle}
                </p>
              </article>
            ))}
          </div>
        </div>
      </div>

      {/* Mobile & Tablet Fallback (< 1024px) */}
      <div className="relative overflow-hidden bg-[#25A9F4] px-4 py-20 lg:hidden">
        <FluffyCloudsSVG />

        <div className="relative z-10 mx-auto max-w-xl">
          <div className="mb-12 text-center">
            <span className="brutal-pill inline-block bg-[#FFD400] px-4 py-1.5 text-xs font-extrabold tracking-widest text-[#111111]">
              THE ROAD SO FAR
            </span>
            <h2 className="font-display mt-4 text-5xl leading-[0.88] text-white drop-shadow-[4px_4px_0px_#111111] sm:text-6xl">
              CAREER CHRONICLES
            </h2>
          </div>

          <div className="relative pl-10">
            {/* Vertical Cartoon Road Spine */}
            <div
              aria-hidden="true"
              className="absolute top-2 bottom-2 left-3 w-5 rounded-full border-2 border-[#111111] bg-[#2E1C17]"
            >
              <div className="mx-auto h-full w-1 border-l-2 border-dashed border-[#FFD400]" />
            </div>

            <div className="space-y-6">
              {JOURNEY_MILESTONES.map((item) => (
                <motion.article
                  key={item.id}
                  initial={{ opacity: 0, x: 24 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, margin: "-40px" }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="brutal-card relative p-5"
                >
                  {/* Road Pin Dot */}
                  <span
                    aria-hidden="true"
                    style={{ backgroundColor: item.accent }}
                    className="absolute top-6 -left-[35px] h-5 w-5 rounded-full border-2 border-[#111111] shadow-[2px_2px_0px_#111111]"
                  />

                  <div className="flex items-center justify-between gap-2">
                    <span
                      style={{ backgroundColor: item.accent }}
                      className={`brutal-pill px-3 py-0.5 text-xs font-extrabold ${
                        item.accent === "#E64937" ? "text-white" : "text-[#111111]"
                      }`}
                    >
                      {item.period}
                    </span>
                    <span className="text-[11px] font-extrabold tracking-widest text-[#2E1C17]/60">
                      {item.badge}
                    </span>
                  </div>
                  <h3 className="font-display mt-3 text-2xl text-[#111111]">
                    {item.title}
                  </h3>
                  <p className="mt-1.5 text-sm leading-relaxed font-medium text-[#2E1C17]/85">
                    {item.subtitle}
                  </p>
                </motion.article>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
