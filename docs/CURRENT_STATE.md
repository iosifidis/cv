# Current State: Online CV vs Resume v9

## Παλιό Online CV (`iosifidis.github.io/online-cv/`)
- **Τίτλος/Προφίλ:** Jr Project Manager, Jr Business Analyst, Jr Software Reverse Engineer, Community Engineer, Open Source Advocate.
- **Εμπειρία:** Netcompany-Intrasoft (Intern, Nov 2023 – Jan 2024), my.uom.gr (Jun 2022 – Nov 2022), Freelancer Veterinarian (2017–Present). Λείπουν οι ρόλοι σε GFOSS και IVOLUNTRY.
- **Εκπαίδευση:** UoM Applied Informatics (2020–2024), 6th Vocational School (2017–2020), AUTh Veterinarian (2004–2017), TEI Farm Animal Manager (1993–1999). Λείπει το MSc.
- **Επιπλέον ενότητες που υπάρχουν μόνο στο παλιό online:** Languages (Greek Native, English C2, Spanish A2), Interests, Google Digital Marketing certification, αναλυτικά links σε GSoC 2019 & 2024, GitLab, Twitter/X.
- **Layout:** Δίστηλο template με sidebar — μη ιδανικό για ATS parsing και δύσκολο στη συντήρηση/επεξεργασία.

## Νέο Βιογραφικό (`Efstathios-Iosifidis-Resume-en-v9.md` / `.pdf`)
- **Τίτλος/Προφίλ:** Senior Site Reliability & DevOps Engineer, IT Systems Analyst, Open Source Community Leader (99%+ uptime, Ansible, Docker, Prometheus, Grafana, Zabbix, Nginx, Caddy, Traefik).
- **Εμπειρία:**
  - GFOSS (Feb 2025 – present) — SRE/DevOps, IT Business Analyst, Community Engineer
  - IVOLUNTRY (Mar 2024 – present) — Project Manager / IT Systems Analyst
  - Netcompany-Intrasoft (Nov 2023 – Jan 2024) — Public Sector Business Analyst Intern
- **Εκπαίδευση:** MSc Software Development & Cloud (UoM, Oct 2024 – Feb 2026), BSc Applied Informatics (UoM, Sept 2020 – Jul 2024), BSc DVM (AUTh, Mar 2017).
- **Νέα στοιχεία:** Awards (PwC AI Hackathon, KDE Akademy, Datathon UoM, Physio+), Projects (LibreHub.gr, LibreCompass, Physio+, myUoM), Certifications (Cisco CyberOps Associate, Παιδαγωγική Επάρκεια), Google Volunteer & Volunteer Experience.
- **Τεχνικό μειονέκτημα:** Στο Markdown τα Projects είναι σε table cell, ενώ στο PDF η διάταξη έχει κάποια κενά/σπασίματα (π.χ. στην αλλαγή σελίδας).

## Στόχος Ανασχεδιασμού
- Μονόστηλο, καθαρό, σημασιολογικό HTML (ATS-friendly) με άριστο print-to-PDF CSS.
- Διαχωρισμός δεδομένων από την παρουσίαση (JSON/YAML → αυτόματο build σε static HTML).
- Εύκολο workflow ενημέρωσης: επεξεργασία 1 αρχείου → `git push` → αυτόματο build & deploy στο GitHub Pages.
