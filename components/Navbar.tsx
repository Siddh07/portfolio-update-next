"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";

const NAV_ITEMS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Projects", href: "#projects", id: "projects" },
  { label: "Experience", href: "#experience", id: "experience" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Contact", href: "#contact", id: "contact" },
] as const;

export default function Navbar() {
  const [activeId, setActiveId] = useState<string>("");
  const [menuOpen, setMenuOpen] = useState(false);

  const navListRef = useRef<HTMLUListElement>(null);
  const linkRefs = useRef<Record<string, HTMLAnchorElement | null>>({});
  const indicatorRef = useRef<HTMLSpanElement>(null);
  const clickLockUntilRef = useRef<number>(0);

  useEffect(() => {
    let rafId = 0;

    const updateActiveSection = () => {
      rafId = 0;
      if (performance.now() < clickLockUntilRef.current) return;

      const vh = window.innerHeight || 1;
      let current = "";

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const rect = el.getBoundingClientRect();
        if (rect.top <= vh * 0.45 && rect.bottom > vh * 0.15) {
          current = item.id;
        }
      }

      if (
        window.scrollY + vh >= document.documentElement.scrollHeight - 40 &&
        document.getElementById("contact")
      ) {
        current = "contact";
      }

      setActiveId((prev) => (prev === current ? prev : current));
    };

    const onScroll = () => {
      if (rafId !== 0) return;
      rafId = window.requestAnimationFrame(updateActiveSection);
    };

    updateActiveSection();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll, { passive: true });

    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      if (rafId !== 0) window.cancelAnimationFrame(rafId);
    };
  }, []);

  useEffect(() => {
    const syncIndicator = () => {
      const indicator = indicatorRef.current;
      if (!indicator) return;
      if (!activeId) {
        indicator.style.opacity = "0";
        return;
      }
      const listEl = navListRef.current;
      const activeEl = linkRefs.current[activeId];
      if (!listEl || !activeEl) {
        indicator.style.opacity = "0";
        return;
      }

      const listRect = listEl.getBoundingClientRect();
      const elRect = activeEl.getBoundingClientRect();
      const left = elRect.left - listRect.left;
      const width = elRect.width;

      indicator.style.transform = `translate3d(${left.toFixed(1)}px, 0, 0)`;
      indicator.style.width = `${width.toFixed(1)}px`;
      indicator.style.opacity = "1";
    };

    syncIndicator();

    const listEl = navListRef.current;
    const ro =
      typeof ResizeObserver !== "undefined" && listEl
        ? new ResizeObserver(syncIndicator)
        : null;
    if (ro && listEl) ro.observe(listEl);
    window.addEventListener("resize", syncIndicator, { passive: true });

    return () => {
      ro?.disconnect();
      window.removeEventListener("resize", syncIndicator);
    };
  }, [activeId]);

  useEffect(() => {
    if (!menuOpen) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
      }
    };

    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("resize", handleResize, { passive: true });

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("resize", handleResize);
    };
  }, [menuOpen]);

  const handleNavClick = (
    e: React.MouseEvent<HTMLAnchorElement>,
    href: string
  ) => {
    document.body.style.overflow = "";
    setMenuOpen(false);
    if (href === "#hero") {
      e.preventDefault();
      clickLockUntilRef.current = performance.now() + 650;
      setActiveId("");
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    const targetId = href.slice(1);
    const target = document.getElementById(targetId);
    if (target) {
      e.preventDefault();
      clickLockUntilRef.current = performance.now() + 650;
      setActiveId(targetId);
      target.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <>
      <header className="fixed top-4 sm:top-5 left-1/2 -translate-x-1/2 z-50 w-[min(94vw,780px)] transform-gpu">
      <nav
        aria-label="Primary"
        className="flex items-center justify-between gap-2 bg-[#26221E]/95 text-[#F5F2EC] backdrop-blur-md rounded-full border border-white/[0.07] shadow-[0_10px_28px_rgba(30,27,24,0.22)] px-2.5 sm:px-3.5 py-2"
      >
        <a
          href="#hero"
          onClick={(e) => handleNavClick(e, "#hero")}
          className="flex items-center gap-2.5 rounded-full pr-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C79E]/70"
        >
          <Image
            src="/Images/Headshot-avatar.webp"
            alt="Siddhant Shrestha"
            width={34}
            height={34}
            preload
            className="h-8 w-8 rounded-full object-cover ring-1 ring-white/15 shrink-0"
          />
          <span className="flex flex-col text-left">
            <span className="text-xs sm:text-[13px] font-semibold leading-tight text-[#F5F2EC] whitespace-nowrap">
              Siddhant Shrestha
            </span>
            <span className="text-[10px] sm:text-[11px] leading-tight text-[#A9A196] whitespace-nowrap">
              Full-Stack Developer
            </span>
          </span>
        </a>

        <ul
          ref={navListRef}
          className="relative hidden md:flex items-center gap-1"
        >
          <span
            ref={indicatorRef}
            aria-hidden="true"
            style={{
              opacity: 0,
              transform: "translate3d(0px, 0, 0)",
              width: "0px",
            }}
            className="pointer-events-none absolute top-0 bottom-0 left-0 rounded-full bg-white/[0.13] border border-[#E4C79E]/40 shadow-[inset_0_1px_0_rgba(255,255,255,0.12)] transition-[transform,width,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] will-change-[transform,width,opacity]"
          />

          {NAV_ITEMS.map((item) => {
            const isActive = activeId === item.id;
            return (
              <li key={item.id} className="relative z-10">
                <a
                  ref={(el) => {
                    linkRefs.current[item.id] = el;
                  }}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item.href)}
                  className={`block px-3 py-1.5 rounded-full text-xs font-medium transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C79E]/70 ${
                    isActive
                      ? "text-[#F5F2EC]"
                      : "text-[#C8C0B4] hover:text-[#F5F2EC]"
                  }`}
                >
                  {item.label}
                </a>
              </li>
            );
          })}
        </ul>

        <div className="flex items-center gap-1.5">
          <Link
            href="/resume"
            onClick={() => setMenuOpen(false)}
            className="hidden md:inline-flex bg-[#4B3F34] hover:bg-[#5B4C3F] text-[#E4C79E] rounded-full px-3.5 py-1.5 text-xs font-medium items-center gap-1.5 transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C79E]/70"
          >
            <svg
              aria-hidden="true"
              viewBox="0 0 16 16"
              fill="none"
              className="h-3.5 w-3.5 shrink-0"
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
              className="h-2.5 w-2.5 shrink-0 opacity-85"
            >
              <path
                d="M4.5 2.75 7.75 6 4.5 9.25"
                stroke="currentColor"
                strokeWidth="1.35"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </Link>

          <button
            type="button"
            aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
            aria-expanded={menuOpen}
            aria-controls="mobile-nav-overlay"
            onClick={() => setMenuOpen((open) => !open)}
            className="md:hidden inline-flex h-8 w-8 flex-col items-center justify-center gap-[4.5px] rounded-full text-[#C8C0B4] hover:bg-white/10 hover:text-[#F5F2EC] transition-colors focus:outline-none focus-visible:ring-2 focus-visible:ring-[#E4C79E]/70"
          >
            <span
              aria-hidden="true"
              className={`block h-[1.5px] w-4 rounded-full bg-current transition-[transform,opacity] duration-250 ease-out origin-center ${
                menuOpen ? "translate-y-[6px] rotate-45" : ""
              }`}
            />
            <span
              aria-hidden="true"
              className={`block h-[1.5px] w-4 rounded-full bg-current transition-[transform,opacity] duration-200 ease-out ${
                menuOpen ? "opacity-0 scale-x-50" : "opacity-100"
              }`}
            />
            <span
              aria-hidden="true"
              className={`block h-[1.5px] w-4 rounded-full bg-current transition-[transform,opacity] duration-250 ease-out origin-center ${
                menuOpen ? "-translate-y-[6px] -rotate-45" : ""
              }`}
            />
          </button>
        </div>
      </nav>
      </header>

      {/* Full-Screen Mobile Navigation Overlay */}
      <div
        id="mobile-nav-overlay"
        role="dialog"
        aria-modal="true"
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
        className={`fixed inset-0 z-40 md:hidden bg-[#26221E]/[0.97] text-[#F5F2EC] backdrop-blur-xl transition-opacity duration-300 ease-out transform-gpu ${
          menuOpen
            ? "opacity-100 pointer-events-auto"
            : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="h-full w-full flex flex-col justify-between px-7 pt-28 pb-10 overflow-y-auto">
          <div>
            <nav aria-label="Mobile primary">
              <ul className="flex flex-col">
                {NAV_ITEMS.map((item, idx) => {
                  const isActive = activeId === item.id;
                  const num = String(idx + 1).padStart(2, "0");
                  return (
                    <li
                      key={item.id}
                      style={{
                        transitionDelay: menuOpen ? `${idx * 45}ms` : "0ms",
                      }}
                      className={`border-b border-white/[0.08] transition-[transform,opacity] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                        menuOpen
                          ? "translate-y-0 opacity-100"
                          : "translate-y-3.5 opacity-0"
                      }`}
                    >
                      <a
                        href={item.href}
                        tabIndex={menuOpen ? 0 : -1}
                        onClick={(e) => handleNavClick(e, item.href)}
                        className="group flex items-center justify-between py-4 focus:outline-none"
                      >
                        <span className="flex items-baseline gap-4">
                          <span
                            className={`text-xs font-medium tabular-nums transition-colors ${
                              isActive ? "text-[#E4C79E]" : "text-[#8E857A]"
                            }`}
                          >
                            {num}
                          </span>
                          <span
                            className={`text-3xl font-semibold tracking-[-0.025em] transition-colors ${
                              isActive
                                ? "text-[#E4C79E]"
                                : "text-[#F5F2EC] group-hover:text-[#E4C79E]"
                            }`}
                          >
                            {item.label}
                          </span>
                        </span>

                        <span
                          aria-hidden="true"
                          className={`h-2 w-2 rounded-full transition-[transform,opacity] duration-200 ${
                            isActive
                              ? "bg-[#E4C79E] scale-100 opacity-100"
                              : "bg-white/25 scale-75 opacity-0 group-hover:opacity-100"
                          }`}
                        />
                      </a>
                    </li>
                  );
                })}
              </ul>
            </nav>

            <div className="mt-8">
              <Link
                href="/resume"
                tabIndex={menuOpen ? 0 : -1}
                onClick={() => {
                  document.body.style.overflow = "";
                  setMenuOpen(false);
                }}
                className="flex items-center justify-between rounded-2xl bg-[#4B3F34] hover:bg-[#5B4C3F] border border-[#E4C79E]/25 px-5 py-3.5 text-sm font-medium text-[#E4C79E] transition-colors"
              >
                <span>Resume</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>
          </div>

          <div className="pt-8 border-t border-white/[0.08] flex flex-col gap-3">
            <a
              href="mailto:sidd.hant.1793@gmail.com"
              tabIndex={menuOpen ? 0 : -1}
              className="text-sm font-medium text-[#E4C79E] hover:underline w-fit"
            >
              sidd.hant.1793@gmail.com
            </a>
            <div className="flex flex-wrap items-center gap-5 text-xs text-[#A9A196]">
              <a
                href="https://github.com/Siddh07"
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={menuOpen ? 0 : -1}
                className="hover:text-[#F5F2EC] transition-colors"
              >
                GitHub ↗
              </a>
              <a
                href="https://www.linkedin.com/in/siddhant-shrestha-341853198/"
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={menuOpen ? 0 : -1}
                className="hover:text-[#F5F2EC] transition-colors"
              >
                LinkedIn ↗
              </a>
              <a
                href="https://www.instagram.com/siddhant_shrestha_07/"
                target="_blank"
                rel="noopener noreferrer"
                tabIndex={menuOpen ? 0 : -1}
                className="hover:text-[#F5F2EC] transition-colors"
              >
                Instagram ↗
              </a>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
