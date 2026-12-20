// src/lib/schema.ts
{
  basics: {
    name: string;
    label: string;          // π.χ. "Senior Site Reliability Engineer (SRE) & DevOps | IT Business Analyst"
    email: string;
    phone: string;
    url: string;            // [https://iosifidis.gr](https://iosifidis.gr)
    summary: string;
    location: { city: string; countryCode: string; region?: string };
    profiles: Array<{ network: string; username: string; url: string }>;
  };
  work: Array<{
    name: string;           // π.χ. "GFOSS"
    position: string;
    url?: string;
    location?: string;
    startDate: string;      // YYYY-MM
    endDate?: string;       // YYYY-MM ή omitted για "Present"
    summary?: string;
    highlights: string[];
    x_roles?: string[];     // π.χ. ["full", "sre", "analyst"]
  }>;
  education: Array<{
    institution: string;
    area: string;
    studyType: string;
    startDate?: string;
    endDate?: string;
    score?: string;
    courses?: string[];
    highlights?: string[];  // Thesis, student activities
    x_roles?: string[];
  }>;
  skills: Array<{
    name: string;           // Languages, Frameworks/Tools, Soft Skills
    keywords: string[];
    x_roles?: string[];
  }>;
  projects: Array<{
    name: string;
    description: string;
    highlights?: string[];
    keywords?: string[];
    roles?: string[];
    url?: string;
    x_roles?: string[];
  }>;
  awards: Array<{
    title: string;
    date?: string;
    awarder?: string;
    summary?: string;
    x_roles?: string[];
  }>;
  certificates: Array<{
    name: string;
    date?: string;
    issuer?: string;
    url?: string;           // π.χ. Credly badge
    x_roles?: string[];
  }>;
  volunteer: Array<{
    organization: string;
    position: string;
    url?: string;
    startDate?: string;
    endDate?: string;
    summary?: string;
    highlights?: string[];
    x_group?: "google" | "community"; // Για διαχωρισμό Google Volunteer vs Community
    x_roles?: string[];
  }>;
  languages: Array<{
    language: string;
    fluency: string;
  }>;
  meta: {
    version: string;
    lastModified: string;
    memberships?: Array<{ name: string; url?: string }>;
  };
}