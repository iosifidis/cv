# Online CV

An ATS-friendly, SEO-optimized static CV built with **Astro 5**, **Tailwind CSS 4**, **Zod**, and **JSON Resume**, featuring role-specific views and automated **Playwright** PDF generation.

## Features

- **Single Source of Truth:** All CV data lives in [`src/data/en/resume.json`](src/data/en/resume.json) and is validated at build/CI time with Zod ([`src/lib/schema.ts`](src/lib/schema.ts)).
- **ATS-First Semantic HTML:** Single-column layout using semantic HTML5 (`<header>`, `<main>`, `<section>`, `<article>`, `<time>`), JSON-LD `Person` schema, and OpenGraph tags.
- **Role-Based Views:** Generates the full CV at `/` plus tailored views at `/roles/sre/` and `/roles/analyst/`.
- **Light & Dark Theme + Print CSS:** Respects `prefers-color-scheme` with a lightweight toggle; `@media print` forces light mode with A4 page margins.
- **Automated PDF Export:** Generates `Efstathios-Iosifidis-Resume.pdf`, `Efstathios-Iosifidis-Resume-SRE.pdf`, and `Efstathios-Iosifidis-Resume-Analyst.pdf` into `dist/files/`.

## Updating Your CV

1. Edit `src/data/en/resume.json`.
2. Validate the schema:
   ```bash
   npm run validate
   ```
3. Commit and push to `master` (or `main`) — GitHub Actions will validate, build, generate the PDFs, and deploy automatically.

## Local Development

```bash
npm install
npm run validate
npm run dev
```

To build the static site and generate all PDFs locally:

```bash
npm run build
npm run generate:pdf
```

The generated site and PDFs will be available in `dist/` and `dist/files/`.

## GitHub Pages Deployment

1. In your GitHub repository, go to **Settings → Pages**.
2. Under **Build and deployment → Source**, select **GitHub Actions**.
3. Push to `master` (or `main`) or trigger the **Deploy CV to GitHub Pages** workflow manually.

## Renaming the Repository

The Astro configuration (`astro.config.mjs`) and the GitHub Actions workflow (`.github/workflows/deploy.yml`) dynamically derive `SITE` and `BASE_PATH` from `${{ github.repository_owner }}` and `${{ github.event.repository.name }}`.

If you rename the repository (for example, from `online-cv` to `cv` or `resume`), CI deployments will adapt automatically. For local builds targeting a custom subpath, pass:

```bash
BASE_PATH=/cv/ npm run build
BASE_PATH=/cv/ npm run generate:pdf
```
