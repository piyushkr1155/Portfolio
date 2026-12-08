"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  AlertCircle,
  ArrowRight,
  ArrowUpRight,
  Check,
  CheckCircle2,
  Mail,
  Send,
} from "lucide-react";
import { CONTACT_NEEDS, SOCIAL_LINKS } from "@/data/portfolio";

type MascotMood = "tracking" | "focused" | "celebrating";

function SocialIcon({ linkKey }: { linkKey: (typeof SOCIAL_LINKS)[number]["key"] }) {
  const cls = "h-5 w-5 shrink-0";
  switch (linkKey) {
    case "github":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.18-3.37-1.18-.45-1.15-1.11-1.46-1.11-1.46-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.9 1.53 2.34 1.09 2.91.83.09-.65.35-1.09.64-1.34-2.22-.25-4.55-1.11-4.55-4.94 0-1.09.39-1.98 1.03-2.68-.1-.25-.45-1.27.1-2.64 0 0 .84-.27 2.75 1.02a9.56 9.56 0 0 1 5 0c1.91-1.29 2.75-1.02 2.75-1.02.55 1.37.2 2.39.1 2.64.64.7 1.03 1.59 1.03 2.68 0 3.84-2.34 4.69-4.57 4.93.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2z" />
        </svg>
      );
    case "linkedin":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M19 3a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z" />
        </svg>
      );
    case "twitter":
      return (
        <svg viewBox="0 0 24 24" className={`${cls} fill-current`} aria-hidden="true">
          <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
        </svg>
      );
    case "email":
      return <Mail className={cls} aria-hidden="true" />;
  }
}

function BlueCloudMascot({ mood }: { mood: MascotMood }) {
  const svgRef = useRef<SVGSVGElement>(null);
  const [pupilOffset, setPupilOffset] = useState({ x: 0, y: 0 });

  useEffect(() => {
    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;
    if (prefersReducedMotion || mood !== "tracking") return;

    let rafId = 0;
    const onMouseMove = (e: MouseEvent) => {
      cancelAnimationFrame(rafId);
      rafId = requestAnimationFrame(() => {
        const svg = svgRef.current;
        if (!svg) return;
        const rect = svg.getBoundingClientRect();
        const eyeCenterX = rect.left + rect.width * 0.5;
        const eyeCenterY = rect.top + rect.height * 0.56;
        const dx = e.clientX - eyeCenterX;
        const dy = e.clientY - eyeCenterY;
        const angle = Math.atan2(dy, dx);
        const distance = Math.min(6.5, Math.hypot(dx, dy) / 28);
        setPupilOffset({
          x: Math.cos(angle) * distance,
          y: Math.sin(angle) * distance,
        });
      });
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      cancelAnimationFrame(rafId);
    };
  }, [mood]);

  const effectivePupil =
    mood === "focused" ? { x: 0, y: 6.5 } : pupilOffset;

  return (
    <motion.div
      animate={
        mood === "celebrating"
          ? { y: [0, -18, 0, -11, 0], rotate: [0, -3, 3, -2, 0] }
          : { y: 0, rotate: 0 }
      }
      transition={{ duration: 0.75, ease: "easeOut" }}
      className="relative z-20 mx-auto -mb-5 w-48 select-none sm:w-56"
      aria-hidden="true"
    >
      <svg
        ref={svgRef}
        viewBox="0 0 240 148"
        className="h-auto w-full overflow-visible drop-shadow-[4px_4px_0px_#111111]"
      >
        {/* Celebration Sparkles */}
        {mood === "celebrating" && (
          <g>
            <polygon
              points="26,22 30,32 40,36 30,40 26,50 22,40 12,36 22,32"
              fill="#FFD400"
              stroke="#111111"
              strokeWidth="2"
            />
            <polygon
              points="214,18 218,28 228,32 218,36 214,46 210,36 200,32 210,28"
              fill="#E64937"
              stroke="#111111"
              strokeWidth="2"
            />
            <circle cx="120" cy="6" r="6" fill="#22C55E" stroke="#111111" strokeWidth="2" />
          </g>
        )}

        {/* Fluffy Sky Blue Cloud Body */}
        <path
          d="M38,128 C18,128 8,112 10,95 C12,80 24,69 38,68 C42,46 60,30 82,30 C92,30 100,33 107,38 C115,21 132,12 151,14 C173,16 189,33 191,55 C210,57 226,72 228,92 C230,113 215,128 194,128 Z"
          fill="#25A9F4"
          stroke="#111111"
          strokeWidth="4.5"
          strokeLinejoin="round"
        />

        {/* Subtle Inner Cloud Highlight */}
        <path
          d="M54,60 C60,46 75,38 90,41"
          fill="none"
          stroke="#FFFFFF"
          strokeWidth="4"
          strokeLinecap="round"
          opacity="0.65"
        />

        {/* Rosy Coral Cheeks */}
        <ellipse cx="66" cy="96" rx="10" ry="6" fill="#E64937" opacity="0.85" />
        <ellipse cx="174" cy="96" rx="10" ry="6" fill="#E64937" opacity="0.85" />

        {/* Eyes */}
        {mood === "celebrating" ? (
          <g stroke="#111111" strokeWidth="4.5" strokeLinecap="round" fill="none">
            <path d="M80,78 Q92,62 104,78" />
            <path d="M136,78 Q148,62 160,78" />
          </g>
        ) : (
          <g>
            {/* Left Eye */}
            <circle
              cx="92"
              cy="75"
              r="16"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="4"
            />
            <circle
              cx={92 + effectivePupil.x}
              cy={75 + effectivePupil.y}
              r="7.2"
              fill="#111111"
            />
            <circle
              cx={92 + effectivePupil.x - 2.3}
              cy={75 + effectivePupil.y - 2.3}
              r="2.2"
              fill="#FFFFFF"
            />

            {/* Right Eye */}
            <circle
              cx="148"
              cy="75"
              r="16"
              fill="#FFFFFF"
              stroke="#111111"
              strokeWidth="4"
            />
            <circle
              cx={148 + effectivePupil.x}
              cy={75 + effectivePupil.y}
              r="7.2"
              fill="#111111"
            />
            <circle
              cx={148 + effectivePupil.x - 2.3}
              cy={75 + effectivePupil.y - 2.3}
              r="2.2"
              fill="#FFFFFF"
            />
          </g>
        )}

        {/* Mouth States */}
        {mood === "tracking" && (
          <path
            d="M107,102 Q120,113 133,102"
            fill="none"
            stroke="#111111"
            strokeWidth="4"
            strokeLinecap="round"
          />
        )}

        {mood === "focused" && (
          <g>
            <path
              d="M104,99 Q120,122 136,99 Z"
              fill="#111111"
              stroke="#111111"
              strokeWidth="3"
              strokeLinejoin="round"
            />
            <path d="M112,107 Q120,114 128,107" fill="#E64937" />
          </g>
        )}

        {mood === "celebrating" && (
          <g>
            <path
              d="M100,96 Q120,128 140,96 Z"
              fill="#FFD400"
              stroke="#111111"
              strokeWidth="3.5"
              strokeLinejoin="round"
            />
          </g>
        )}

        {/* Cloud Paws Peeking Over Form Top Edge */}
        <ellipse
          cx="62"
          cy="128"
          rx="16"
          ry="11"
          fill="#25A9F4"
          stroke="#111111"
          strokeWidth="4"
        />
        <ellipse
          cx="178"
          cy="128"
          rx="16"
          ry="11"
          fill="#25A9F4"
          stroke="#111111"
          strokeWidth="4"
        />
      </svg>
    </motion.div>
  );
}

type FieldName = "name" | "email" | "message";

export function ContactSection() {
  const formRef = useRef<HTMLFormElement>(null);
  const nameRef = useRef<HTMLInputElement>(null);
  const emailRef = useRef<HTMLInputElement>(null);
  const messageRef = useRef<HTMLTextAreaElement>(null);

  const [selectedNeeds, setSelectedNeeds] = useState<string[]>([
    "AI Agent / RAG",
  ]);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const [mascotMood, setMascotMood] = useState<MascotMood>("tracking");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [liveAnnouncement, setLiveAnnouncement] = useState("");
  const [fieldErrors, setFieldErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [touchedInvalid, setTouchedInvalid] = useState<Partial<Record<FieldName, boolean>>>({});

  const toggleNeed = (need: string) => {
    setSelectedNeeds((prev) =>
      prev.includes(need) ? prev.filter((n) => n !== need) : [...prev, need]
    );
  };

  const validateSingle = (field: FieldName, val: string): string => {
    const trimmed = val.trim();
    if (field === "name") {
      if (!trimmed) return "Please enter your name.";
      if (trimmed.length < 2) return "Name should be at least 2 characters.";
      return "";
    }
    if (field === "email") {
      if (!trimmed) return "Please enter your email address.";
      if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
        return "Enter an email address in the format you@example.com.";
      }
      return "";
    }
    if (field === "message") {
      if (!trimmed) return "Please tell me a bit about your project or role.";
      if (trimmed.length < 10) {
        return "Message must be at least 10 characters long.";
      }
      return "";
    }
    return "";
  };

  const handleFieldFocus = () => {
    setMascotMood((prev) => (prev === "celebrating" ? prev : "focused"));
  };

  const handleFieldBlur = (field: FieldName, val: string) => {
    const err = validateSingle(field, val);
    setFieldErrors((prev) => ({ ...prev, [field]: err || undefined }));
    setTouchedInvalid((prev) => ({ ...prev, [field]: Boolean(err) }));
    if (err) {
      setLiveAnnouncement(`${field} error: ${err}`);
    }

    window.setTimeout(() => {
      if (!formRef.current?.contains(document.activeElement)) {
        setMascotMood((prev) => (prev === "celebrating" ? prev : "tracking"));
      }
    }, 60);
  };

  const handleFieldInput = (field: FieldName, val: string) => {
    if (field === "name") setName(val);
    if (field === "email") setEmail(val);
    if (field === "message") setMessage(val);

    // Clear existing errors as soon as the user fixes them (never prematurely nag)
    if (fieldErrors[field]) {
      const err = validateSingle(field, val);
      if (!err) {
        setFieldErrors((prev) => ({ ...prev, [field]: undefined }));
        setTouchedInvalid((prev) => ({ ...prev, [field]: false }));
        setLiveAnnouncement("");
      }
    }
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    const nameErr = validateSingle("name", name);
    const emailErr = validateSingle("email", email);
    const msgErr = validateSingle("message", message);

    const nextErrors: Partial<Record<FieldName, string>> = {
      ...(nameErr ? { name: nameErr } : {}),
      ...(emailErr ? { email: emailErr } : {}),
      ...(msgErr ? { message: msgErr } : {}),
    };

    if (nameErr || emailErr || msgErr) {
      setFieldErrors(nextErrors);
      setTouchedInvalid({
        name: Boolean(nameErr),
        email: Boolean(emailErr),
        message: Boolean(msgErr),
      });

      if (nameErr) nameRef.current?.focus();
      else if (emailErr) emailRef.current?.focus();
      else if (msgErr) messageRef.current?.focus();

      setLiveAnnouncement(
        "Please fix the highlighted form errors before sending."
      );
      return;
    }

    setStatus("submitting");
    setLiveAnnouncement("Sending your message...");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          message: message.trim(),
          needs: selectedNeeds,
        }),
      });

      if (!response.ok) {
        throw new Error("Failed to send message");
      }

      setStatus("success");
      setMascotMood("celebrating");
      setLiveAnnouncement("Message sent! Piyush will reply shortly.");
      setName("");
      setEmail("");
      setMessage("");
      setFieldErrors({});
      setTouchedInvalid({});

      window.setTimeout(() => {
        setMascotMood("tracking");
      }, 3600);
    } catch {
      setStatus("error");
      setLiveAnnouncement(
        "Could not send right now. Please try again or reach out via email."
      );
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-[#F6EBD8] px-4 pt-12 pb-20 text-[#2E1C17] sm:px-8 sm:pt-16 sm:pb-28"
    >
      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="mb-12 text-center">
          <span className="brutal-pill inline-block bg-[#22C55E] px-4 py-1.5 text-xs font-extrabold tracking-widest text-[#111111]">
            AVAILABLE FOR INTERNSHIPS &amp; FREELANCE
          </span>
          <h2 className="font-display mt-4 text-[clamp(3.2rem,9vw,6.8rem)] leading-[0.88] text-[#2E1C17]">
            GET IN TOUCH
          </h2>
        </div>

        {/* 3-Column Desktop Layout */}
        <div className="grid grid-cols-1 items-start gap-8 lg:grid-cols-12 lg:gap-6">
          {/* Left Column (3 cols): Tilted Sunshine Yellow Social Links Stack */}
          <div className="lg:col-span-3 lg:pt-14">
            <div className="brutal-card bg-[#FFD400] p-5 lg:-rotate-2 lg:hover:rotate-0">
              <div className="flex items-center justify-between gap-2">
                <span className="text-xs font-extrabold tracking-widest text-[#111111] uppercase">
                  DIRECT CHANNELS
                </span>
                <span className="rounded-md border border-[#111111] bg-white px-2 py-0.5 text-[10px] font-extrabold text-[#111111]">
                  FAST REPLY
                </span>
              </div>

              <div className="mt-4 space-y-3">
                {SOCIAL_LINKS.map((link) => (
                  <a
                    key={link.label}
                    href={link.href}
                    target={link.key === "email" ? undefined : "_blank"}
                    rel={link.key === "email" ? undefined : "noopener noreferrer"}
                    className="group flex items-center justify-between rounded-xl border-2 border-[#111111] bg-white px-3.5 py-3 text-[#111111] shadow-[3px_3px_0px_#111111] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[4px_4px_0px_#111111]"
                  >
                    <div className="flex items-center gap-2.5 overflow-hidden">
                      <SocialIcon linkKey={link.key} />
                      <div className="min-w-0">
                        <div className="text-xs font-extrabold uppercase">
                          {link.label}
                        </div>
                        <div className="truncate text-[11px] font-semibold text-[#2E1C17]/75">
                          {link.handle}
                        </div>
                      </div>
                    </div>
                    <ArrowUpRight
                      className="h-4 w-4 shrink-0 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      aria-hidden="true"
                    />
                  </a>
                ))}
              </div>
            </div>
          </div>

          {/* Center Column (6 cols): Peeking Blue Cloud Mascot + White Contact Form */}
          <div className="lg:col-span-6">
            <BlueCloudMascot mood={mascotMood} />

            <div className="brutal-card relative z-10 p-6 pt-8 sm:p-8 sm:pt-9">
              <form
                ref={formRef}
                onSubmit={handleSubmit}
                noValidate
                aria-labelledby="contact-form-heading"
                className="space-y-5"
              >
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <h3
                    id="contact-form-heading"
                    className="font-display text-2xl text-[#111111] sm:text-3xl"
                  >
                    DROP A MESSAGE
                  </h3>
                  {selectedNeeds.length > 0 && (
                    <span className="rounded-full border border-[#111111] bg-[#F6EBD8] px-3 py-1 text-[11px] font-extrabold text-[#111111]">
                      {selectedNeeds.length} SCOPE
                      {selectedNeeds.length > 1 ? "S" : ""} SELECTED
                    </span>
                  )}
                </div>

                {/* Single Polite Live Region */}
                <div aria-live="polite" className="visually-hidden">
                  {liveAnnouncement}
                </div>

                {/* Name Field */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-name"
                    className="text-xs font-extrabold tracking-wider text-[#111111] uppercase"
                  >
                    Name <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={nameRef}
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    value={name}
                    onFocus={handleFieldFocus}
                    onBlur={(e) => handleFieldBlur("name", e.target.value)}
                    onChange={(e) => handleFieldInput("name", e.target.value)}
                    aria-invalid={fieldErrors.name ? "true" : "false"}
                    aria-describedby={
                      fieldErrors.name ? "contact-name-error" : undefined
                    }
                    placeholder="Alex Rivera"
                    className={`min-h-12 w-full rounded-xl border-2 border-[#111111] bg-[#F6EBD8]/55 px-4 py-3 text-base font-semibold text-[#111111] placeholder:text-[#2E1C17]/45 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#156BF5] ${
                      touchedInvalid.name ? "user-invalid-fallback" : ""
                    }`}
                  />
                  {fieldErrors.name && (
                    <div
                      id="contact-name-error"
                      className="flex items-center gap-1.5 text-xs font-bold text-[#E64937]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{fieldErrors.name}</span>
                    </div>
                  )}
                </div>

                {/* Email Field */}
                <div className="flex flex-col gap-1.5">
                  <label
                    htmlFor="contact-email"
                    className="text-xs font-extrabold tracking-wider text-[#111111] uppercase"
                  >
                    Email <span aria-hidden="true">*</span>
                  </label>
                  <input
                    ref={emailRef}
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    autoCapitalize="none"
                    autoCorrect="off"
                    spellCheck={false}
                    required
                    value={email}
                    onFocus={handleFieldFocus}
                    onBlur={(e) => handleFieldBlur("email", e.target.value)}
                    onChange={(e) => handleFieldInput("email", e.target.value)}
                    aria-invalid={fieldErrors.email ? "true" : "false"}
                    aria-describedby={
                      fieldErrors.email ? "contact-email-error" : undefined
                    }
                    placeholder="alex@company.com"
                    className={`min-h-12 w-full rounded-xl border-2 border-[#111111] bg-[#F6EBD8]/55 px-4 py-3 text-base font-semibold text-[#111111] placeholder:text-[#2E1C17]/45 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#156BF5] ${
                      touchedInvalid.email ? "user-invalid-fallback" : ""
                    }`}
                  />
                  {fieldErrors.email && (
                    <div
                      id="contact-email-error"
                      className="flex items-center gap-1.5 text-xs font-bold text-[#E64937]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{fieldErrors.email}</span>
                    </div>
                  )}
                </div>

                {/* Message Field */}
                <div className="flex flex-col gap-1.5">
                  <div className="flex items-center justify-between gap-2">
                    <label
                      htmlFor="contact-message"
                      className="text-xs font-extrabold tracking-wider text-[#111111] uppercase"
                    >
                      Message <span aria-hidden="true">*</span>
                    </label>
                    <span
                      id="contact-message-hint"
                      className="text-[11px] font-semibold text-[#2E1C17]/65"
                    >
                      Min 10 characters
                    </span>
                  </div>
                  <textarea
                    ref={messageRef}
                    id="contact-message"
                    name="message"
                    rows={4}
                    minLength={10}
                    required
                    value={message}
                    onFocus={handleFieldFocus}
                    onBlur={(e) => handleFieldBlur("message", e.target.value)}
                    onChange={(e) => handleFieldInput("message", e.target.value)}
                    aria-invalid={fieldErrors.message ? "true" : "false"}
                    aria-describedby={
                      fieldErrors.message
                        ? "contact-message-hint contact-message-error"
                        : "contact-message-hint"
                    }
                    placeholder="Tell me about the product, timeline, or role you're hiring for..."
                    className={`w-full rounded-xl border-2 border-[#111111] bg-[#F6EBD8]/55 px-4 py-3 text-base font-semibold text-[#111111] placeholder:text-[#2E1C17]/45 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#156BF5] ${
                      touchedInvalid.message ? "user-invalid-fallback" : ""
                    }`}
                  />
                  {fieldErrors.message && (
                    <div
                      id="contact-message-error"
                      className="flex items-center gap-1.5 text-xs font-bold text-[#E64937]"
                    >
                      <AlertCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                      <span>{fieldErrors.message}</span>
                    </div>
                  )}
                </div>

                {/* Selected Scopes Preview Strip */}
                {selectedNeeds.length > 0 && (
                  <div className="flex flex-wrap gap-1.5">
                    {selectedNeeds.map((need) => (
                      <span
                        key={need}
                        className="rounded-full border border-[#111111] bg-[#FFD400] px-2.5 py-0.5 text-[11px] font-extrabold text-[#111111]"
                      >
                        + {need}
                      </span>
                    ))}
                  </div>
                )}

                {/* Submit Button */}
                <button
                  type="submit"
                  disabled={status === "submitting"}
                  className="brutal-pill flex min-h-13 w-full cursor-pointer items-center justify-center gap-2 bg-[#156BF5] px-6 py-3.5 text-sm font-extrabold tracking-wider text-white shadow-[4px_4px_0px_#111111] transition-transform duration-150 hover:-translate-x-0.5 hover:-translate-y-0.5 hover:shadow-[6px_6px_0px_#111111] active:translate-y-0 disabled:cursor-not-allowed disabled:opacity-70"
                >
                  {status === "submitting" ? (
                    <>
                      <Send className="h-4 w-4 animate-pulse" aria-hidden="true" />
                      SENDING MESSAGE...
                    </>
                  ) : (
                    <>
                      SEND MESSAGE
                      <ArrowRight className="h-4 w-4" aria-hidden="true" />
                    </>
                  )}
                </button>

                {/* Status Toast */}
                {status === "success" && (
                  <div
                    role="status"
                    className="flex items-start gap-2.5 rounded-xl border-2 border-[#111111] bg-[#22C55E] p-3.5 text-sm font-bold text-[#111111] shadow-[3px_3px_0px_#111111]"
                  >
                    <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <div>
                      Message received! Thanks for reaching out — Piyush will
                      get back to you soon.
                    </div>
                  </div>
                )}

                {status === "error" && (
                  <div
                    role="alert"
                    className="flex items-start gap-2.5 rounded-xl border-2 border-[#111111] bg-[#E64937] p-3.5 text-sm font-bold text-white shadow-[3px_3px_0px_#111111]"
                  >
                    <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" aria-hidden="true" />
                    <div>
                      Something went wrong sending the form. Please use the
                      email link on the left!
                    </div>
                  </div>
                )}
              </form>
            </div>
          </div>

          {/* Right Column (3 cols): Tilted Coral Red Interactive Checklist */}
          <div className="lg:col-span-3 lg:pt-14">
            <div className="brutal-card bg-[#E64937] p-5 text-white lg:rotate-2 lg:hover:rotate-0">
              <fieldset>
                <legend className="font-display text-2xl tracking-wide text-white drop-shadow-[2px_2px_0px_#111111]">
                  I NEED A:
                </legend>
                <p className="mt-1 text-xs font-semibold text-white/90">
                  Pick one or more — included in your message payload.
                </p>

                <div className="mt-4 space-y-2.5">
                  {CONTACT_NEEDS.map((need) => {
                    const checked = selectedNeeds.includes(need);
                    const id = `need-${need.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
                    return (
                      <label
                        key={need}
                        htmlFor={id}
                        className={`flex min-h-12 cursor-pointer items-center gap-3 rounded-xl border-2 border-[#111111] px-3.5 py-2.5 text-xs font-extrabold tracking-wide transition-transform duration-150 hover:-translate-y-0.5 sm:text-sm ${
                          checked
                            ? "bg-[#FFD400] text-[#111111] shadow-[3px_3px_0px_#111111]"
                            : "bg-white text-[#111111] shadow-[2px_2px_0px_#111111]"
                        }`}
                      >
                        <input
                          id={id}
                          type="checkbox"
                          checked={checked}
                          onChange={() => toggleNeed(need)}
                          className="visually-hidden"
                        />
                        <span
                          aria-hidden="true"
                          className={`flex h-5 w-5 shrink-0 items-center justify-center rounded-md border-2 border-[#111111] ${
                            checked ? "bg-[#111111] text-[#FFD400]" : "bg-[#F6EBD8]"
                          }`}
                        >
                          {checked && <Check className="h-3.5 w-3.5 stroke-[3]" />}
                        </span>
                        <span>{need}</span>
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
