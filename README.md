# Siddhant Shrestha — Portfolio

Personal portfolio website for **Siddhant Shrestha**, a Full-Stack Developer based in Kathmandu, Nepal, built with Next.js 16 (App Router), React 19, TypeScript, and Tailwind CSS v4.

## Overview

The site pairs a warm stone-taupe and dark espresso editorial palette with scroll-choreographed transitions and dedicated routes for exploring all open-source work and a print-ready resume.

### Key Features

- **Interactive Hero & Page-Tear Reveal**: Animated typing headline that pauses on scroll and resumes when idle, a custom cotton-paper and topographic contour backdrop, a scroll-revealed WebP portrait cutout, and a hand-torn paper edge transitioning into the About section.
- **Floating Navigation Bar**: Responsive dark espresso pill navbar with a GPU-composited sliding active section indicator and smooth anchor navigation.
- **About Me**: Overlapping split-color display heading straddling a rounded portrait card alongside bio details, academic credentials, and a direct resume link.
- **Selected Projects & `/projects` Explorer**:
  - Landing showcase highlighting 5 featured projects (*Kanban Board*, *School Template*, *Hridaya Healing*, *Ecommerce*, and *Wedding Invitation*) with hover-synced previews, repository links, and live demos.
  - Dedicated `/projects` route styled as a clean, stripped-down Google Drive interface listing 31 public repositories from `github.com/Siddh07`, complete with search, language/demo/sort filters, List and Grid views, a repository details inspector panel, and `localStorage`-persisted starring.
- **Experience, Education & Competencies**:
  - Tabbed timeline for professional experience, academic degrees (M.Sc. IT at NCIT, B.Sc. (Hons) Computing at Herald College Kathmandu / University of Wolverhampton), and 9 filterable verified certifications across Coursera, HackerRank, and Udemy.
  - Structured engineering competencies covering frontend architecture, backend services and APIs, data analysis/computer vision, and developer tooling.
- **Print-Ready `/resume` Viewer**: Google Sheets-inspired A4 resume viewer with zoom controls (`85%`, `100%`, `115%`) and browser Print / Save as PDF support.
- **Contact & Footer**: One-click copyable email, message composer (`mailto:` draft generator), and a dark espresso footer displaying live Kathmandu (`NPT`) date and time.

## Tech Stack

- **Framework**: Next.js 16 (App Router, Turbopack, Cache Components)
- **UI**: React 19, TypeScript, Tailwind CSS v4
- **Typography**: `Plus Jakarta Sans` via `next/font/google`
- **Assets**: WebP-optimized portraits, backgrounds, and project previews via `next/image`

## Project Structure

```text
├── app/
│   ├── globals.css          # Global theme tokens & keyframes
│   ├── layout.tsx           # Root layout & Plus Jakarta Sans font setup
│   ├── page.tsx             # Landing page sections
│   ├── projects/page.tsx    # Google Drive-style repository explorer
│   └── resume/page.tsx      # Print-ready resume viewer
├── components/
│   ├── Navbar.tsx
│   ├── HeroSection.tsx
│   ├── AboutTearSection.tsx
│   ├── SelectedProjectsSection.tsx
│   ├── ProjectsDriveClient.tsx
│   ├── DriveProjectInspector.tsx
│   ├── ExperienceSection.tsx
│   ├── SkillsSection.tsx
│   ├── ContactSection.tsx
│   ├── ResumeViewerClient.tsx
│   └── Footer.tsx
├── lib/
│   └── projects.ts          # Featured & public GitHub repository dataset
└── public/
    └── Images/              # Optimized WebP portraits, hero & tear assets, project previews
```

## Local Development

Install dependencies and start the development server:

```bash
npm install
npm run dev
```

Open `http://localhost:3000` in your browser.

### Scripts

- `npm run dev` — Start local development server
- `npm run lint` — Run ESLint checks
- `npm run build` — Run production TypeScript & Next.js static build
- `npm run start` — Serve the production build locally

## Contact

- **Email**: [sidd.hant.1793@gmail.com](mailto:sidd.hant.1793@gmail.com)
- **GitHub**: [github.com/Siddh07](https://github.com/Siddh07)
- **LinkedIn**: [linkedin.com/in/siddhant-shrestha-341853198](https://www.linkedin.com/in/siddhant-shrestha-341853198/)

---

Made by [Pujan Joshi](https://pujan-joshi.com.np)
