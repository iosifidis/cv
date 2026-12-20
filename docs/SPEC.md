# Functional Specification — Online ATS-Friendly CV

## 1. Στόχος
Μετασχηματισμός του στατικού βιογραφικού (`online-cv` -> `resume` ή `cv`) σε ένα μοντέρνο, **ATS-friendly**, **SEO-optimized** static site με **Single Source of Truth** (JSON Resume schema), αυτόματη παραγωγή PDF μέσω CI/CD και υποστήριξη πολλαπλών προφίλ/ρόλων (tailored resumes).

## 2. Χρήστες & Ρόλοι
- **Recruiters / ATS Parsers:** Χρειάζονται καθαρό, μονόστηλο, σημασιολογικό HTML (`<h1>`, `<section>`, `<article>`, `<ul>`, `<time>`) χωρίς sidebar traps, tables για layout ή εικόνες κειμένου.
- **Hiring Managers (Web / PDF):** Χρειάζονται ευανάγνωστο, επαγγελματικό UI (Light/Dark) και ένα άρτιο, εκτυπώσιμο PDF (Light only, σωστά `page-break`).
- **Owner (Efstathios Iosifidis):** Χρειάζεται να ενημερώνει μόνο το JSON αρχείο, να επιλέγει ρόλο/φίλτρο (π.χ. `sre`, `analyst`, `full`), να κάνει `git push` και να δημοσιεύονται αυτόματα το site και τα PDFs.

## 3. Λειτουργικές Απαιτήσεις (User Stories)
- **US-01 (Single Source of Truth):** Όλο το περιεχόμενο φορτώνεται από `src/data/en/resume.json` (με έτοιμη δομή για `src/data/el/resume.json`).
- **US-02 (ATS-Friendly Layout):** Μονόστηλη διάταξη, καθαρή ιεραρχία επικεφαλίδων, χωρίς CSS Grid/Flex hacks που σπάνε τη σειρά ανάγνωσης στο PDF text extraction.
- **US-03 (Role-Based Filtering / Tailored PDFs):** Κάθε εγγραφή σε `work`, `projects`, `skills`, `volunteer` μπορεί να έχει ένα προαιρετικό `x_roles: string[]` (π.χ. `["sre", "analyst", "full"]`). Κατά το build παράγονται:
  - Κύρια σελίδα `/` (full CV)
  - Προαιρετικές διαδρομές `/roles/sre`, `/roles/analyst` (ή flag στο build script για παραγωγή ξεχωριστών PDFs: `Efstathios-Iosifidis-Resume.pdf`, `Efstathios-Iosifidis-Resume-SRE.pdf`, `Efstathios-Iosifidis-Resume-Analyst.pdf`).
- **US-04 (Theme & Print):** Dark/Light mode toggle στο web (αποθήκευση στο `localStorage`, σεβασμός στο `prefers-color-scheme`). Στο `@media print` επιβάλλεται **πάντα** Light theme, απόκρυψη nav/buttons/toggles και καθαρά περιθώρια A4.
- **US-05 (Automated CI/CD PDF):** GitHub Actions workflow χτίζει το Astro site, εκτελεί headless Chromium (Playwright) για να εξάγει τα PDFs στον φάκελο `dist/files/` και κάνει deploy στο GitHub Pages.
- **US-06 (Data Merging):** Το `resume.json` περιλαμβάνει όλο το περιεχόμενο του `v9` συν: Languages (Greek Native, English C2, Spanish A2), Credly badge URL για Cisco CyberOps, links για GSoC 2019 & 2024, GitLab, και membership links (GNOME, openSUSE, Ubuntu, Fedora κ.λπ.).

## 4. Non-Functional Requirements
- **Zero-JS by default:** Μόνο ένα ελάχιστο inline script (< 1KB) για το Light/Dark toggle.
- **SEO & Accessibility:** Proper `<meta>`, OpenGraph tags, JSON-LD (`Person` schema), WCAG AA contrast και semantic HTML.
- **Base Path Ready:** Πλήρης συμβατότητα με GitHub Pages subpath (`/online-cv/`, `/cv/` ή `/resume/`) via `SITE` και `BASE_PATH` env vars στο `astro.config.mjs`.

## 5. Edge Cases
- Εάν μια ενότητα (π.χ. `awards` ή `volunteer`) είναι κενή για έναν συγκεκριμένο ρόλο, δεν πρέπει να εμφανίζεται ούτε η επικεφαλίδα της.
- Τα links στο PDF πρέπει να είναι clickable και να μην χάνονται τα URLs (π.χ. εμφανή domains για `linkedin.com/in/eiosifidis`, `github.com/iosifidis`, `iosifidis.gr`).
- Αλλαγές σελίδας στο PDF: χρήση `break-inside: avoid` σε κάθε `<article>` εμπειρίας/εκπαίδευσης/project.
