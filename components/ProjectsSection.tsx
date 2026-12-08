"use client";

import React, { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, ExternalLink, Layers, X } from "lucide-react";
import { PROJECTS, type ProjectItem } from "@/data/portfolio";

function ProjectMockup({
  type,
  accent,
}: {
  type: ProjectItem["mockupType"];
  accent: string;
}) {
  const domainMap: Record<ProjectItem["mockupType"], string> = {
    mallmatrix: "app.mallmatrix.ai/orchestrator",
    whatsapp: "console.wa-rag.dev/tenants",
    sih: "sih-surveillance.vercel.app",
    finance: "finance-assistant.app/overview",
  };

  return (
    <div className="overflow-hidden rounded-xl border-2 border-[#111111] bg-[#161616] text-white shadow-[3px_3px_0px_#111111]">
      {/* Browser Frame Top Bar */}
      <div className="flex items-center justify-between border-b-2 border-[#111111] bg-[#F6EBD8] px-3 py-2">
        <div className="flex items-center gap-1.5" aria-hidden="true">
          <span className="h-2.5 w-2.5 rounded-full border border-[#111111] bg-[#E64937]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#111111] bg-[#FFD400]" />
          <span className="h-2.5 w-2.5 rounded-full border border-[#111111] bg-[#22C55E]" />
        </div>
        <div className="rounded-full border border-[#111111] bg-white px-3 py-0.5 text-[10px] font-bold tracking-wide text-[#2E1C17]">
          {domainMap[type]}
        </div>
        <div
          className="h-2.5 w-6 rounded-full border border-[#111111]"
          style={{ backgroundColor: accent }}
          aria-hidden="true"
        />
      </div>

      {/* Custom SVG / Tactile UI Preview Body */}
      <div className="relative aspect-[16/10] w-full overflow-hidden p-3 sm:p-4">
        {type === "mallmatrix" && (
          <svg
            viewBox="0 0 420 250"
            className="h-full w-full"
            aria-label="MallMatrix multi-agent inventory orchestrator interface preview"
          >
            <rect width="420" height="250" rx="10" fill="#18181B" />
            {/* Header cards */}
            <rect x="14" y="14" width="122" height="46" rx="8" fill="#27272A" stroke="#FFD400" strokeWidth="1.5" />
            <text x="24" y="33" fill="#A1A1AA" fontSize="9" fontWeight="700">ACTIVE SKUS</text>
            <text x="24" y="50" fill="#FFD400" fontSize="16" fontWeight="800">14,820</text>

            <rect x="148" y="14" width="124" height="46" rx="8" fill="#27272A" stroke="#22C55E" strokeWidth="1.5" />
            <text x="158" y="33" fill="#A1A1AA" fontSize="9" fontWeight="700">LANGFLOW AGENTS</text>
            <text x="158" y="50" fill="#22C55E" fontSize="16" fontWeight="800">3 ONLINE</text>

            <rect x="284" y="14" width="122" height="46" rx="8" fill="#27272A" stroke="#25A9F4" strokeWidth="1.5" />
            <text x="294" y="33" fill="#A1A1AA" fontSize="9" fontWeight="700">REORDER SYNC</text>
            <text x="294" y="50" fill="#25A9F4" fontSize="16" fontWeight="800">99.4%</text>

            {/* Langflow Agent Node Graph */}
            <rect x="14" y="74" width="242" height="162" rx="10" fill="#09090B" stroke="#3F3F46" />
            <text x="26" y="94" fill="#F6EBD8" fontSize="10" fontWeight="700">ORCHESTRATOR GRAPH</text>
            <path d="M98 135 C120 135, 118 122, 140 122" stroke="#FFD400" strokeWidth="2.5" fill="none" />
            <path d="M98 155 C120 155, 118 188, 140 188" stroke="#22C55E" strokeWidth="2.5" fill="none" />
            <path d="M210 122 C226 122, 224 155, 238 155" stroke="#25A9F4" strokeWidth="2.5" fill="none" />

            <rect x="24" y="116" width="76" height="48" rx="8" fill="#FFD400" stroke="#111111" strokeWidth="2" />
            <text x="33" y="137" fill="#111111" fontSize="9" fontWeight="800">PYTHON ETL</text>
            <text x="33" y="151" fill="#111111" fontSize="8">POS Stream</text>

            <rect x="140" y="102" width="76" height="42" rx="8" fill="#156BF5" stroke="#111111" strokeWidth="2" />
            <text x="149" y="121" fill="#FFFFFF" fontSize="9" fontWeight="800">DEMAND AI</text>
            <text x="149" y="134" fill="#E4E4E7" fontSize="8">Forecasting</text>

            <rect x="140" y="166" width="76" height="42" rx="8" fill="#22C55E" stroke="#111111" strokeWidth="2" />
            <text x="149" y="185" fill="#111111" fontSize="9" fontWeight="800">STOCK AGENT</text>
            <text x="149" y="198" fill="#111111" fontSize="8">Supabase DB</text>

            {/* Aisle Demand Bars */}
            <rect x="268" y="74" width="138" height="162" rx="10" fill="#27272A" stroke="#3F3F46" />
            <text x="280" y="94" fill="#F6EBD8" fontSize="10" fontWeight="700">AISLE STOCK</text>
            {[
              { y: 110, w: 94, c: "#22C55E", lbl: "DAIRY" },
              { y: 138, w: 48, c: "#E64937", lbl: "SNACKS" },
              { y: 166, w: 82, c: "#FFD400", lbl: "GRAINS" },
              { y: 194, w: 102, c: "#25A9F4", lbl: "BEV" },
            ].map((bar) => (
              <g key={bar.lbl}>
                <text x="280" y={bar.y + 11} fill="#D4D4D8" fontSize="8" fontWeight="700">{bar.lbl}</text>
                <rect x="280" y={bar.y + 15} width="112" height="8" rx="4" fill="#18181B" />
                <rect x="280" y={bar.y + 15} width={bar.w} height="8" rx="4" fill={bar.c} />
              </g>
            ))}
          </svg>
        )}

        {type === "whatsapp" && (
          <svg
            viewBox="0 0 420 250"
            className="h-full w-full"
            aria-label="WhatsApp AI Automation Engine RAG interface preview"
          >
            <rect width="420" height="250" rx="10" fill="#121417" />
            {/* Left Phone Chat Window */}
            <rect x="14" y="14" width="166" height="222" rx="14" fill="#0B141A" stroke="#22C55E" strokeWidth="2" />
            <rect x="14" y="14" width="166" height="34" rx="10" fill="#1F2C34" />
            <circle cx="34" cy="31" r="9" fill="#22C55E" />
            <text x="50" y="29" fill="#FFFFFF" fontSize="9" fontWeight="800">RAG BOT • TENANT #1</text>
            <text x="50" y="40" fill="#22C55E" fontSize="7.5">Gemini + pgvector</text>

            {/* Incoming Bubble */}
            <rect x="26" y="60" width="116" height="32" rx="8" fill="#202C33" />
            <text x="34" y="74" fill="#E9EDEF" fontSize="8">Need pricing &amp; SLA</text>
            <text x="34" y="85" fill="#E9EDEF" fontSize="8">for 5k monthly msgs?</text>

            {/* Outgoing AI Cited Bubble */}
            <rect x="42" y="102" width="128" height="68" rx="8" fill="#005C4B" />
            <text x="50" y="116" fill="#FFFFFF" fontSize="8" fontWeight="700">Grounded Reply (0.94)</text>
            <text x="50" y="129" fill="#D1FAE5" fontSize="7.5">Growth Tier includes</text>
            <text x="50" y="140" fill="#D1FAE5" fontSize="7.5">Meta Cloud API + 10k</text>
            <text x="50" y="151" fill="#D1FAE5" fontSize="7.5">vector chunks. [Doc #4]</text>
            <text x="50" y="163" fill="#FFD400" fontSize="7" fontWeight="700">Verified by FastAPI</text>

            {/* Reply Input */}
            <rect x="24" y="198" width="146" height="24" rx="12" fill="#202C33" />
            <text x="36" y="213" fill="#8696A0" fontSize="8">Webhook reply sent 210ms</text>

            {/* Right Broadcast + Vector Retrieval Panel */}
            <rect x="194" y="14" width="212" height="106" rx="10" fill="#1E293B" stroke="#334155" />
            <text x="208" y="34" fill="#F6EBD8" fontSize="10" fontWeight="800">PGVECTOR RETRIEVAL</text>
            <rect x="208" y="46" width="184" height="22" rx="6" fill="#0F172A" />
            <text x="216" y="60" fill="#22C55E" fontSize="8.5" fontWeight="700">chunk_882 • cosine 0.942</text>
            <rect x="208" y="76" width="184" height="22" rx="6" fill="#0F172A" />
            <text x="216" y="90" fill="#25A9F4" fontSize="8.5" fontWeight="700">chunk_104 • cosine 0.891</text>

            <rect x="194" y="132" width="212" height="104" rx="10" fill="#1E293B" stroke="#334155" />
            <text x="208" y="152" fill="#FFD400" fontSize="10" fontWeight="800">BROADCAST CAMPAIGN</text>
            <rect x="208" y="166" width="84" height="52" rx="8" fill="#22C55E" />
            <text x="218" y="187" fill="#111111" fontSize="8" fontWeight="800">DELIVERED</text>
            <text x="218" y="206" fill="#111111" fontSize="15" fontWeight="800">99.8%</text>

            <rect x="304" y="166" width="88" height="52" rx="8" fill="#FFD400" />
            <text x="314" y="187" fill="#111111" fontSize="8" fontWeight="800">TENANTS</text>
            <text x="314" y="206" fill="#111111" fontSize="15" fontWeight="800">12 LIVE</text>
          </svg>
        )}

        {type === "sih" && (
          <svg
            viewBox="0 0 420 250"
            className="h-full w-full"
            aria-label="SIH Surveillance smart monitoring dashboard preview"
          >
            <rect width="420" height="250" rx="10" fill="#111827" />
            {/* 4 Camera Feed Grid */}
            <rect x="14" y="14" width="188" height="102" rx="8" fill="#1F2937" stroke="#E64937" strokeWidth="2" />
            <text x="24" y="30" fill="#F87171" fontSize="8.5" fontWeight="800">● CAM 01 • ENTRY GATE</text>
            <rect x="64" y="42" width="46" height="58" rx="4" fill="none" stroke="#FFD400" strokeWidth="2" strokeDasharray="4 2" />
            <rect x="64" y="34" width="54" height="12" rx="3" fill="#FFD400" />
            <text x="68" y="43" fill="#111111" fontSize="7.5" fontWeight="800">ZONE ALERT</text>

            <rect x="214" y="14" width="192" height="102" rx="8" fill="#1F2937" stroke="#374151" />
            <text x="224" y="30" fill="#22C55E" fontSize="8.5" fontWeight="800">● CAM 02 • CORRIDOR B</text>
            <rect x="268" y="46" width="52" height="50" rx="4" fill="none" stroke="#22C55E" strokeWidth="2" />
            <text x="272" y="42" fill="#22C55E" fontSize="7.5" fontWeight="700">CLEAR 98%</text>

            {/* Bottom Analytics Wave & Event Log */}
            <rect x="14" y="128" width="236" height="108" rx="8" fill="#030712" stroke="#374151" />
            <text x="26" y="148" fill="#F6EBD8" fontSize="9.5" fontWeight="800">ANOMALY TELEMETRY</text>
            <polyline
              points="26,214 60,198 94,205 130,174 166,188 202,158 236,166"
              fill="none"
              stroke="#E64937"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="130" cy="174" r="4.5" fill="#FFD400" stroke="#111111" strokeWidth="1.5" />
            <circle cx="202" cy="158" r="4.5" fill="#E64937" stroke="#FFFFFF" strokeWidth="1.5" />

            <rect x="262" y="128" width="144" height="108" rx="8" fill="#1F2937" stroke="#374151" />
            <text x="274" y="148" fill="#FFD400" fontSize="9" fontWeight="800">DISPATCH QUEUE</text>
            <rect x="274" y="160" width="120" height="26" rx="6" fill="#E64937" />
            <text x="282" y="176" fill="#FFFFFF" fontSize="8" fontWeight="800">GATE 01 • TRIAGED</text>
            <rect x="274" y="196" width="120" height="26" rx="6" fill="#22C55E" />
            <text x="282" y="212" fill="#111111" fontSize="8" fontWeight="800">VERCEL EDGE: LIVE</text>
          </svg>
        )}

        {type === "finance" && (
          <svg
            viewBox="0 0 420 250"
            className="h-full w-full"
            aria-label="Finance Assistant expense analytics dashboard preview"
          >
            <rect width="420" height="250" rx="10" fill="#F6EBD8" />
            <rect x="14" y="14" width="184" height="92" rx="10" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <text x="26" y="36" fill="#2E1C17" fontSize="9" fontWeight="800">MONTHLY BALANCE</text>
            <text x="26" y="66" fill="#156BF5" fontSize="24" fontWeight="900">₹64,280</text>
            <rect x="26" y="78" width="96" height="18" rx="9" fill="#22C55E" stroke="#111111" strokeWidth="1.5" />
            <text x="36" y="90" fill="#111111" fontSize="8" fontWeight="800">+18% SAVED</text>

            {/* Donut Breakdown */}
            <rect x="210" y="14" width="196" height="92" rx="10" fill="#FFD400" stroke="#111111" strokeWidth="2.5" />
            <circle cx="256" cy="60" r="28" fill="none" stroke="#111111" strokeWidth="11" />
            <circle cx="256" cy="60" r="28" fill="none" stroke="#E64937" strokeWidth="11" strokeDasharray="60 180" />
            <circle cx="256" cy="60" r="28" fill="none" stroke="#156BF5" strokeWidth="11" strokeDasharray="48 180" strokeDashoffset="-60" />
            <circle cx="256" cy="60" r="28" fill="none" stroke="#22C55E" strokeWidth="11" strokeDasharray="68 180" strokeDashoffset="-108" />
            <text x="298" y="42" fill="#111111" fontSize="8.5" fontWeight="800">■ FOOD 34%</text>
            <text x="298" y="60" fill="#111111" fontSize="8.5" fontWeight="800">■ TECH 27%</text>
            <text x="298" y="78" fill="#111111" fontSize="8.5" fontWeight="800">■ SAVE 39%</text>

            {/* Spend Trend Chart */}
            <rect x="14" y="118" width="392" height="118" rx="10" fill="#FFFFFF" stroke="#111111" strokeWidth="2.5" />
            <text x="28" y="138" fill="#111111" fontSize="9.5" fontWeight="800">6-MONTH EXPENSE INSIGHT</text>
            {[
              { x: 36, h: 48, lbl: "JUL", c: "#25A9F4" },
              { x: 96, h: 66, lbl: "AUG", c: "#25A9F4" },
              { x: 156, h: 42, lbl: "SEP", c: "#22C55E" },
              { x: 216, h: 74, lbl: "OCT", c: "#E64937" },
              { x: 276, h: 52, lbl: "NOV", c: "#FFD400" },
              { x: 336, h: 38, lbl: "DEC", c: "#156BF5" },
            ].map((b) => (
              <g key={b.lbl}>
                <rect
                  x={b.x}
                  y={214 - b.h}
                  width="36"
                  height={b.h}
                  rx="6"
                  fill={b.c}
                  stroke="#111111"
                  strokeWidth="2"
                />
                <text x={b.x + 8} y="228" fill="#111111" fontSize="8" fontWeight="800">
                  {b.lbl}
                </text>
              </g>
            ))}
          </svg>
        )}
      </div>
    </div>
  );
}

export function ProjectsSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );

  // Staggered parallax scroll speeds on desktop
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const section = sectionRef.current;
    if (!section) return;

    const ctx = gsap.context(() => {
      const mm = gsap.matchMedia();
      mm.add(
        "(min-width: 768px) and (prefers-reduced-motion: no-preference)",
        () => {
          const leftCards = gsap.utils.toArray<HTMLElement>(".project-col-left");
          const rightCards =
            gsap.utils.toArray<HTMLElement>(".project-col-right");

          leftCards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 32 },
              {
                y: -28,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              }
            );
          });

          rightCards.forEach((card) => {
            gsap.fromTo(
              card,
              { y: 76 },
              {
                y: -52,
                ease: "none",
                scrollTrigger: {
                  trigger: card,
                  start: "top bottom",
                  end: "bottom top",
                  scrub: 1,
                },
              }
            );
          });
        }
      );

      return () => mm.revert();
    }, section);

    return () => ctx.revert();
  }, []);

  // Open native modal via showModal() + light-dismiss fallback for Safari
  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (selectedProject) {
      if (!dialog.open) {
        dialog.showModal();
      }
    } else if (dialog.open) {
      dialog.close();
    }
  }, [selectedProject]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = "";
      setSelectedProject(null);
    };

    dialog.addEventListener("close", handleClose);

    // Light-dismiss fallback when browser doesn't natively support closedby="any"
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e: PointerEvent) => {
        const rect = dialog.getBoundingClientRect();
        return (
          e.clientX < rect.left ||
          e.clientX > rect.right ||
          e.clientY < rect.top ||
          e.clientY > rect.bottom
        );
      };
      const onPointerDown = (e: PointerEvent) => {
        pressedOutside = isOutside(e);
      };
      const onPointerUp = (e: PointerEvent) => {
        if (pressedOutside && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);

      return () => {
        dialog.removeEventListener("close", handleClose);
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
    };
  }, []);

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-[#F6EBD8] px-4 py-20 text-[#2E1C17] sm:px-8 sm:py-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Section Heading */}
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:mb-20 md:flex-row md:items-end">
          <div>
            <span className="brutal-pill inline-flex items-center gap-2 bg-[#FFD400] px-4 py-1.5 text-xs font-extrabold tracking-widest text-[#111111]">
              <Layers className="h-3.5 w-3.5" aria-hidden="true" />
              04 FEATURED SYSTEMS
            </span>
            <h2 className="font-display mt-4 text-[clamp(3.2rem,9.5vw,7.4rem)] leading-[0.88] text-[#2E1C17]">
              SELECTED WORK
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed font-semibold text-[#2E1C17]/85 sm:text-base">
            Click any card to inspect the system architecture, vector retrieval
            flows, and live deployment links.
          </p>
        </div>

        {/* Staggered Asymmetric 2-Column Parallax Grid */}
        <div className="grid grid-cols-1 gap-8 md:grid-cols-2 md:gap-10 lg:gap-12">
          {PROJECTS.map((project, index) => {
            const isRight = index % 2 === 1;
            return (
              <div
                key={project.id}
                className={`${
                  isRight ? "project-col-right md:mt-16" : "project-col-left"
                }`}
              >
                <button
                  type="button"
                  onClick={() => setSelectedProject(project)}
                  className="brutal-card group block w-full cursor-pointer p-4 text-left focus-visible:outline-4 focus-visible:outline-offset-4 focus-visible:outline-[#156BF5] sm:p-5"
                >
                  <ProjectMockup
                    type={project.mockupType}
                    accent={project.accentColor}
                  />

                  <div className="mt-5 flex flex-wrap items-center justify-between gap-2">
                    <span
                      style={{ backgroundColor: project.accentColor }}
                      className="brutal-pill px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#111111]"
                    >
                      {project.tag}
                    </span>
                    <span className="inline-flex items-center gap-1 text-xs font-extrabold text-[#111111] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                      INSPECT BUILD
                      <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                    </span>
                  </div>

                  <h3 className="font-display mt-3 text-3xl text-[#111111] sm:text-4xl">
                    {project.title}
                  </h3>

                  <p className="mt-2 text-sm leading-relaxed font-medium text-[#2E1C17]/85 sm:text-base">
                    {project.summary}
                  </p>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.techTags.slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="rounded-lg border border-[#111111] bg-[#F6EBD8] px-2.5 py-1 text-[11px] font-bold text-[#111111]"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </button>
              </div>
            );
          })}
        </div>
      </div>

      {/* Native Accessible Modal Dialog for Project Architecture */}
      <dialog
        ref={dialogRef}
        aria-labelledby="project-modal-title"
        {...({ closedby: "any" } as Record<string, unknown>)}
        className="m-auto max-h-[90vh] w-[min(94vw,48rem)] rounded-2xl border-[3px] border-[#111111] bg-[#F6EBD8] p-0 text-[#2E1C17] shadow-[10px_10px_0px_#111111] open:flex open:flex-col"
      >
        {selectedProject && (
          <div className="flex max-h-[90vh] flex-col overflow-y-auto p-5 sm:p-7">
            <div className="flex items-start justify-between gap-4">
              <div>
                <span
                  style={{ backgroundColor: selectedProject.accentColor }}
                  className="brutal-pill inline-block px-3 py-1 text-[11px] font-extrabold tracking-wider text-[#111111]"
                >
                  {selectedProject.tag}
                </span>
                <h1
                  id="project-modal-title"
                  className="font-display mt-3 text-3xl text-[#111111] sm:text-5xl"
                >
                  {selectedProject.title}
                </h1>
              </div>

              <button
                type="button"
                autoFocus
                onClick={() => dialogRef.current?.close()}
                aria-label="Close project details"
                className="flex h-11 w-11 shrink-0 cursor-pointer items-center justify-center rounded-full border-2 border-[#111111] bg-white text-[#111111] shadow-[3px_3px_0px_#111111] transition-transform hover:-translate-y-0.5 active:translate-y-0"
              >
                <X className="h-5 w-5" aria-hidden="true" />
              </button>
            </div>

            <div className="mt-5">
              <ProjectMockup
                type={selectedProject.mockupType}
                accent={selectedProject.accentColor}
              />
            </div>

            <p className="mt-5 text-base leading-relaxed font-semibold text-[#2E1C17]">
              {selectedProject.summary}
            </p>

            {/* Architecture Highlights */}
            <div className="mt-5 rounded-xl border-2 border-[#111111] bg-white p-4 shadow-[4px_4px_0px_#111111]">
              <h2 className="text-xs font-extrabold tracking-widest text-[#156BF5] uppercase">
                Architecture Highlights
              </h2>
              <ul className="mt-3 space-y-2.5">
                {selectedProject.architecture.map((point) => (
                  <li
                    key={point}
                    className="flex items-start gap-2.5 text-sm leading-snug font-medium text-[#2E1C17]"
                  >
                    <span
                      className="mt-1.5 inline-block h-2 w-2 shrink-0 rounded-full bg-[#E64937] ring-1 ring-[#111111]"
                      aria-hidden="true"
                    />
                    <span>{point}</span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Tech Tags */}
            <div className="mt-5 flex flex-wrap gap-2">
              {selectedProject.techTags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-lg border-2 border-[#111111] bg-white px-3 py-1 text-xs font-extrabold text-[#111111] shadow-[2px_2px_0px_#111111]"
                >
                  {tag}
                </span>
              ))}
            </div>

            {/* Action Links */}
            <div className="mt-6 flex flex-wrap items-center justify-between gap-3 border-t-2 border-[#111111]/15 pt-5">
              <span className="text-xs font-extrabold tracking-wider text-[#2E1C17]/75 uppercase">
                {selectedProject.metrics}
              </span>
              <div className="flex flex-wrap gap-3">
                <a
                  href={selectedProject.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-pill inline-flex items-center gap-1.5 bg-[#FFD400] px-5 py-2.5 text-xs font-extrabold tracking-wide text-[#111111] transition-transform hover:-translate-y-0.5"
                >
                  <ExternalLink className="h-4 w-4" aria-hidden="true" />
                  LIVE DEMO
                </a>
                <a
                  href={selectedProject.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="brutal-pill inline-flex items-center gap-1.5 bg-[#111111] px-5 py-2.5 text-xs font-extrabold tracking-wide text-[#F6EBD8] transition-transform hover:-translate-y-0.5"
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-4 w-4 fill-current"
                    aria-hidden="true"
                  >
                    <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
                  </svg>
                  GITHUB REPO
                </a>
              </div>
            </div>
          </div>
        )}
      </dialog>
    </section>
  );
}
