Ran list directory structure depth 2
Ran check git branches
Ran check GitHub Actions workflows
Ran find PDF files in repository

Ακολουθούν τα αποτελέσματα του read-only ελέγχου στο repository `/home/iosifidis/Development/pages/online-cv`:

### 1. Δομή φακέλων (βάθος 2)
```text
.
├── AGENTS.md
├── CNAME
├── Gemfile
├── README.md
├── _config.yml
├── _data/
│   └── data.yml
├── _includes/
│   ├── about.html
│   ├── analytics.html
│   ├── career-profile.html
│   ├── contact.html
│   ├── education.html
│   ├── experiences.html
│   ├── footer.html
│   ├── head.html
│   ├── interests.html
│   ├── language.html
│   ├── projects.html
│   ├── publications.html
│   ├── scripts.html
│   ├── sidebar.html
│   └── skills.html
├── _layouts/
│   ├── compress.html
│   └── default.html
├── _sass/
│   ├── _base.scss
│   ├── _default.scss
│   ├── _mixins.scss
│   ├── _print.scss
│   ├── _responsive.scss
│   └── skins/
├── assets/
│   ├── css/
│   ├── images/
│   ├── js/
│   └── plugins/
├── docs/
│   ├── ARCHITECTURE.md
│   ├── CURRENT_STATE.md
│   ├── SPEC.md
│   ├── TICKETS.md
│   └── schema.ts
├── favicon.ico
├── files/
│   └── Efstathios_Iosifidis_Resume.pdf
├── index.html
├── .github/
│   └── FUNDING.yml
├── .gitignore
└── .git/
```

### 2. GitHub Actions workflow & `gh-pages` branch
- **GitHub Actions (`.github/workflows/`):** **Δεν υπάρχει** φάκελος `.github/workflows/`. Στον φάκελο `.github/` υπάρχει μόνο το [FUNDING.yml](file:///home/iosifidis/Development/pages/online-cv/.github/FUNDING.yml).
- **GitHub Pages branch (`gh-pages`):** **Υπάρχει** ως remote branch (`remotes/origin/gh-pages`). Τοπικά βρίσκεται στο `master` (`remotes/origin/HEAD -> origin/master`).

### 3. Τοποθεσία δεδομένων & υπάρχοντα αρχεία PDF
- **Δεδομένα & templates (τρέχον Jekyll setup):**
  - Κύριο αρχείο δεδομένων βιογραφικού: [data.yml](file:///home/iosifidis/Development/pages/online-cv/_data/data.yml)
  - Ρυθμίσεις site: [_config.yml](file:///home/iosifidis/Development/pages/online-cv/_config.yml) και [CNAME](file:///home/iosifidis/Development/pages/online-cv/CNAME)
  - Κεντρική σελίδα & templates: [index.html](file:///home/iosifidis/Development/pages/online-cv/index.html), [_layouts/default.html](file:///home/iosifidis/Development/pages/online-cv/_layouts/default.html) και τα επιμέρους partials στον φάκελο `_includes/`
  - Σημείωση: Δεν υπάρχει ακόμη φάκελος `src/` (στον φάκελο `docs/` υπάρχουν τα έγγραφα σχεδιασμού [ARCHITECTURE.md](file:///home/iosifidis/Development/pages/online-cv/docs/ARCHITECTURE.md), [CURRENT_STATE.md](file:///home/iosifidis/Development/pages/online-cv/docs/CURRENT_STATE.md), [SPEC.md](file:///home/iosifidis/Development/pages/online-cv/docs/SPEC.md), [TICKETS.md](file:///home/iosifidis/Development/pages/online-cv/docs/TICKETS.md) και [schema.ts](file:///home/iosifidis/Development/pages/online-cv/docs/schema.ts)).
- **Παλιά αρχεία PDF:**
  - Βρέθηκε ένα αρχείο PDF: [Efstathios_Iosifidis_Resume.pdf](file:///home/iosifidis/Development/pages/online-cv/files/Efstathios_Iosifidis_Resume.pdf)

Δεν έγινε καμία τροποποίηση σε αρχεία.
