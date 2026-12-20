import enResume from '../data/en/resume.json';
import elResume from '../data/el/resume.json';
import { ResumeSchema, type Resume } from './schema';

export type SupportedLang = 'en' | 'el';
export type ResumeRole = 'full' | 'sre' | 'analyst';

export const ROLE_META: Record<
  ResumeRole,
  { label: string; pdfFilename: string }
> = {
  full: {
    label: 'Full CV',
    pdfFilename: 'Efstathios-Iosifidis-Resume.pdf',
  },
  sre: {
    label: 'SRE / DevOps',
    pdfFilename: 'Efstathios-Iosifidis-Resume-SRE.pdf',
  },
  analyst: {
    label: 'IT Systems Analyst',
    pdfFilename: 'Efstathios-Iosifidis-Resume-Analyst.pdf',
  },
};

const RESUME_MAP: Record<SupportedLang, unknown> = {
  en: enResume,
  el: elResume,
};

const MONTHS = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];

/**
 * Load and validate resume data for the given language.
 */
export function getResume(lang: SupportedLang = 'en'): Resume {
  const raw = RESUME_MAP[lang] ?? RESUME_MAP.en;
  return ResumeSchema.parse(raw);
}

function filterItemsByRole<T extends { x_roles?: string[] }>(
  items: T[],
  role: ResumeRole
): T[] {
  return items.filter((item) => item.x_roles?.includes(role) ?? false);
}

/**
 * Format a YYYY-MM or YYYY date string into a readable short label (e.g. "2025-02" -> "Feb 2025").
 */
/**
 * Filter resume sections by target role. Returns full resume when role is "full".
 */
export function filterResumeByRole(resume: Resume, role: ResumeRole): Resume {
  if (role === 'full') {
    return resume;
  }

  return {
    ...resume,
    work: filterItemsByRole(resume.work, role),
    education: filterItemsByRole(resume.education, role),
    skills: filterItemsByRole(resume.skills, role),
    projects: filterItemsByRole(resume.projects, role),
    awards: filterItemsByRole(resume.awards, role),
    certificates: filterItemsByRole(resume.certificates, role),
    volunteer: filterItemsByRole(resume.volunteer, role),
  };
}

/**
 * Format a YYYY-MM or YYYY date string into a readable short label (e.g. "2025-02" -> "Feb 2025").
 */
export function formatDate(dateStr?: string): string {
  if (!dateStr) return '';
  const trimmed = dateStr.trim();
  const match = /^(\d{4})-(\d{2})$/.exec(trimmed);
  if (match) {
    const year = match[1];
    const monthIndex = Number(match[2]) - 1;
    const monthName = MONTHS[monthIndex];
    return monthName ? `${monthName} ${year}` : trimmed;
  }
  return trimmed;
}

/**
 * Format a start/end date pair into a clean range string (e.g. "Feb 2025 – Present").
 */
export function formatDateRange(startDate?: string, endDate?: string): string {
  const start = formatDate(startDate);
  const end = formatDate(endDate);

  if (start && end) {
    return `${start} – ${end}`;
  }
  if (start && !end) {
    return `${start} – Present`;
  }
  if (!start && end) {
    return end;
  }
  return '';
}

/**
 * Strip protocol and www/trailing slash from a URL for compact ATS-friendly display.
 */
export function displayUrl(url: string): string {
  return url
    .replace(/^https?:\/\//i, '')
    .replace(/^www\./i, '')
    .replace(/\/+$/, '');
}
