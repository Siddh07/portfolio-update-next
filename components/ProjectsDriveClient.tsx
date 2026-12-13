"use client";

import Image from "next/image";
import Link from "next/link";
import { useMemo, useState, useSyncExternalStore } from "react";
import {
  ALL_PROJECTS,
  SELECTED_PROJECTS,
  type ProjectItem,
} from "@/lib/projects";
import avatarImg from "@/public/Images/Headshot-avatar.webp";
import DriveProjectInspector, {
  LANGUAGE_STYLES,
} from "@/components/DriveProjectInspector";

type SidebarView = "home" | "all" | "demos" | "recent" | "starred";
type SortOption = "updated" | "name" | "selected";
type LayoutMode = "list" | "grid";

const STORAGE_KEY = "siddhant-portfolio-starred-repos";
const STARS_EVENT = "portfolio-stars-updated";

function subscribeToStars(onStoreChange: () => void): () => void {
  window.addEventListener("storage", onStoreChange);
  window.addEventListener(STARS_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", onStoreChange);
    window.removeEventListener(STARS_EVENT, onStoreChange);
  };
}

function getStarsSnapshot(): string {
  try {
    return window.localStorage.getItem(STORAGE_KEY) ?? "[]";
  } catch {
    return "[]";
  }
}

function getStarsServerSnapshot(): string {
  return "[]";
}

function useStarredRepos() {
  const raw = useSyncExternalStore(
    subscribeToStars,
    getStarsSnapshot,
    getStarsServerSnapshot
  );

  const starredIds = useMemo(() => {
    try {
      const parsed = JSON.parse(raw);
      return Array.isArray(parsed)
        ? new Set<string>(parsed.filter((v): v is string => typeof v === "string"))
        : new Set<string>();
    } catch {
      return new Set<string>();
    }
  }, [raw]);

  const toggleStar = (id: string) => {
    const next = new Set(starredIds);
    if (next.has(id)) {
      next.delete(id);
    } else {
      next.add(id);
    }
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify([...next]));
      window.dispatchEvent(new Event(STARS_EVENT));
    } catch {
      // Ignore storage quota / private-mode errors gracefully
    }
  };

  return { starredIds, toggleStar };
}

function StarButton({
  starred,
  label,
  onToggle,
}: {
  starred: boolean;
  label: string;
  onToggle: () => void;
}) {
  return (
    <button
      type="button"
      onClick={(e) => {
        e.stopPropagation();
        onToggle();
      }}
      aria-label={starred ? `Unstar ${label}` : `Star ${label}`}
      aria-pressed={starred}
      title={starred ? "Saved in browser stars" : "Star repository"}
      className="h-8 w-8 rounded-full inline-flex items-center justify-center hover:bg-[#E1E9F4] transition-colors shrink-0 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#0B57D0]"
    >
      <svg
        viewBox="0 0 20 20"
        fill={starred ? "#F4B400" : "none"}
        stroke={starred ? "#F4B400" : "#5F6368"}
        strokeWidth="1.5"
        className="h-4 w-4"
      >
        <path d="M10 2.5l2.32 4.7 5.18.75-3.75 3.66.89 5.16L10 14.33l-4.64 2.44.89-5.16L2.5 7.95l5.18-.75L10 2.5z" />
      </svg>
    </button>
  );
}

const LANGUAGE_ORDER: ProjectItem["language"][] = [
  "TypeScript",
  "JavaScript",
  "Python",
  "Vue",
  "PHP",
  "CSS",
];

export default function ProjectsDriveClient() {
  const { starredIds, toggleStar } = useStarredRepos();

  const [activeView, setActiveView] = useState<SidebarView>("home");
  const [searchQuery, setSearchQuery] = useState("");
  const [languageFilter, setLanguageFilter] = useState<string>("all");
  const [onlyLiveDemos, setOnlyLiveDemos] = useState(false);
  const [sortBy, setSortBy] = useState<SortOption>("updated");
  const [layoutMode, setLayoutMode] = useState<LayoutMode>("list");
  const [foldersOpen, setFoldersOpen] = useState(true);
  const [filesOpen, setFilesOpen] = useState(true);
  const [selectedId, setSelectedId] = useState<string>(SELECTED_PROJECTS[0].id);
  const [inspectorOpen, setInspectorOpen] = useState(true);

  const languageStats = useMemo(() => {
    const counts = new Map<ProjectItem["language"], number>();
    for (const project of ALL_PROJECTS) {
      counts.set(project.language, (counts.get(project.language) ?? 0) + 1);
    }
    return LANGUAGE_ORDER.map((lang) => ({
      lang,
      count: counts.get(lang) ?? 0,
      pct: ((counts.get(lang) ?? 0) / ALL_PROJECTS.length) * 100,
    })).filter((entry) => entry.count > 0);
  }, []);

  const matchesFilters = useMemo(() => {
    const q = searchQuery.trim().toLowerCase();
    return (project: ProjectItem) => {
      if (languageFilter !== "all" && project.language !== languageFilter) {
        return false;
      }
      if (onlyLiveDemos && !project.demoUrl) {
        return false;
      }
      if (!q) return true;
      return (
        project.name.toLowerCase().includes(q) ||
        project.repoName.toLowerCase().includes(q) ||
        project.description.toLowerCase().includes(q) ||
        project.language.toLowerCase().includes(q) ||
        project.stack.some((s) => s.toLowerCase().includes(q))
      );
    };
  }, [searchQuery, languageFilter, onlyLiveDemos]);

  const filteredSelectedFolders = useMemo(
    () => SELECTED_PROJECTS.filter(matchesFilters),
    [matchesFilters]
  );

  const filteredRepos = useMemo(() => {
    let list = ALL_PROJECTS.filter(matchesFilters);

    if (activeView === "demos") {
      list = list.filter((p) => Boolean(p.demoUrl));
    } else if (activeView === "starred") {
      list = list.filter((p) => starredIds.has(p.id));
    }

    const sorted = [...list];
    if (sortBy === "name") {
      sorted.sort((a, b) => a.name.localeCompare(b.name));
    } else if (sortBy === "selected") {
      sorted.sort((a, b) => Number(b.selected) - Number(a.selected));
    } else {
      sorted.sort((a, b) => b.updatedAt.localeCompare(a.updatedAt));
    }
    return sorted;
  }, [activeView, matchesFilters, sortBy, starredIds]);

  const inspectedProject = useMemo(
    () => ALL_PROJECTS.find((p) => p.id === selectedId) ?? ALL_PROJECTS[0],
    [selectedId]
  );

  const hasActiveFilters =
    searchQuery.trim() !== "" || languageFilter !== "all" || onlyLiveDemos;

  const resetFilters = () => {
    setSearchQuery("");
    setLanguageFilter("all");
    setOnlyLiveDemos(false);
    setSortBy("updated");
  };

  const liveDemoCount = useMemo(
    () => ALL_PROJECTS.filter((p) => Boolean(p.demoUrl)).length,
    []
  );

  const sidebarItems: {
    id: SidebarView;
    label: string;
    badge?: number;
    icon: React.ReactNode;
  }[] = [
    {
      id: "home",
      label: "Home",
      icon: (
        <svg viewBox="0 0 20 20" fill="currentColor" className="h-4 w-4">
          <path d="M10.7 2.29a1 1 0 0 0-1.4 0l-6.5 6.2A1 1 0 0 0 3.5 10.2H5v6.3a1 1 0 0 0 1 1h3.25v-4.5h1.5v4.5H14a1 1 0 0 0 1-1v-6.3h1.5a1 1 0 0 0 .7-1.71l-6.5-6.2Z" />
        </svg>
      ),
    },
    {
      id: "all",
      label: "All Projects",
      badge: ALL_PROJECTS.length,
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
          <path d="M3 5.5A1.5 1.5 0 0 1 4.5 4h3.3l1.4 1.6H15.5A1.5 1.5 0 0 1 17 7.1v7.4A1.5 1.5 0 0 1 15.5 16h-11A1.5 1.5 0 0 1 3 14.5v-9Z" />
        </svg>
      ),
    },
    {
      id: "demos",
      label: "Live Demos",
      badge: liveDemoCount,
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
          <circle cx="10" cy="10" r="7" />
          <path d="M3.5 10h13M10 3a10 10 0 0 1 0 14M10 3a10 10 0 0 0 0 14" />
        </svg>
      ),
    },
    {
      id: "recent",
      label: "Recent",
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
          <circle cx="10" cy="10" r="7" />
          <path d="M10 6v4.2l2.8 1.6" strokeLinecap="round" />
        </svg>
      ),
    },
    {
      id: "starred",
      label: "Starred",
      badge: starredIds.size,
      icon: (
        <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-4 w-4">
          <path d="M10 2.5l2.32 4.7 5.18.75-3.75 3.66.89 5.16L10 14.33l-4.64 2.44.89-5.16L2.5 7.95l5.18-.75L10 2.5z" />
        </svg>
      ),
    },
  ];

  const sectionTitle =
    activeView === "starred"
      ? "Starred Repositories"
      : activeView === "demos"
      ? "Live Deployed Projects"
      : activeView === "recent"
      ? "Recently Updated"
      : "All Repositories";

  return (
    <div className="min-h-screen bg-[#F8FAFD] text-[#1F1F1F] flex flex-col lg:flex-row p-3 sm:p-4 gap-4">
      {/* Left Google Drive-style Sidebar */}
      <aside className="w-full lg:w-[244px] shrink-0 flex flex-col gap-4">
        <div className="flex items-center justify-between gap-3">
          <Link
            href="/"
            className="bg-white hover:bg-[#EDF2FA] text-[#1F1F1F] rounded-2xl px-4 py-3 shadow-[0_1px_3px_rgba(0,0,0,0.16),0_1px_2px_rgba(0,0,0,0.08)] inline-flex items-center gap-2.5 text-sm font-medium transition-colors"
          >
            <svg viewBox="0 0 16 16" fill="none" className="h-4 w-4">
              <path
                d="M12.5 8h-9m0 0L7 4.5M3.5 8 7 11.5"
                stroke="currentColor"
                strokeWidth="1.5"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
            <span>Back to Portfolio</span>
          </Link>
        </div>

        <nav aria-label="Projects Drive Navigation">
          <ul className="flex lg:flex-col gap-1 overflow-x-auto pb-1 lg:pb-0">
            {sidebarItems.map((item) => {
              const isActive = activeView === item.id;
              return (
                <li key={item.id} className="shrink-0">
                  <button
                    type="button"
                    onClick={() => {
                      setActiveView(item.id);
                      if (item.id === "recent") setSortBy("updated");
                    }}
                    className={`w-full flex items-center justify-between gap-3 rounded-full px-4 py-2 text-[13px] transition-colors ${
                      isActive
                        ? "bg-[#C2E7FF] text-[#001D35] font-medium"
                        : "text-[#444746] hover:bg-[#E9EEF6]"
                    }`}
                  >
                    <span className="flex items-center gap-3 whitespace-nowrap">
                      {item.icon}
                      <span>{item.label}</span>
                    </span>
                    {typeof item.badge === "number" && (
                      <span
                        className={`text-[11px] tabular-nums px-1.5 py-0.5 rounded-full ${
                          isActive
                            ? "bg-white/60 text-[#001D35]"
                            : "text-[#5F6368]"
                        }`}
                      >
                        {item.badge}
                      </span>
                    )}
                  </button>
                </li>
              );
            })}
          </ul>
        </nav>

        {/* Stripped-down Drive Storage equivalent: Languages Breakdown */}
        <div className="hidden lg:flex flex-col gap-3 rounded-2xl bg-white/80 border border-[#E6EAF0] p-4 mt-1">
          <div className="flex items-center justify-between text-xs font-medium text-[#444746]">
            <span>Languages</span>
            <span className="text-[#5F6368] tabular-nums">
              {ALL_PROJECTS.length} repos
            </span>
          </div>

          <div
            aria-hidden="true"
            className="h-1.5 w-full rounded-full bg-[#E1E3E1] overflow-hidden flex"
          >
            {languageStats.map((entry) => (
              <div
                key={entry.lang}
                style={{ width: `${entry.pct}%` }}
                className={LANGUAGE_STYLES[entry.lang].bar}
              />
            ))}
          </div>

          <div className="flex flex-wrap gap-1.5">
            {languageStats.map((entry) => {
              const active = languageFilter === entry.lang;
              return (
                <button
                  key={entry.lang}
                  type="button"
                  onClick={() =>
                    setLanguageFilter(active ? "all" : entry.lang)
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11px] transition-colors ${
                    active
                      ? "bg-[#C2E7FF] text-[#001D35] font-medium"
                      : "bg-[#F0F4F9] text-[#444746] hover:bg-[#E1E9F4]"
                  }`}
                >
                  <span
                    className={`h-2 w-2 rounded-full ${LANGUAGE_STYLES[entry.lang].bar}`}
                  />
                  <span>
                    {entry.lang} ({entry.count})
                  </span>
                </button>
              );
            })}
          </div>

          <div className="mt-1 flex flex-col gap-2">
            <a
              href="https://github.com/siddh07"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center rounded-full border border-[#747775]/40 hover:bg-[#EDF2FA] px-3 py-1.5 text-xs font-medium text-[#0B57D0] transition-colors"
            >
              github.com/siddh07 ↗
            </a>
            <Link
              href="/resume"
              className="inline-flex items-center justify-center rounded-full bg-[#C2E7FF] hover:bg-[#A8DAFA] px-3 py-1.5 text-xs font-medium text-[#001D35] transition-colors"
            >
              Resume
            </Link>
          </div>
        </div>
      </aside>

      {/* Main White Rounded Drive Container */}
      <main className="flex-1 min-w-0 bg-white rounded-2xl border border-[#E6EAF0] px-4 sm:px-8 py-6 flex flex-col">
        <div className="relative flex items-center justify-center">
          <h1 className="text-xl sm:text-2xl font-normal text-[#1F1F1F]">
            Welcome to Projects
          </h1>

          <button
            type="button"
            onClick={() => setInspectorOpen((open) => !open)}
            aria-label="Toggle project details"
            aria-pressed={inspectorOpen}
            title="View details"
            className={`absolute right-0 h-9 w-9 rounded-full inline-flex items-center justify-center transition-colors ${
              inspectorOpen
                ? "bg-[#C2E7FF] text-[#001D35]"
                : "text-[#444746] hover:bg-[#F0F4F9]"
            }`}
          >
            <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" strokeWidth="1.5" className="h-5 w-5">
              <circle cx="10" cy="10" r="7.5" />
              <path d="M10 9v5M10 6.25h.01" strokeLinecap="round" />
            </svg>
          </button>
        </div>

        {/* Centered Google Drive Search Pill */}
        <div className="mt-5 max-w-2xl w-full mx-auto bg-[#E9EEF6] focus-within:bg-white focus-within:shadow-[0_1px_6px_rgba(0,0,0,0.16)] rounded-full px-4 py-2.5 flex items-center gap-3 transition-all">
          <svg
            aria-hidden="true"
            viewBox="0 0 20 20"
            fill="none"
            stroke="#444746"
            strokeWidth="1.6"
            className="h-4 w-4 shrink-0"
          >
            <circle cx="8.75" cy="8.75" r="5.5" />
            <path d="m13 13 3.75 3.75" strokeLinecap="round" />
          </svg>
          <input
            type="search"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search in Projects"
            aria-label="Search in Projects"
            className="w-full bg-transparent text-sm text-[#1F1F1F] placeholder:text-[#444746] focus:outline-none"
          />
          {searchQuery && (
            <button
              type="button"
              onClick={() => setSearchQuery("")}
              aria-label="Clear search"
              className="text-xs text-[#5F6368] hover:text-[#1F1F1F] px-1"
            >
              ✕
            </button>
          )}
        </div>

        {/* Filter Chips Bar */}
        <div className="mt-4 flex flex-wrap items-center justify-center gap-2">
          <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#747775]/40 bg-white px-3 py-1.5 text-xs font-medium text-[#444746] hover:bg-[#F0F4F9] cursor-pointer">
            <span className="text-[#5F6368]">Language:</span>
            <select
              value={languageFilter}
              onChange={(e) => setLanguageFilter(e.target.value)}
              aria-label="Filter by language"
              className="bg-transparent text-[#1F1F1F] focus:outline-none cursor-pointer"
            >
              <option value="all">All</option>
              {languageStats.map((entry) => (
                <option key={entry.lang} value={entry.lang}>
                  {entry.lang}
                </option>
              ))}
            </select>
          </label>

          <button
            type="button"
            onClick={() => setOnlyLiveDemos((v) => !v)}
            className={`rounded-lg px-3 py-1.5 text-xs font-medium border transition-colors ${
              onlyLiveDemos
                ? "bg-[#C2E7FF] border-transparent text-[#001D35]"
                : "bg-white border-[#747775]/40 text-[#444746] hover:bg-[#F0F4F9]"
            }`}
          >
            Live Demos
          </button>

          <label className="inline-flex items-center gap-1.5 rounded-lg border border-[#747775]/40 bg-white px-3 py-1.5 text-xs font-medium text-[#444746] hover:bg-[#F0F4F9] cursor-pointer">
            <span className="text-[#5F6368]">Sort:</span>
            <select
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              aria-label="Sort repositories"
              className="bg-transparent text-[#1F1F1F] focus:outline-none cursor-pointer"
            >
              <option value="updated">Recently updated</option>
              <option value="name">Name (A–Z)</option>
              <option value="selected">Selected first</option>
            </select>
          </label>

          {hasActiveFilters && (
            <button
              type="button"
              onClick={resetFilters}
              className="rounded-lg px-3 py-1.5 text-xs font-medium text-[#0B57D0] hover:bg-[#E8F0FE] transition-colors"
            >
              Reset filters
            </button>
          )}
        </div>

        {/* Selected Projects Folder Section (replaces "Suggested folders") */}
        {activeView === "home" && filteredSelectedFolders.length > 0 && (
          <section className="mt-7">
            <button
              type="button"
              onClick={() => setFoldersOpen((o) => !o)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1F1F1F] hover:bg-[#F0F4F9] rounded-lg px-2 py-1 -ml-2 transition-colors"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className={`h-3.5 w-3.5 transition-transform ${
                  foldersOpen ? "rotate-0" : "-rotate-90"
                }`}
              >
                <path
                  d="m4 6 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>Selected Projects</span>
            </button>

            {foldersOpen && (
              <div className="mt-3 grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-3">
                {filteredSelectedFolders.map((project) => {
                  const isSelected = selectedId === project.id && inspectorOpen;
                  const isStarred = starredIds.has(project.id);
                  return (
                    <div
                      key={project.id}
                      onClick={() => {
                        setSelectedId(project.id);
                        setInspectorOpen(true);
                      }}
                      className={`rounded-xl px-4 py-3 flex items-center justify-between gap-2 cursor-pointer transition-colors ${
                        isSelected
                          ? "bg-[#E8F0FE] ring-1 ring-[#0B57D0]"
                          : "bg-[#F0F4F9] hover:bg-[#E1E9F4]"
                      }`}
                    >
                      <div className="flex items-center gap-3 min-w-0">
                        <svg
                          aria-hidden="true"
                          viewBox="0 0 24 24"
                          fill="#444746"
                          className="h-5 w-5 shrink-0"
                        >
                          <path d="M10 4H4c-1.1 0-1.99.9-1.99 2L2 18c0 1.1.9 2 2 2h16c1.1 0 2-.9 2-2V8c0-1.1-.9-2-2-2h-8l-2-2z" />
                        </svg>
                        <div className="min-w-0">
                          <p className="text-[13px] font-medium text-[#1F1F1F] truncate">
                            {project.name}
                          </p>
                          <p className="text-[11px] text-[#5F6368] truncate">
                            in Selected Projects • {project.language}
                          </p>
                        </div>
                      </div>

                      <div className="flex items-center shrink-0">
                        <StarButton
                          starred={isStarred}
                          label={project.name}
                          onToggle={() => toggleStar(project.id)}
                        />
                        <a
                          href={project.repoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          onClick={(e) => e.stopPropagation()}
                          aria-label={`Open ${project.name} on GitHub`}
                          title="Open on GitHub"
                          className="h-8 w-8 rounded-full inline-flex items-center justify-center text-[#5F6368] hover:bg-[#D3E3FD] hover:text-[#1F1F1F] transition-colors"
                        >
                          <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                            <path
                              d="M5 11 11 5M6 5h5v5"
                              stroke="currentColor"
                              strokeWidth="1.4"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        </a>
                      </div>
                    </div>
                  );
                })}
              </div>
            )}
          </section>
        )}

        {/* Repositories Section (replaces "Suggested files") */}
        <section className="mt-7 flex-1 flex flex-col">
          <div className="flex items-center justify-between gap-3">
            <button
              type="button"
              onClick={() => setFilesOpen((o) => !o)}
              className="inline-flex items-center gap-2 text-sm font-medium text-[#1F1F1F] hover:bg-[#F0F4F9] rounded-lg px-2 py-1 -ml-2 transition-colors"
            >
              <svg
                viewBox="0 0 16 16"
                fill="none"
                className={`h-3.5 w-3.5 transition-transform ${
                  filesOpen ? "rotate-0" : "-rotate-90"
                }`}
              >
                <path
                  d="m4 6 4 4 4-4"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
              <span>{sectionTitle}</span>
              <span className="text-xs font-normal text-[#5F6368]">
                ({filteredRepos.length})
              </span>
            </button>

            {/* Google Drive List / Grid Toggle Pill */}
            <div
              role="group"
              aria-label="Layout view"
              className="inline-flex items-center rounded-full border border-[#747775]/50 overflow-hidden"
            >
              <button
                type="button"
                onClick={() => setLayoutMode("list")}
                aria-label="List view"
                aria-pressed={layoutMode === "list"}
                className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs transition-colors ${
                  layoutMode === "list"
                    ? "bg-[#C2E7FF] text-[#001D35]"
                    : "bg-white text-[#444746] hover:bg-[#F0F4F9]"
                }`}
              >
                {layoutMode === "list" && (
                  <svg viewBox="0 0 14 14" fill="none" className="h-3.5 w-3.5">
                    <path
                      d="m2.5 7.2 2.8 2.8L11.5 3.8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                  <path
                    d="M3 4.5h10M3 8h10M3 11.5h10"
                    stroke="currentColor"
                    strokeWidth="1.4"
                    strokeLinecap="round"
                  />
                </svg>
              </button>

              <button
                type="button"
                onClick={() => setLayoutMode("grid")}
                aria-label="Grid view"
                aria-pressed={layoutMode === "grid"}
                className={`inline-flex items-center gap-1 px-3 py-1.5 text-xs border-l border-[#747775]/40 transition-colors ${
                  layoutMode === "grid"
                    ? "bg-[#C2E7FF] text-[#001D35]"
                    : "bg-white text-[#444746] hover:bg-[#F0F4F9]"
                }`}
              >
                {layoutMode === "grid" && (
                  <svg viewBox="0 0 14 14" fill="none" className="h-3.5 w-3.5">
                    <path
                      d="m2.5 7.2 2.8 2.8L11.5 3.8"
                      stroke="currentColor"
                      strokeWidth="1.6"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                )}
                <svg viewBox="0 0 16 16" fill="none" className="h-3.5 w-3.5">
                  <rect x="2.5" y="2.5" width="4.5" height="4.5" rx="0.8" stroke="currentColor" strokeWidth="1.3" />
                  <rect x="9" y="2.5" width="4.5" height="4.5" rx="0.8" stroke="currentColor" strokeWidth="1.3" />
                  <rect x="2.5" y="9" width="4.5" height="4.5" rx="0.8" stroke="currentColor" strokeWidth="1.3" />
                  <rect x="9" y="9" width="4.5" height="4.5" rx="0.8" stroke="currentColor" strokeWidth="1.3" />
                </svg>
              </button>
            </div>
          </div>

          {filesOpen && (
            <div className="mt-3 flex-1">
              {filteredRepos.length === 0 ? (
                <div className="rounded-2xl border border-dashed border-[#DADCE0] py-16 px-6 text-center">
                  <p className="text-sm font-medium text-[#1F1F1F]">
                    {activeView === "starred"
                      ? "No starred repositories yet"
                      : "No repositories match your filters"}
                  </p>
                  <p className="mt-1.5 text-xs text-[#5F6368] max-w-md mx-auto">
                    {activeView === "starred"
                      ? "Click the star icon on any project folder or repository row to save it locally in this browser."
                      : "Try clearing your search query or switching language filters."}
                  </p>
                  {activeView === "starred" ? (
                    <button
                      type="button"
                      onClick={() => setActiveView("home")}
                      className="mt-4 rounded-full bg-[#C2E7FF] text-[#001D35] px-4 py-1.5 text-xs font-medium hover:bg-[#A8DAFA] transition-colors"
                    >
                      Browse all projects
                    </button>
                  ) : (
                    <button
                      type="button"
                      onClick={resetFilters}
                      className="mt-4 rounded-full bg-[#C2E7FF] text-[#001D35] px-4 py-1.5 text-xs font-medium hover:bg-[#A8DAFA] transition-colors"
                    >
                      Reset filters
                    </button>
                  )}
                </div>
              ) : layoutMode === "list" ? (
                <div className="overflow-x-auto">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-[#E1E3E1] text-xs font-medium text-[#444746]">
                        <th className="py-2.5 pl-3 pr-4 font-medium">Name</th>
                        <th className="py-2.5 px-3 font-medium hidden md:table-cell">
                          Language &amp; Updated
                        </th>
                        <th className="py-2.5 px-3 font-medium hidden sm:table-cell">
                          Owner
                        </th>
                        <th className="py-2.5 px-3 font-medium">Links</th>
                        <th className="py-2.5 pl-2 pr-3 text-right font-medium">
                          Star
                        </th>
                      </tr>
                    </thead>
                    <tbody>
                      {filteredRepos.map((project) => {
                        const isSelected =
                          selectedId === project.id && inspectorOpen;
                        const isStarred = starredIds.has(project.id);
                        const langStyle = LANGUAGE_STYLES[project.language];

                        return (
                          <tr
                            key={project.id}
                            onClick={() => {
                              setSelectedId(project.id);
                              setInspectorOpen(true);
                            }}
                            className={`border-b border-[#E1E3E1]/80 text-[13px] cursor-pointer transition-colors ${
                              isSelected
                                ? "bg-[#E8F0FE]"
                                : "hover:bg-[#F0F4F9]"
                            }`}
                          >
                            <td className="py-2.5 pl-3 pr-4">
                              <div className="flex items-center gap-3 min-w-0">
                                <span
                                  className={`h-6 w-6 rounded-md inline-flex items-center justify-center text-[10px] font-bold shrink-0 ${langStyle.bg} ${langStyle.text}`}
                                >
                                  {project.language.slice(0, 2).toUpperCase()}
                                </span>
                                <div className="min-w-0">
                                  <div className="flex items-center gap-2">
                                    <span className="font-medium text-[#1F1F1F] truncate">
                                      {project.name}
                                    </span>
                                    {project.selected && (
                                      <span className="hidden xl:inline-flex rounded-full bg-[#E8F0FE] text-[#1967D2] px-2 py-0.5 text-[10px] font-medium">
                                        Selected
                                      </span>
                                    )}
                                  </div>
                                  <p className="text-[11px] text-[#5F6368] md:hidden">
                                    {project.language} • {project.updatedLabel}
                                  </p>
                                </div>
                              </div>
                            </td>

                            <td className="py-2.5 px-3 text-xs text-[#5F6368] hidden md:table-cell whitespace-nowrap">
                              {project.language} • Updated {project.updatedLabel}
                            </td>

                            <td className="py-2.5 px-3 hidden sm:table-cell whitespace-nowrap">
                              <div className="inline-flex items-center gap-2">
                                <Image
                                  src={avatarImg}
                                  alt="Siddh07"
                                  className="h-5 w-5 rounded-full object-cover"
                                />
                                <span className="text-xs text-[#444746]">
                                  Siddh07
                                </span>
                              </div>
                            </td>

                            <td className="py-2.5 px-3 whitespace-nowrap">
                              <div className="inline-flex items-center gap-1.5">
                                <a
                                  href={project.repoUrl}
                                  target="_blank"
                                  rel="noopener noreferrer"
                                  onClick={(e) => e.stopPropagation()}
                                  className="rounded-full bg-[#F0F4F9] hover:bg-[#D3E3FD] px-2.5 py-1 text-[11px] font-medium text-[#1F1F1F] transition-colors"
                                >
                                  GitHub ↗
                                </a>
                                {project.demoUrl && (
                                  <a
                                    href={project.demoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    onClick={(e) => e.stopPropagation()}
                                    className="rounded-full bg-[#C2E7FF] hover:bg-[#A8DAFA] px-2.5 py-1 text-[11px] font-medium text-[#001D35] transition-colors"
                                  >
                                    Demo ↗
                                  </a>
                                )}
                              </div>
                            </td>

                            <td className="py-2.5 pl-2 pr-2 text-right">
                              <StarButton
                                starred={isStarred}
                                label={project.name}
                                onToggle={() => toggleStar(project.id)}
                              />
                            </td>
                          </tr>
                        );
                      })}
                    </tbody>
                  </table>
                </div>
              ) : (
                <div className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-3 gap-4">
                  {filteredRepos.map((project) => {
                    const isSelected =
                      selectedId === project.id && inspectorOpen;
                    const isStarred = starredIds.has(project.id);
                    const langStyle = LANGUAGE_STYLES[project.language];

                    return (
                      <div
                        key={project.id}
                        onClick={() => {
                          setSelectedId(project.id);
                          setInspectorOpen(true);
                        }}
                        className={`rounded-xl p-3 flex flex-col gap-3 cursor-pointer transition-colors ${
                          isSelected
                            ? "bg-[#E8F0FE] ring-1 ring-[#0B57D0]"
                            : "bg-[#F0F4F9] hover:bg-[#E1E9F4]"
                        }`}
                      >
                        <div className="flex items-center justify-between gap-2">
                          <div className="flex items-center gap-2 min-w-0">
                            <span
                              className={`h-6 w-6 rounded-md inline-flex items-center justify-center text-[10px] font-bold shrink-0 ${langStyle.bg} ${langStyle.text}`}
                            >
                              {project.language.slice(0, 2).toUpperCase()}
                            </span>
                            <span className="text-[13px] font-medium text-[#1F1F1F] truncate">
                              {project.name}
                            </span>
                          </div>

                          <StarButton
                            starred={isStarred}
                            label={project.name}
                            onToggle={() => toggleStar(project.id)}
                          />
                        </div>

                        {project.image ? (
                          <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg bg-white border border-[#E1E3E1]">
                            <Image
                              src={project.image}
                              alt={`${project.name} preview`}
                              fill
                              sizes="(max-width: 768px) 90vw, 320px"
                              className="object-cover object-top"
                            />
                          </div>
                        ) : (
                          <div className="aspect-[16/10] w-full rounded-lg bg-white border border-[#E1E3E1] p-4 flex flex-col justify-between">
                            <span
                              className={`self-start rounded-full px-2.5 py-0.5 text-[11px] font-medium ${langStyle.bg} ${langStyle.text}`}
                            >
                              {project.language}
                            </span>
                            <p className="text-xs text-[#444746] line-clamp-3">
                              {project.description}
                            </p>
                          </div>
                        )}

                        <div className="flex items-center justify-between gap-2 text-[11px] text-[#5F6368]">
                          <span>{project.updatedLabel}</span>
                          <div className="inline-flex items-center gap-1.5">
                            <a
                              href={project.repoUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              onClick={(e) => e.stopPropagation()}
                              className="rounded-full bg-white hover:bg-[#D3E3FD] px-2.5 py-1 font-medium text-[#1F1F1F] transition-colors"
                            >
                              GitHub ↗
                            </a>
                            {project.demoUrl && (
                              <a
                                href={project.demoUrl}
                                target="_blank"
                                rel="noopener noreferrer"
                                onClick={(e) => e.stopPropagation()}
                                className="rounded-full bg-[#C2E7FF] hover:bg-[#A8DAFA] px-2.5 py-1 font-medium text-[#001D35] transition-colors"
                              >
                                Demo ↗
                              </a>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </div>
          )}
        </section>
      </main>

      {inspectorOpen && (
        <DriveProjectInspector
          project={inspectedProject}
          isStarred={starredIds.has(inspectedProject.id)}
          onToggleStar={toggleStar}
          onClose={() => setInspectorOpen(false)}
        />
      )}
    </div>
  );
}
