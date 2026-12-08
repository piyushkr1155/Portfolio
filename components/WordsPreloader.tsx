"use client";

import React, { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { useSmoothScroll } from "./SmoothScrollProvider";

const WORDS = [
  "Hello",
  "नमस्ते",
  "Bonjour",
  "Ciao",
  "Olà",
  "やあ",
  "Guten tag",
  "Hallo",
];

export function WordsPreloader() {
  const { stop, start, setPreloaderDone } = useSmoothScroll();
  const [index, setIndex] = useState(0);
  const [isVisible, setIsVisible] = useState(true);
  const [dimension, setDimension] = useState({ width: 0, height: 0 });

  useEffect(() => {
    stop();

    const updateSize = () => {
      setDimension({
        width: window.innerWidth,
        height: window.innerHeight,
      });
    };
    updateSize();
    window.addEventListener("resize", updateSize);

    return () => {
      window.removeEventListener("resize", updateSize);
    };
  }, [stop]);

  useEffect(() => {
    if (!isVisible) return;

    if (index === WORDS.length - 1) {
      const exitTimer = window.setTimeout(() => {
        setIsVisible(false);
      }, 180);
      return () => window.clearTimeout(exitTimer);
    }

    const delay = index === 0 ? 900 : 150;
    const timer = window.setTimeout(() => {
      setIndex((prev) => prev + 1);
    }, delay);

    return () => window.clearTimeout(timer);
  }, [index, isVisible]);

  const handleExitComplete = () => {
    start();
    setPreloaderDone(true);
  };

  const w = dimension.width;
  const h = dimension.height;
  const initialPath =
    w > 0 ? `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h + 300} 0 ${h} L0 0` : "";
  const targetPath =
    w > 0 ? `M0 0 L${w} 0 L${w} ${h} Q${w / 2} ${h} 0 ${h} L0 0` : "";

  return (
    <AnimatePresence mode="wait" onExitComplete={handleExitComplete}>
      {isVisible && (
        <motion.div
          key="words-preloader"
          initial={{ y: 0 }}
          exit={{
            y: "-100vh",
            transition: {
              duration: 0.8,
              ease: [0.76, 0, 0.24, 1],
            },
          }}
          className={`fixed inset-0 z-50 flex items-center justify-center select-none ${
            w > 0 ? "bg-transparent" : "bg-[#2E1C17]"
          }`}
          aria-label="Loading portfolio"
          role="status"
          aria-live="polite"
        >
          {w > 0 && (
            <svg
              aria-hidden="true"
              className="pointer-events-none absolute top-0 left-0 w-full h-[calc(100%+300px)]"
              viewBox={`0 0 ${w} ${h + 300}`}
              preserveAspectRatio="none"
            >
              <motion.path
                fill="#2E1C17"
                initial={{ d: initialPath }}
                exit={{
                  d: targetPath,
                  transition: {
                    duration: 0.8,
                    ease: [0.76, 0, 0.24, 1],
                  },
                }}
              />
            </svg>
          )}

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1, transition: { duration: 0.35 } }}
            exit={{
              opacity: 0,
              y: -30,
              transition: { duration: 0.35, ease: [0.76, 0, 0.24, 1] },
            }}
            className="relative z-10 flex items-center gap-4 px-6"
          >
            <span
              className="inline-block h-3.5 w-3.5 shrink-0 rounded-full bg-[#FFD400] ring-2 ring-[#111111]"
              aria-hidden="true"
            />
            <span className="text-4xl font-bold tracking-tight text-[#F6EBD8] sm:text-5xl md:text-6xl">
              {WORDS[index]}
            </span>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
