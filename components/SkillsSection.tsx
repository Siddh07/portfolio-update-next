const COMPETENCY_GROUPS = [
  {
    title: "Frontend Systems & Architecture",
    subtitle:
      "Component architecture, responsive rendering, state machines, and performant web interfaces.",
    items: [
      {
        name: "React 19 / 18",
        detail: "Component models, custom hooks, transitions",
      },
      {
        name: "Next.js (App Router)",
        detail: "SSR, SSG, Server Components, Turbopack",
      },
      {
        name: "TypeScript",
        detail: "Strict typing, generic contracts, interfaces",
      },
      {
        name: "Tailwind CSS v4",
        detail: "Utility architecture, design tokens, modern responsive UI",
      },
      {
        name: "JavaScript (ES6+)",
        detail: "Asynchronous event loops, DOM manipulation",
      },
      {
        name: "HTML5 & Accessible CSS",
        detail: "WCAG compliance, semantic landmarks, flex/grid",
      },
      {
        name: "Vue.js",
        detail: "Reactivity, single-file components",
      },
    ],
  },
  {
    title: "Backend Services & APIs",
    subtitle:
      "REST API engineering, database schema architecture, and server-side business logic.",
    items: [
      {
        name: "Node.js & Express",
        detail: "RESTful routing, middleware, CRUD APIs",
      },
      {
        name: "Nest.js",
        detail: "Modular controllers, dependency injection",
      },
      {
        name: "Python",
        detail: "Scripting, backend utilities, data manipulation",
      },
      {
        name: "Laravel & PHP",
        detail: "MVC architectures, database migrations",
      },
      {
        name: "MySQL & Relational SQL",
        detail: "Schema design, indexing, relational joins",
      },
      {
        name: "REST APIs & Ingestion",
        detail: "Contract design, error handling, rate limiting",
      },
    ],
  },
  {
    title: "Data Analysis & Computer Vision",
    subtitle:
      "Exploratory data pipelines, algorithmic image processing, and analytical modeling.",
    items: [
      {
        name: "Image Processing & CV",
        detail: "Feature classification, labeling analysis",
      },
      {
        name: "Data Analysis (Pandas)",
        detail: "Data cleaning, feature transformation, aggregation",
      },
      {
        name: "Data Visualization",
        detail: "Insight dashboards, metric charts",
      },
      {
        name: "AWS S3 Cloud Storage",
        detail: "Bucket policy, media asset storage",
      },
    ],
  },
  {
    title: "Tooling & Engineering Workflows",
    subtitle:
      "Version control, developer ergonomics, interface prototyping, and deployment pipelines.",
    items: [
      {
        name: "Git & GitHub",
        detail: "Branching strategies, PR reviews, versioning",
      },
      {
        name: "Figma",
        detail: "Interface wireframing, component tokens",
      },
      {
        name: "VS Code & CLI Tools",
        detail: "Integrated debugging, PowerShell, Bash",
      },
      {
        name: "Adobe Illustrator & Canva",
        detail: "Vector assets, visual documentation",
      },
    ],
  },
] as const;

export default function SkillsSection() {
  return (
    <section
      id="skills"
      className="relative z-20 bg-[#F7F6F4] py-24 sm:py-32 px-6 sm:px-10 border-t border-[#ECE7DF]"
    >
      <div className="max-w-6xl mx-auto">
        <div>
          <h2 className="text-4xl sm:text-5xl md:text-[3.25rem] font-semibold tracking-[-0.03em] text-[#1E1B18]">
            Engineering Competencies
          </h2>
          <p className="mt-3 max-w-2xl text-sm sm:text-[15px] leading-relaxed text-[#6E675C]">
            Technical stack and tools applied in production environments,
            architectural design, and academic research.
          </p>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8">
          {COMPETENCY_GROUPS.map((group) => (
            <div
              key={group.title}
              className="rounded-2xl bg-white border border-[#EAE5DC] p-6 sm:p-8 shadow-[0_6px_24px_rgba(30,27,24,0.03)]"
            >
              <h3 className="text-lg sm:text-xl font-semibold text-[#1E1B18]">
                {group.title}
              </h3>
              <p className="mt-1.5 text-sm leading-relaxed text-[#6E675C]">
                {group.subtitle}
              </p>

              <div className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-3">
                {group.items.map((item) => (
                  <div
                    key={item.name}
                    className="rounded-xl bg-[#FAF8F4] border border-[#EFECE6] px-4 py-3"
                  >
                    <p className="text-sm font-semibold text-[#1E1B18]">
                      {item.name}
                    </p>
                    <p className="mt-0.5 text-xs leading-5 text-[#6E675C]">
                      {item.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
