# Development Tickets (Sequential Code <-> QA Loop)

- **TICKET-01: Project Scaffolding & Schema Validation**
  - Ρύθμιση Astro 5 + Tailwind CSS 4 + TypeScript + `astro.config.mjs` (με `BASE_PATH` support).
  - Δημιουργία `src/lib/schema.ts` (Zod schema) και `scripts/validate-resume.mjs`.
  - **QA:** `npm run validate` & `npm run build` περνάνε χωρίς σφάλματα.

- **TICKET-02: Data Migration (`src/data/en/resume.json`)**
  - Συγχώνευση `Efstathios-Iosifidis-Resume-en-v9.md` με τα extra στοιχεία του παλιού `online-cv` (Languages, Credly badge, GSoC 2019/2024 URLs, memberships).
  - Προσθήκη `x_roles` tags (`full`, `sre`, `analyst`) σε εγγραφές.
  - Προσθήκη placeholder `src/data/el/resume.json` για μελλοντική χρήση.
  - **QA:** `npm run validate` επιβεβαιώνει 100% συμμόρφωση με το schema.

- **TICKET-03: Semantic Layout, ATS Styling & Dark/Light Theme**
  - Υλοποίηση `BaseLayout.astro` (SEO, OpenGraph, JSON-LD `Person`).
  - Υλοποίηση `Header.astro`, `Section.astro`, `ExperienceItem.astro`, `ThemeToggle.astro` με βάση το `docs/mockups/` (από Φάση 2).
  - Υλοποίηση `@media print` CSS (Light mode forced, hidden controls, A4 margins, `break-inside: avoid`).
  - **QA:** Επιτυχές build, έλεγχος προσβασιμότητας και print preview.

- **TICKET-04: Role-Based Routes (`/roles/[role]`)**
  - Δημιουργία `src/lib/resume.ts` (filter helper ανά `x_roles`).
  - Υλοποίηση `src/pages/roles/[role].astro` για `/roles/sre` και `/roles/analyst`.
  - Απόκρυψη κενών ενοτήτων.
  - **QA:** Το `dist/` περιέχει `index.html`, `roles/sre/index.html`, `roles/analyst/index.html` με σωστά φιλτραρισμένα δεδομένα.

- **TICKET-05: Automated PDF Generation Script (`Playwright`)**
  - Υλοποίηση `scripts/generate-pdf.mjs` που σερβίρει το `dist/`, κάνει emulate `light` color scheme & `print` media, και εξάγει:
    - `dist/files/Efstathios-Iosifidis-Resume.pdf`
    - `dist/files/Efstathios-Iosifidis-Resume-SRE.pdf`
    - `dist/files/Efstathios-Iosifidis-Resume-Analyst.pdf`
  - **QA:** Επιβεβαίωση ύπαρξης μη-κενών PDF αρχείων με text extraction check.

- **TICKET-06: GitHub Actions Workflow & Documentation**
  - Δημιουργία `.github/workflows/deploy.yml` (Validate → Build → Playwright PDF → Upload & Deploy GH Pages).
  - Ενημέρωση `README.md` με οδηγίες ενημέρωσης JSON, τοπικού build και μετονομασίας repo (`online-cv` -> `resume` ή `cv`).
  - **QA:** Έλεγχος YAML syntax και επιτυχές dry-run build.
