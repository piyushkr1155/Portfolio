"use client";

import React, { useEffect, useRef } from "react";
import Link from "next/link";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { useSmoothScroll } from "./SmoothScrollProvider";

export function AboutDaisy({ heroDark }: { heroDark: boolean }) {
  const sectionRef = useRef<HTMLElement>(null);
  const pinRef = useRef<HTMLDivElement>(null);
  const { scrollTo } = useSmoothScroll();

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    const pinEl = pinRef.current;
    if (!section || !pinEl) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();

      mm.add(
        "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
        () => {
          const badges = gsap.utils.toArray<HTMLElement>(".daisy-badge");
          const bioCard = pinEl.querySelector<HTMLElement>(".daisy-bio");
          const headerTag = pinEl.querySelector<HTMLElement>(".daisy-header");
          const flowerCore = pinEl.querySelector<HTMLElement>("#flower-core");
          const coreFace = pinEl.querySelector<HTMLElement>("#flower-core-face");
          const creamFade = pinEl.querySelector<HTMLElement>("#about-cream-fade");

          gsap.set(badges, { scale: 0, opacity: 0 });
          if (bioCard) gsap.set(bioCard, { y: 36, opacity: 0 });
          if (flowerCore) gsap.set(flowerCore, { scale: 1 });
          if (creamFade) gsap.set(creamFade, { opacity: 0 });

          const tl = gsap.timeline({
            scrollTrigger: {
              trigger: pinEl,
              start: "top top",
              end: "+=2200",
              pin: true,
              scrub: 1,
              anticipatePin: 1,
              invalidateOnRefresh: true,
            },
          });

          // 0% -> 55%: Pop 5 neo-brutalist badges & bio card around the daisy
          badges.forEach((badge, i) => {
            tl.to(
              badge,
              {
                scale: 1,
                opacity: 1,
                duration: 1.0,
                ease: "back.out(1.7)",
              },
              0.3 + i * 0.85
            );
          });

          if (bioCard) {
            tl.to(
              bioCard,
              {
                y: 0,
                opacity: 1,
                duration: 1.3,
                ease: "power2.out",
              },
              1.6
            );
          }

          // Hold readability momentarily around 50-58%
          tl.to({}, { duration: 0.7 }, 4.8);

          // 55% -> 65%: Clear surrounding badges & core face before yellow flood
          if (headerTag) {
            tl.to(headerTag, { opacity: 0, y: -16, duration: 0.7 }, 5.5);
          }
          tl.to(
            badges,
            { scale: 0.85, opacity: 0, duration: 0.75, stagger: 0.04 },
            5.5
          );
          if (bioCard) {
            tl.to(bioCard, { opacity: 0, y: 20, duration: 0.75 }, 5.5);
          }
          if (coreFace) {
            tl.to(coreFace, { opacity: 0, duration: 0.6 }, 5.7);
          }

          // 60% -> 94%: Scale #flower-core up to 45x so Sunshine Yellow floods screen
          if (flowerCore) {
            tl.to(
              flowerCore,
              {
                scale: 45,
                duration: 3.3,
                ease: "power2.in",
              },
              6.0
            );
          }

          // 90% -> 100%: Smoothly fade into Warm Cream (#F6EBD8) Projects canvas
          if (creamFade) {
            tl.to(
              creamFade,
              {
                opacity: 1,
                duration: 1.0,
                ease: "power1.inOut",
              },
              9.0
            );
          }
        }
      );

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  // 12 evenly spaced daisy petals
  const petalAngles = Array.from({ length: 12 }, (_, i) => i * 30);

  return (
    <section
      id="about"
      ref={sectionRef}
      className="relative bg-[#156BF5] text-[#111111]"
    >
      {/* Multi-layered Wavy SVG Divider transitioning from Hero into Cobalt Blue */}
      <div
        className={`relative -mt-px w-full overflow-hidden leading-none transition-colors duration-500 ${
          heroDark ? "bg-[#111111]" : "bg-[#F6EBD8]"
        }`}
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 150"
          className="block h-18 w-full sm:h-28 md:h-34"
          preserveAspectRatio="none"
        >
          {/* Accent Sunshine Yellow wave */}
          <path
            d="M0,42 C220,108 420,4 720,62 C1020,120 1240,18 1440,56 L1440,150 L0,150 Z"
            fill="#FFD400"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Mid Sky Blue wave */}
          <path
            d="M0,74 C260,18 520,124 810,68 C1080,18 1280,106 1440,66 L1440,150 L0,150 Z"
            fill="#25A9F4"
            stroke="#111111"
            strokeWidth="4"
          />
          {/* Foreground Cobalt Blue wave */}
          <path
            d="M0,102 C300,148 560,42 890,94 C1150,136 1310,64 1440,94 L1440,150 L0,150 Z"
            fill="#156BF5"
            stroke="#111111"
            strokeWidth="4"
          />
        </svg>
      </div>

      {/* Pinned Desktop Stage / Responsive Mobile Stage */}
      <div
        ref={pinRef}
        className="relative flex min-h-screen w-full flex-col items-center justify-center overflow-hidden bg-[#156BF5] px-4 py-16 lg:h-screen lg:py-8"
      >
        {/* Subtle decorative background rings */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute top-1/2 left-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full border-2 border-dashed border-white/25 lg:h-[660px] lg:w-[660px]"
        />

        {/* Header Stamp */}
        <div className="daisy-header relative z-20 mb-8 text-center lg:mb-6">
          <span className="brutal-pill inline-block bg-[#FFD400] px-4 py-1 text-xs font-extrabold tracking-widest text-[#111111]">
            ABOUT PIYUSH
          </span>
          <h2 className="font-display mt-3 text-4xl text-white drop-shadow-[4px_4px_0px_#111111] sm:text-5xl lg:text-6xl">
            ENGINEER BY CRAFT,{" "}
            <span className="text-[#FFD400]">BUILDER AT HEART</span>
          </h2>
        </div>

        {/* Centerpiece Daisy + Floating Badges */}
        <div className="relative flex w-full max-w-5xl flex-col items-center justify-center">
          <div className="relative flex items-center justify-center lg:h-[360px] lg:w-full">
            {/* Custom Inline SVG Daisy */}
            <div className="relative flex h-56 w-56 items-center justify-center sm:h-64 sm:w-64 lg:h-76 lg:w-76">
              <svg
                viewBox="0 0 320 320"
                className="h-full w-full overflow-visible drop-shadow-[6px_6px_0px_#111111]"
                aria-label="Playful illustrated daisy"
                role="img"
              >
                {/* Petals */}
                <g>
                  {petalAngles.map((deg) => (
                    <g key={deg} transform={`rotate(${deg} 160 160)`}>
                      <ellipse
                        cx="160"
                        cy="66"
                        rx="27"
                        ry="62"
                        fill="#FFFFFF"
                        stroke="#111111"
                        strokeWidth="4.5"
                      />
                      <line
                        x1="160"
                        y1="38"
                        x2="160"
                        y2="92"
                        stroke="#156BF5"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        opacity="0.35"
                      />
                    </g>
                  ))}
                </g>
              </svg>

              {/* Separate #flower-core Sunshine Yellow Circle for GSAP scale:45 zoom */}
              <div
                id="flower-core"
                className="absolute inset-0 z-30 m-auto flex h-24 w-24 items-center justify-center rounded-full border-4 border-[#111111] bg-[#FFD400] shadow-[3px_3px_0px_#111111] sm:h-28 sm:w-28"
              >
                <div
                  id="flower-core-face"
                  className="flex flex-col items-center justify-center"
                  aria-hidden="true"
                >
                  <div className="flex gap-4">
                    <span className="h-2.5 w-2.5 rounded-full bg-[#111111]" />
                    <span className="h-2.5 w-2.5 rounded-full bg-[#111111]" />
                  </div>
                  <svg viewBox="0 0 36 18" className="mt-1.5 h-3.5 w-7">
                    <path
                      d="M5 4 Q18 17 31 4"
                      fill="none"
                      stroke="#111111"
                      strokeWidth="3.2"
                      strokeLinecap="round"
                    />
                  </svg>
                </div>
              </div>
            </div>

            {/* 5 Floating Neo-Brutalist Badges (positioned around daisy on desktop, grid below on mobile) */}
            {/* Badge 1 */}
            <div className="daisy-badge hidden lg:block lg:absolute lg:top-2 lg:left-8">
              <div className="brutal-pill -rotate-3 bg-white px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#111111]">
                B.TECH CSE (DATA SCIENCE) • HIT
              </div>
            </div>

            {/* Badge 2 */}
            <div className="daisy-badge hidden lg:block lg:absolute lg:top-6 lg:right-10">
              <div className="brutal-pill rotate-3 bg-[#FFD400] px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#111111]">
                FULL-STACK + AI AGENTS
              </div>
            </div>

            {/* Badge 3 */}
            <div className="daisy-badge hidden lg:block lg:absolute lg:bottom-10 lg:left-14">
              <div className="brutal-pill rotate-2 bg-[#22C55E] px-4 py-2.5 text-xs font-extrabold tracking-wide text-[#111111]">
                10+ SHIPPED BUILDS
              </div>
            </div>

            {/* Badge 4: Clickable RESUME ↗ */}
            <div className="daisy-badge hidden lg:block lg:absolute lg:top-1/2 lg:right-4 lg:-translate-y-1/2">
              <Link
                href="/resume"
                className="brutal-pill inline-flex -rotate-2 items-center gap-1.5 bg-[#E64937] px-5 py-2.5 text-sm font-extrabold tracking-wide text-white transition-transform hover:-translate-y-1 hover:shadow-[5px_5px_0px_#111111]"
              >
                RESUME
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            {/* Badge 5: Clickable CONTACT ME ↓ */}
            <div className="daisy-badge hidden lg:block lg:absolute lg:bottom-4 lg:right-20">
              <button
                type="button"
                onClick={() => scrollTo("#contact")}
                className="brutal-pill inline-flex rotate-2 cursor-pointer items-center gap-1.5 bg-[#F6EBD8] px-5 py-2.5 text-sm font-extrabold tracking-wide text-[#111111] transition-transform hover:-translate-y-1 hover:shadow-[5px_5px_0px_#111111]"
              >
                CONTACT ME
                <ArrowDown className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* Mobile/Tablet Badge Grid (< 1024px) */}
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3 lg:hidden">
            <span className="brutal-pill bg-white px-3.5 py-2 text-xs font-extrabold text-[#111111]">
              B.TECH CSE (DATA SCIENCE) • HIT
            </span>
            <span className="brutal-pill bg-[#FFD400] px-3.5 py-2 text-xs font-extrabold text-[#111111]">
              FULL-STACK + AI AGENTS
            </span>
            <span className="brutal-pill bg-[#22C55E] px-3.5 py-2 text-xs font-extrabold text-[#111111]">
              10+ SHIPPED BUILDS
            </span>
            <Link
              href="/resume"
              className="brutal-pill inline-flex items-center gap-1 bg-[#E64937] px-4 py-2 text-xs font-extrabold text-white"
            >
              RESUME <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>
            <button
              type="button"
              onClick={() => scrollTo("#contact")}
              className="brutal-pill inline-flex cursor-pointer items-center gap-1 bg-[#F6EBD8] px-4 py-2 text-xs font-extrabold text-[#111111]"
            >
              CONTACT ME <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
            </button>
          </div>

          {/* Crisp 2-line Bio Card */}
          <div className="daisy-bio brutal-card relative z-20 mt-8 max-w-2xl bg-[#F6EBD8] px-6 py-5 text-center sm:px-8">
            <p className="text-base leading-relaxed font-semibold text-[#2E1C17] sm:text-lg">
              I build multi-agent AI systems, RAG pipelines, and full-stack web
              apps that turn messy real-world workflows into fast, clean
              products.
            </p>
          </div>
        </div>

        {/* Cream Fade Overlay at end of Iris Zoom (z-40 inside pin stage) */}
        <div
          id="about-cream-fade"
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-40 bg-[#F6EBD8] opacity-0"
        />
      </div>

      {/* Mobile Fallback Bottom Transition Wave into Cream Projects */}
      <div
        className="relative -mb-px w-full overflow-hidden bg-[#156BF5] leading-none lg:hidden"
        aria-hidden="true"
      >
        <svg viewBox="0 0 1440 100" className="block h-14 w-full" preserveAspectRatio="none">
          <path
            d="M0,30 C360,92 720,0 1080,62 C1260,92 1360,40 1440,34 L1440,100 L0,100 Z"
            fill="#FFD400"
            stroke="#111111"
            strokeWidth="4"
          />
          <path
            d="M0,56 C380,10 760,96 1120,42 C1280,20 1370,64 1440,68 L1440,100 L0,100 Z"
            fill="#F6EBD8"
            stroke="#111111"
            strokeWidth="4"
          />
        </svg>
      </div>
    </section>
  );
}
