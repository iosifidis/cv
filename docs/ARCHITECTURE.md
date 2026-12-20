# System Architecture & Data Contract

## 1. Tech Stack
- **Framework:** Astro 5.x (Static Site Generation - SSG)
- **Styling:** Tailwind CSS 4.x + `@media print` rules
- **Schema Validation:** Zod (μέσω TypeScript script / Astro build-time validation)
- **PDF Engine (CI):** Playwright (Chromium) σε Node.js script (`scripts/generate-pdf.mjs`)
- **Hosting & CI/CD:** GitHub Actions → GitHub Pages

## 2. Folder Structure
```text
.
├── .github/workflows/deploy.yml   # Build, Validate, Generate PDF, Deploy GH Pages
├── docs/
│   ├── SPEC.md
│   ├── ARCHITECTURE.md
│   ├── TICKETS.md
│   └── mockups/                   # Stitch HTML/PNG references (Phase 2)
├── scripts/
│   ├── validate-resume.mjs        # Zod schema check για το resume.json
│   └── generate-pdf.mjs           # Playwright export από το dist/index.html
├── src/
│   ├── components/
│   │   ├── Header.astro           # Name, Contact, Socials, Action bar (Theme/Print/PDF)
│   │   ├── Section.astro          # Semantic <section> wrapper με print rules
│   │   ├── ExperienceItem.astro   # Work / Volunteer item με role filtering
│   │   └── ThemeToggle.astro      # Lightweight dark/light switch (print:hidden)
│   ├── data/
│   │   ├── en/resume.json         # Single Source of Truth (EN)
│   │   └── el/resume.json         # Placeholder / future (EL)
│   ├── layouts/
│   │   └── BaseLayout.astro       # HTML shell, SEO, JSON-LD, Theme init
│   ├── lib/
│   │   ├── schema.ts              # Zod schema (JSON Resume + x_roles)
│   │   └── resume.ts              # Loader & role filter helpers
│   ├── pages/
│   │   ├── index.astro            # Full English CV
│   │   └── roles/[role].astro     # Dynamic static routes (π.χ. /roles/sre)
│   └── styles/
│       └── global.css             # Tailwind + print.css rules
├── AGENTS.md
├── astro.config.mjs
└── package.json