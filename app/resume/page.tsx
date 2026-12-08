import React from "react";
import Link from "next/link";
import { ArrowLeft, ExternalLink, Mail, MapPin } from "lucide-react";
import { JOURNEY_MILESTONES, PROJECTS } from "@/data/portfolio";
import { PrintResumeButton } from "@/components/PrintResumeButton";

export default function ResumePage() {
  return (
    <main className="min-h-screen bg-[#F6EBD8] px-4 py-10 text-[#2E1C17] sm:px-8 sm:py-14">
      <div className="mx-auto max-w-4xl">
        {/* Top Action Bar (hidden when printing) */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-4 print:hidden">
          <Link
            href="/"
            className="brutal-pill inline-flex items-center gap-2 bg-white px-4 py-2 text-xs font-extrabold tracking-wider text-[#111111] transition-transform hover:-translate-y-0.5"
          >
            <ArrowLeft className="h-4 w-4" aria-hidden="true" />
            BACK TO PORTFOLIO
          </Link>

          <PrintResumeButton />
        </div>

        {/* Resume Sheet */}
        <article className="brutal-card bg-white p-6 sm:p-10 print:border-0 print:p-0 print:shadow-none">
          <header className="flex flex-col justify-between gap-4 border-b-[3px] border-[#111111] pb-6 sm:flex-row sm:items-end">
            <div>
              <span className="brutal-pill inline-block bg-[#FFD400] px-3 py-1 text-[11px] font-extrabold tracking-widest text-[#111111]">
                FULL-STACK &amp; AI ENGINEER
              </span>
              <h1 className="font-display mt-3 text-5xl text-[#111111] sm:text-6xl">
                PIYUSH KUMAR
              </h1>
              <p className="mt-2 max-w-xl text-sm leading-relaxed font-semibold text-[#2E1C17]/85">
                Building multi-agent AI systems, RAG pipelines, and full-stack
                Next.js web applications.
              </p>
            </div>

            <div className="space-y-1.5 text-xs font-bold text-[#111111] sm:text-right">
              <div className="inline-flex items-center gap-1.5 sm:justify-end">
                <MapPin className="h-3.5 w-3.5 text-[#E64937]" aria-hidden="true" />
                Haldia, West Bengal
              </div>
              <div className="flex items-center gap-1.5 sm:justify-end">
                <Mail className="h-3.5 w-3.5 text-[#156BF5]" aria-hidden="true" />
                piyush970938@gmail.com
              </div>
            </div>
          </header>

          {/* Education */}
          <section className="mt-6 border-b-2 border-[#111111]/15 pb-6">
            <h2 className="text-xs font-extrabold tracking-widest text-[#156BF5] uppercase">
              Education
            </h2>
            <div className="mt-2 flex flex-wrap items-baseline justify-between gap-2">
              <div>
                <h3 className="text-base font-extrabold text-[#111111]">
                  B.Tech in Computer Science &amp; Engineering (Data Science)
                </h3>
                <p className="text-sm font-semibold text-[#2E1C17]/80">
                  Haldia Institute of Technology (HIT)
                </p>
              </div>
              <span className="rounded-full border border-[#111111] bg-[#F6EBD8] px-3 py-0.5 text-xs font-extrabold">
                2025 – Present
              </span>
            </div>
          </section>

          {/* Core Stack */}
          <section className="mt-6 border-b-2 border-[#111111]/15 pb-6">
            <h2 className="text-xs font-extrabold tracking-widest text-[#156BF5] uppercase">
              Technical Stack
            </h2>
            <div className="mt-3 flex flex-wrap gap-2">
              {[
                "Python",
                "FastAPI",
                "Next.js (App Router)",
                "TypeScript",
                "Supabase",
                "pgvector",
                "Langflow",
                "Gemini AI",
                "PostgreSQL",
                "Tailwind CSS",
                "Meta Cloud API (WhatsApp)",
                "GSAP / Framer Motion",
                "Vercel",
                "GitHub",
              ].map((skill) => (
                <span
                  key={skill}
                  className="rounded-lg border border-[#111111] bg-[#F6EBD8] px-2.5 py-1 text-xs font-bold text-[#111111]"
                >
                  {skill}
                </span>
              ))}
            </div>
          </section>

          {/* Featured Projects */}
          <section className="mt-6 border-b-2 border-[#111111]/15 pb-6">
            <h2 className="text-xs font-extrabold tracking-widest text-[#156BF5] uppercase">
              Selected Projects
            </h2>
            <div className="mt-4 space-y-5">
              {PROJECTS.map((project) => (
                <div key={project.id} className="space-y-1.5">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <h3 className="text-base font-extrabold text-[#111111]">
                      {project.title}{" "}
                      <span className="ml-1 text-xs font-bold text-[#E64937]">
                        ({project.metrics})
                      </span>
                    </h3>
                    <div className="flex items-center gap-3 text-xs font-bold text-[#156BF5] print:hidden">
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        Live <ExternalLink className="h-3 w-3" />
                      </a>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1 hover:underline"
                      >
                        GitHub <ExternalLink className="h-3 w-3" />
                      </a>
                    </div>
                  </div>
                  <p className="text-sm font-medium text-[#2E1C17]/85">
                    {project.summary}
                  </p>
                  <ul className="list-disc space-y-1 pl-5 text-xs font-medium text-[#2E1C17]/80">
                    {project.architecture.slice(0, 2).map((item) => (
                      <li key={item}>{item}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Milestones & Initiatives */}
          <section className="mt-6">
            <h2 className="text-xs font-extrabold tracking-widest text-[#156BF5] uppercase">
              Experience &amp; Community
            </h2>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {JOURNEY_MILESTONES.map((m) => (
                <div
                  key={m.id}
                  className="rounded-xl border-2 border-[#111111] bg-[#F6EBD8]/50 p-3.5"
                >
                  <div className="text-[11px] font-extrabold text-[#E64937] uppercase">
                    {m.period} • {m.badge}
                  </div>
                  <div className="mt-1 text-sm font-extrabold text-[#111111]">
                    {m.title}
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#2E1C17]/80">
                    {m.subtitle}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </article>
      </div>
    </main>
  );
}
