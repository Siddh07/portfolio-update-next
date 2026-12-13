"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef } from "react";
import pageTear from "@/public/Images/page-tear.webp";
import ppPhoto from "@/public/Images/Siddhant_Shrestha_PP_size_photo.webp";

export default function AboutTearSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const tearWrapperRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    let rafId = 0;

    const updateTearPeel = () => {
      rafId = 0;
      if (!sectionRef.current || !tearWrapperRef.current) return;

      const rect = sectionRef.current.getBoundingClientRect();
      const vh = window.innerHeight || 1;
      const tearProgress = Math.min(1, Math.max(0, (vh - rect.top) / vh));
      const offsetY = (1 - tearProgress) * 14;

      tearWrapperRef.current.style.transform = `translate3d(0, ${offsetY.toFixed(1)}px, 0)`;
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateTearPeel);
    };

    updateTearPeel();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  return (
    <section ref={sectionRef} className="relative z-20 -mt-[100svh]">
      {/* Hand-torn paper edge moving upward over the hero */}
      <div
        ref={tearWrapperRef}
        style={{ transform: "translate3d(0, 14px, 0)" }}
        className="relative w-full pointer-events-none select-none will-change-transform transform-gpu"
      >
        <Image
          src={pageTear}
          alt="Hand-torn paper edge divider transitioning to the About Me section"
          aria-hidden="true"
          preload
          sizes="100vw"
          className="block w-full h-auto drop-shadow-[0_-6px_12px_rgba(30,27,24,0.14)]"
        />
      </div>

      {/* Revealed About Me paper sheet */}
      <div
        id="about"
        className="relative z-10 -mt-[2px] bg-white min-h-[100svh] pt-28 sm:pt-36 md:pt-44 pb-32 px-6 sm:px-10"
      >
        <div className="w-full max-w-5xl mx-auto grid grid-cols-1 lg:grid-cols-[minmax(300px,400px)_1fr] gap-12 lg:gap-16 items-start">
          {/* Left Column: Split-color overlapping "About Me" + Rounded Portrait Card */}
          <div className="relative mx-auto w-full max-w-[380px] sm:max-w-[400px] pt-[28px] sm:pt-[34px] lg:sticky lg:top-28">
            <h2 className="absolute top-0 inset-x-0 z-10 pointer-events-none select-none text-center font-extrabold tracking-[-0.03em] leading-[0.85] text-[3.5rem] sm:text-[4.35rem] text-[#BEB6A7] whitespace-nowrap">
              About Me
            </h2>

            <div className="relative z-20 rounded-[20px] bg-[#BEB6A7] overflow-hidden shadow-[0_14px_34px_rgba(30,27,24,0.08)]">
              <span
                aria-hidden="true"
                className="absolute -top-[28px] sm:-top-[34px] inset-x-0 z-20 pointer-events-none select-none text-center font-extrabold tracking-[-0.03em] leading-[0.85] text-[3.5rem] sm:text-[4.35rem] text-white whitespace-nowrap"
              >
                About Me
              </span>

              <div className="relative z-10 pt-10 sm:pt-12 flex justify-center items-end">
                <Image
                  src={ppPhoto}
                  alt="Siddhant Shrestha"
                  sizes="(max-width: 1024px) 90vw, 400px"
                  className="block w-full h-auto rounded-b-[20px] object-contain object-bottom select-none"
                />
              </div>
            </div>
          </div>

          {/* Right Column: About Siddhant Shrestha Bio & Credentials */}
          <div>
            <h3 className="text-2xl sm:text-3xl font-semibold tracking-[-0.02em] text-[#9C9383]">
              About Me
            </h3>
            <div className="mt-6 space-y-4 text-[15px] sm:text-base leading-7 text-[#6E675C]">
              <p>
                Hi, I&apos;m Siddhant Shrestha. I&apos;m a Full-Stack Developer based in Kathmandu, Nepal.
                I enjoy working on web applications, building useful tools.
              </p>
              <p>
                I hold a B.Sc. in IT from Herald College Kathmandu (University of Wolverhampton) and am currently pursuing an M.Sc. in Information Technology at NCIT.
                Outside of development, I&apos;m always curious about new technologies and enjoy exploring different ideas.
              </p>
              <p>
                Outside of development, I&apos;m always curious about new technologies and enjoy exploring different ideas.
                There&apos;s always something new to learn, and that&apos;s probably one of the things I enjoy most about working in tech.
              </p>
            </div>

            <div className="mt-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-xl border border-[#EAE5DC] bg-[#FAF8F4] px-4 py-3">
                <p className="text-xs font-medium text-[#9C9383]">
                  Production Experience
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#2E2A25]">
                  Full-Stack Software Developer
                </p>
              </div>
              <div className="rounded-xl border border-[#EAE5DC] bg-[#FAF8F4] px-4 py-3">
                <p className="text-xs font-medium text-[#9C9383]">
                  Academic Credentials
                </p>
                <p className="mt-0.5 text-sm font-semibold text-[#2E2A25]">
                  M.Sc. IT (NCIT) &amp; B.Sc. IT (WLV)
                </p>
              </div>
            </div>

            <div className="mt-7">
              <Link
                href="/resume"
                className="inline-flex items-center gap-2 rounded-full bg-[#26221E] hover:bg-[#3A342E] text-[#F5F2EC] px-5 py-2.5 text-sm font-medium transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#BEB6A7]"
              >
                <svg
                  aria-hidden="true"
                  viewBox="0 0 16 16"
                  fill="none"
                  className="h-4 w-4 shrink-0"
                >
                  <path
                    d="M4.25 2.25h5.19c.33 0 .65.13.88.37l1.81 1.81c.24.23.37.55.37.88v8.44a1 1 0 0 1-1 1h-7.25a1 1 0 0 1-1-1V3.25a1 1 0 0 1 1-1Z"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinejoin="round"
                  />
                  <path
                    d="M5.75 7.5h4.5M5.75 10h3.25"
                    stroke="currentColor"
                    strokeWidth="1.25"
                    strokeLinecap="round"
                  />
                </svg>
                <span>Resume</span>
                <svg
                  aria-hidden="true"
                  viewBox="0 0 12 12"
                  fill="none"
                  className="h-3 w-3 shrink-0 opacity-80"
                >
                  <path
                    d="M3.5 8.5 8.5 3.5M4.5 3.5h4v4"
                    stroke="currentColor"
                    strokeWidth="1.35"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        {/* Core Engineering Focus Strip */}
        <div className="w-full max-w-5xl mx-auto mt-16 sm:mt-24 pt-12 border-t border-[#ECE7DF]">
        </div>
      </div>
    </section>
  );
}
