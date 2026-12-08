"use client";

import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import Lenis from "lenis";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

type SmoothScrollContextValue = {
  stop: () => void;
  start: () => void;
  scrollTo: (target: string | number | HTMLElement) => void;
  isPreloaderDone: boolean;
  setPreloaderDone: (done: boolean) => void;
};

const SmoothScrollContext = createContext<SmoothScrollContextValue>({
  stop: () => {},
  start: () => {},
  scrollTo: () => {},
  isPreloaderDone: false,
  setPreloaderDone: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

export function SmoothScrollProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [isPreloaderDone, setIsPreloaderDone] = useState(false);
  const lenisRef = useRef<Lenis | null>(null);
  const preloaderDoneRef = useRef(false);

  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const prefersReducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)"
    ).matches;

    const lenis = new Lenis({
      duration: prefersReducedMotion ? 0.1 : 1.15,
      easing: (t) => Math.min(1, 1.001 - Math.pow(2, -10 * t)),
      smoothWheel: !prefersReducedMotion,
      touchMultiplier: 1.5,
    });

    lenisRef.current = lenis;

    if (!preloaderDoneRef.current) {
      lenis.stop();
      document.body.style.overflow = "hidden";
    }

    const handleScroll = () => {
      ScrollTrigger.update();
    };
    lenis.on("scroll", handleScroll);

    const tick = (time: number) => {
      lenis.raf(time * 1000);
    };
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis.off("scroll", handleScroll);
      lenis.destroy();
      lenisRef.current = null;
      document.body.style.overflow = "";
    };
  }, []);

  const stop = useCallback(() => {
    document.body.style.overflow = "hidden";
    lenisRef.current?.stop();
  }, []);

  const start = useCallback(() => {
    document.body.style.overflow = "";
    lenisRef.current?.start();
    requestAnimationFrame(() => {
      ScrollTrigger.refresh();
    });
  }, []);

  const setPreloaderDone = useCallback((done: boolean) => {
    preloaderDoneRef.current = done;
    setIsPreloaderDone(done);
  }, []);

  const scrollTo = useCallback((target: string | number | HTMLElement) => {
    const lenis = lenisRef.current;
    if (lenis) {
      lenis.scrollTo(target, {
        offset: typeof target === "number" ? 0 : -16,
        duration: 1.1,
      });
      return;
    }

    if (typeof target === "number") {
      window.scrollTo({ top: target, behavior: "smooth" });
    } else if (typeof target === "string") {
      document.querySelector(target)?.scrollIntoView({ behavior: "smooth" });
    } else {
      target.scrollIntoView({ behavior: "smooth" });
    }
  }, []);

  const value = useMemo(
    () => ({
      stop,
      start,
      scrollTo,
      isPreloaderDone,
      setPreloaderDone,
    }),
    [stop, start, scrollTo, isPreloaderDone, setPreloaderDone]
  );

  return (
    <SmoothScrollContext.Provider value={value}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
