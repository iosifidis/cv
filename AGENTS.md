# Workspace Agent Rules (AGENTS.md)

## Project Overview
ATS-friendly, SEO-optimized static CV built with **Astro 5**, **Tailwind CSS 4**, and **JSON Resume** schema. Deployed to GitHub Pages via GitHub Actions with automated Playwright PDF generation.

## Strict Conventions
- **Single Source of Truth:** Never hardcode CV text inside `.astro` components. All content MUST come from `src/data/<lang>/resume.json`.
- **ATS First:** Always use semantic HTML5 (`<header>`, `<main>`, `<section>`, `<article>`, `<h1>`-`<h3>`, `<ul>`, `<li>`, `<time>`). Never use HTML `<table>` for layout or render essential text as SVG/images.
- **Print Rules:** `@media print` MUST force light mode (`background: white; color: black;`), hide interactive controls (`.print:hidden`), and preserve clickable links.
- **Zero Unnecessary JS:** Keep client-side JavaScript strictly limited to the Light/Dark theme toggle.
- **Validation & Secrets:** No hardcoded personal secrets or tokens. Every change to `src/data/` or `src/lib/` MUST be verified with `npm run validate` and `npm run build`.

## Verification Loop
After completing any ticket:
1. Run `npm run validate` (Zod schema validation).
2. Run `npm run build` (Astro static build).
3. Run `npm run generate:pdf` (if PDF or layout files were changed).
4. Ensure zero TypeScript/build errors before finishing.