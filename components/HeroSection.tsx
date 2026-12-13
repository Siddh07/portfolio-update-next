"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import headshotNobg from "@/public/Images/Headshot-Nobg.webp";
import heroBg from "@/public/Images/hero-bg.webp";

const PREFIX = "Hi, I am ";
const PHRASES = [
  "Siddhant Shrestha",
  "a Full-Stack Developer",
  "a Web Designer",
  "a Learner",
] as const;
const SETTLED_TEXT = `${PREFIX}${PHRASES[0]}`;

export default function HeroSection() {
  const runwayRef = useRef<HTMLElement>(null);
  const headlineRef = useRef<HTMLDivElement>(null);
  const portraitRef = useRef<HTMLDivElement>(null);
  const isTypingActiveRef = useRef<boolean>(true);
  const hasInitializedRef = useRef<boolean>(false);
  const lastScrollYRef = useRef<number>(0);

  const [displayed, setDisplayed] = useState<string>("");
  const [isTypingActive, setIsTypingActive] = useState<boolean>(true);

  // Scroll listener: drives portrait reveal/rise, stops typing while scrolling, resumes after pause anywhere in hero
  useEffect(() => {
    let rafId = 0;
    let resumeTimer: ReturnType<typeof setTimeout> | null = null;

    const applyScrollFrame = () => {
      rafId = 0;
      const scrollY = window.scrollY;
      const vh = window.innerHeight || 1;
      const inHeroRange = scrollY < vh * 1.45;

      if (!inHeroRange) {
        if (resumeTimer) {
          clearTimeout(resumeTimer);
          resumeTimer = null;
        }
        if (isTypingActiveRef.current) {
          isTypingActiveRef.current = false;
          setIsTypingActive(false);
          setDisplayed(SETTLED_TEXT);
        }
        lastScrollYRef.current = scrollY;
      } else if (Math.abs(scrollY - lastScrollYRef.current) > 2) {
        lastScrollYRef.current = scrollY;

        if (isTypingActiveRef.current) {
          isTypingActiveRef.current = false;
          setIsTypingActive(false);
          setDisplayed(SETTLED_TEXT);
        }

        if (resumeTimer) {
          clearTimeout(resumeTimer);
        }
        resumeTimer = setTimeout(() => {
          resumeTimer = null;
          if (window.scrollY < (window.innerHeight || 1) * 1.45) {
            isTypingActiveRef.current = true;
            setIsTypingActive(true);
          }
        }, 650);
      }

      const riseProgress = Math.min(1, Math.max(0, scrollY / (vh * 0.9)));

      if (headlineRef.current) {
        const togetherProgress =
          riseProgress <= 0.25
            ? 0
            : 1 - Math.pow((1 - riseProgress) / 0.75, 3);
        const liftPx = -togetherProgress * 0.19 * vh;

        headlineRef.current.style.transform = `translate3d(0, ${liftPx.toFixed(1)}px, 0)`;
      }

      if (portraitRef.current) {
        const eased = 1 - Math.pow(1 - riseProgress, 3);
        const translateY = (1 - eased) * 105;
        const opacity =
          scrollY <= 2 ? 0 : Math.min(1, Math.max(0, riseProgress * 2.2));
        const tearProgress = Math.min(
          1,
          Math.max(0, (scrollY - vh * 1.15) / vh)
        );
        const scale = 1 - tearProgress * 0.04;

        portraitRef.current.style.transform = `translate3d(0, ${translateY.toFixed(2)}%, 0) scale(${scale.toFixed(4)})`;
        portraitRef.current.style.opacity = opacity.toFixed(3);
      }
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(applyScrollFrame);
    };

    lastScrollYRef.current = window.scrollY;
    applyScrollFrame();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
      if (resumeTimer) clearTimeout(resumeTimer);
    };
  }, []);

  // Typing loop: stops immediately on scroll movement, resumes after pause anywhere in hero
  useEffect(() => {
    if (!isTypingActive) {
      return;
    }

    let cancelled = false;
    let timer: ReturnType<typeof setTimeout> | null = null;
    let phraseIndex = 0;
    let fullText = `${PREFIX}${PHRASES[0]}`;
    let charCount = 0;
    let deleting = false;

    const schedule = (fn: () => void, delay: number) => {
      timer = setTimeout(() => {
        if (!cancelled) fn();
      }, delay);
    };

    const step = () => {
      if (cancelled) return;

      if (!deleting) {
        charCount += 1;
        setDisplayed(fullText.slice(0, charCount));

        if (charCount >= fullText.length) {
          deleting = true;
          schedule(step, 2000);
        } else {
          schedule(step, 75);
        }
      } else {
        charCount -= 1;
        setDisplayed(fullText.slice(0, Math.max(PREFIX.length, charCount)));

        if (charCount <= PREFIX.length) {
          deleting = false;
          phraseIndex = (phraseIndex + 1) % PHRASES.length;
          fullText = `${PREFIX}${PHRASES[phraseIndex]}`;
          charCount = PREFIX.length;
          schedule(step, 320);
        } else {
          schedule(step, 38);
        }
      }
    };

    const resumeFromSettled = hasInitializedRef.current;
    schedule(() => {
      hasInitializedRef.current = true;
      if (resumeFromSettled) {
        charCount = fullText.length;
        deleting = true;
        setDisplayed(SETTLED_TEXT);
        schedule(step, 900);
      } else {
        setDisplayed("");
        schedule(step, 160);
      }
    }, 40);

    return () => {
      cancelled = true;
      if (timer) clearTimeout(timer);
    };
  }, [isTypingActive]);

  const prefixText = displayed.slice(0, PREFIX.length);
  const accentText = displayed.slice(PREFIX.length);
  const showCaret = isTypingActive;

  return (
    <section id="hero" ref={runwayRef} className="relative z-10 h-[315svh]">
      <div className="sticky top-0 h-[100svh] w-full overflow-hidden bg-[#BEB6A7] flex flex-col items-center">
        {/* Static GPU-cached detailed editorial studio backdrop */}
        <Image
          src={heroBg}
          alt="Textured warm taupe cotton-paper and topographic contour background"
          aria-hidden="true"
          fill
          preload
          sizes="100vw"
          className="pointer-events-none object-cover object-center select-none"
        />

        {/* Soft center readability veil & gentle perimeter depth */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 z-0"
          style={{
            backgroundImage:
              "radial-gradient(ellipse 62% 52% at 50% 44%, rgba(190, 182, 167, 0.30), rgba(190, 182, 167, 0.06) 72%, rgba(30, 27, 24, 0.06) 100%)",
          }}
        />

        <div
          ref={headlineRef}
          style={{ transform: "translate3d(0, 0px, 0)" }}
          className="absolute inset-x-0 top-1/2 z-20 px-6 flex justify-center will-change-transform transform-gpu"
        >
          <h1 className="-translate-y-1/2 min-h-[1.3em] text-center text-3xl sm:text-5xl md:text-[3.5rem] leading-[1.15] tracking-[-0.02em] text-[#1E1B18]">
            <span className="font-light">{prefixText}</span>
            <span className="font-bold">{accentText}</span>
            {showCaret && (
              <span
                aria-hidden="true"
                className="inline-block align-middle ml-1 w-[2.5px] h-[0.95em] bg-[#1E1B18] animate-caret-blink"
              />
            )}
          </h1>
        </div>

        <div
          ref={portraitRef}
          style={{
            transform: "translate3d(0, 105%, 0) scale(1)",
            opacity: 0,
          }}
          className="absolute inset-x-0 bottom-0 z-10 flex justify-center pointer-events-none will-change-transform transform-gpu origin-bottom"
        >
          <Image
            src={headshotNobg}
            alt="Siddhant Shrestha portrait"
            preload
            sizes="(max-width: 768px) 85vw, 680px"
            className="h-[70svh] sm:h-[76svh] max-h-[680px] w-auto object-contain object-bottom select-none drop-shadow-[0_4px_10px_rgba(30,27,24,0.08)]"
          />
        </div>

        {/* <div
          aria-hidden="true"
          className={`pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-1.5 text-xs tracking-wide text-[#575046] transition-opacity duration-300 ${hasScrolled ? "opacity-0" : "opacity-100"
            }`}
        >
          <span>Scroll</span>
          <svg
            viewBox="0 0 16 16"
            fill="none"
            className="h-3.5 w-3.5 animate-bounce"
          >
            <path
              d="M8 3v10m0 0-3.5-3.5M8 13l3.5-3.5"
              stroke="currentColor"
              strokeWidth="1.4"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div> */}
      </div>
    </section>
  );
}
