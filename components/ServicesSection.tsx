"use client";

import React from "react";
import { motion } from "framer-motion";
import { Bot, Globe, MessageSquare, Palette, Server, Wrench } from "lucide-react";
import { SERVICES, type ServiceItem } from "@/data/portfolio";

function ServiceIcon({ iconKey }: { iconKey: ServiceItem["iconKey"] }) {
  const cls = "h-6 w-6 text-[#111111]";
  switch (iconKey) {
    case "globe":
      return <Globe className={cls} aria-hidden="true" />;
    case "bot":
      return <Bot className={cls} aria-hidden="true" />;
    case "server":
      return <Server className={cls} aria-hidden="true" />;
    case "message":
      return <MessageSquare className={cls} aria-hidden="true" />;
    case "palette":
      return <Palette className={cls} aria-hidden="true" />;
  }
}

export function ServicesSection() {
  return (
    <section
      id="services"
      className="relative bg-[#F6EBD8] text-[#2E1C17]"
    >
      {/* Top Swooping Multi-Color Ribbon Wave (Sky Blue -> Ribbon Waves -> Cream) */}
      <div
        className="relative -mt-px w-full overflow-hidden bg-[#25A9F4] leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 150"
          className="block h-18 w-full sm:h-28 md:h-34"
          preserveAspectRatio="none"
        >
          <path
            d="M0,44 C260,120 520,10 820,66 C1080,115 1280,22 1440,56 L1440,150 L0,150 Z"
            fill="#FFD400"
            stroke="#111111"
            strokeWidth="4"
          />
          <path
            d="M0,72 C290,18 580,126 900,66 C1140,22 1320,94 1440,74 L1440,150 L0,150 Z"
            fill="#E64937"
            stroke="#111111"
            strokeWidth="4"
          />
          <path
            d="M0,100 C320,144 620,42 960,92 C1190,124 1340,68 1440,94 L1440,150 L0,150 Z"
            fill="#156BF5"
            stroke="#111111"
            strokeWidth="4"
          />
          <path
            d="M0,122 C360,92 700,146 1050,114 C1240,96 1360,128 1440,120 L1440,150 L0,150 Z"
            fill="#F6EBD8"
            stroke="#111111"
            strokeWidth="4"
          />
        </svg>
      </div>

      {/* Main Content */}
      <div className="mx-auto max-w-6xl px-4 py-18 sm:px-8 sm:py-24">
        <div className="mb-14 flex flex-col items-start justify-between gap-6 md:flex-row md:items-end">
          <div>
            <span className="brutal-pill inline-flex items-center gap-2 bg-[#156BF5] px-4 py-1.5 text-xs font-extrabold tracking-widest text-white">
              <Wrench className="h-3.5 w-3.5" aria-hidden="true" />
              CAPABILITIES
            </span>
            <h2 className="font-display mt-4 text-[clamp(3.2rem,9vw,6.8rem)] leading-[0.88] text-[#2E1C17]">
              MY SERVICES
            </h2>
          </div>

          <p className="max-w-sm text-sm leading-relaxed font-semibold text-[#2E1C17]/85 sm:text-base">
            From zero-to-one AI agent architectures to tactile Next.js frontends
            engineered for production speed.
          </p>
        </div>

        {/* 3 + 2 Neo-Brutalist Card Grid */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-6 lg:gap-7">
          {SERVICES.map((service, idx) => {
            const colSpan = idx < 3 ? "lg:col-span-2" : "lg:col-span-3";
            return (
              <motion.article
                key={service.id}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{
                  duration: 0.45,
                  delay: idx * 0.06,
                  ease: [0.22, 1, 0.36, 1],
                }}
                className={`brutal-card relative flex flex-col justify-between p-6 ${colSpan}`}
              >
                {/* Floating Tilted Tech Sticker */}
                <span
                  aria-hidden="true"
                  className={`absolute -top-3 right-4 border-2 border-[#111111] bg-[#F6EBD8] px-2.5 py-1 text-[10px] font-extrabold tracking-widest text-[#111111] shadow-[2px_2px_0px_#111111] ${service.stickerRotate}`}
                >
                  {service.stickerText}
                </span>

                <div>
                  <div className="flex items-center justify-between gap-3">
                    <div
                      style={{ backgroundColor: service.badgeBg }}
                      className="flex h-12 w-12 items-center justify-center rounded-xl border-2 border-[#111111] shadow-[3px_3px_0px_#111111]"
                    >
                      <ServiceIcon iconKey={service.iconKey} />
                    </div>

                    <span
                      style={{
                        backgroundColor: service.badgeBg,
                        color: service.badgeText,
                      }}
                      className="brutal-pill px-3 py-1 text-[11px] font-extrabold tracking-wider"
                    >
                      {service.badge}
                    </span>
                  </div>

                  <h3 className="font-display mt-5 text-3xl text-[#111111]">
                    {service.title}
                  </h3>

                  <p className="mt-2.5 text-sm leading-relaxed font-medium text-[#2E1C17]/85">
                    {service.description}
                  </p>
                </div>

                <div className="mt-6 border-t-2 border-[#111111]/15 pt-4">
                  <span className="text-xs font-extrabold tracking-wide text-[#156BF5]">
                    {service.stack}
                  </span>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>

      {/* Bottom Swooping Multi-Color Ribbon Wave */}
      <div
        className="relative -mb-px w-full overflow-hidden bg-[#F6EBD8] leading-none"
        aria-hidden="true"
      >
        <svg
          viewBox="0 0 1440 130"
          className="block h-16 w-full sm:h-24"
          preserveAspectRatio="none"
        >
          <path
            d="M0,46 C280,108 580,8 880,68 C1130,118 1310,32 1440,56 L1440,130 L0,130 Z"
            fill="#156BF5"
            stroke="#111111"
            strokeWidth="4"
          />
          <path
            d="M0,74 C310,22 610,118 930,66 C1160,28 1330,90 1440,72 L1440,130 L0,130 Z"
            fill="#E64937"
            stroke="#111111"
            strokeWidth="4"
          />
          <path
            d="M0,98 C350,132 680,44 1020,90 C1230,118 1350,74 1440,94 L1440,130 L0,130 Z"
            fill="#FFD400"
            stroke="#111111"
            strokeWidth="4"
          />
          <path
            d="M0,116 C380,96 740,134 1110,110 C1270,100 1370,118 1440,114 L1440,130 L0,130 Z"
            fill="#F6EBD8"
            stroke="#111111"
            strokeWidth="4"
          />
        </svg>
      </div>
    </section>
  );
}
