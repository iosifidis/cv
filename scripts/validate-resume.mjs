import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { join, resolve } from 'node:path';
import { ResumeSchema } from '../src/lib/schema.ts';

const ROOT_DIR = resolve(import.meta.dirname, '..');
const DATA_DIR = join(ROOT_DIR, 'src', 'data');

/**
 * Find all `src/data/<lang>/resume.json` files.
 */
function findResumeFiles(dataDir) {
  if (!existsSync(dataDir)) {
    return [];
  }

  const entries = readdirSync(dataDir, { withFileTypes: true });
  const files = [];

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const candidate = join(dataDir, entry.name, 'resume.json');
    if (existsSync(candidate)) {
      files.push(candidate);
    }
  }

  return files;
}

/**
 * Minimal sample payload to verify the Zod schema when no resume.json exists yet.
 */
function runSampleValidation() {
  const sample = {
    basics: {
      name: 'Sample User',
      label: 'Site Reliability Engineer',
      email: 'sample@example.com',
      phone: '+30 000 0000000',
      url: 'https://example.com',
      summary: 'Sample summary for schema verification.',
      location: { city: 'Thessaloniki', countryCode: 'GR' },
      profiles: [{ network: 'GitHub', username: 'sample', url: 'https://github.com/sample' }],
    },
    work: [
      {
        name: 'Example Corp',
        position: 'SRE',
        startDate: '2022-01',
        highlights: ['Maintained production reliability.'],
        x_roles: ['full', 'sre'],
      },
    ],
    education: [
      {
        institution: 'Example University',
        area: 'Computer Science',
        studyType: 'BSc',
      },
    ],
    skills: [
      {
        name: 'Infrastructure',
        keywords: ['Linux', 'Kubernetes'],
        x_roles: ['full', 'sre'],
      },
    ],
    projects: [],
    awards: [],
    certificates: [],
    volunteer: [],
    languages: [{ language: 'English', fluency: 'Full Professional' }],
    meta: {
      version: '1.0.0',
      lastModified: '2026-01-01',
    },
  };

  const result = ResumeSchema.safeParse(sample);
  if (!result.success) {
    console.error('Sample schema self-check failed:');
    console.error(result.error.format());
    process.exit(1);
  }
  console.log('Schema self-check passed with minimal sample payload.');
}

function main() {
  const resumeFiles = findResumeFiles(DATA_DIR);

  if (resumeFiles.length === 0) {
    console.warn('Warning: No src/data/*/resume.json files found yet.');
    runSampleValidation();
    return;
  }

  let hasErrors = false;

  for (const filePath of resumeFiles) {
    try {
      const raw = readFileSync(filePath, 'utf-8');
      const parsed = JSON.parse(raw);
      const result = ResumeSchema.safeParse(parsed);

      if (!result.success) {
        hasErrors = true;
        console.error(`Validation failed for ${filePath}:`);
        for (const issue of result.error.issues) {
          console.error(`  - [${issue.path.join('.')}] ${issue.message}`);
        }
      } else {
        console.log(`Validated: ${filePath}`);
      }
    } catch (err) {
      hasErrors = true;
      console.error(`Failed to read or parse ${filePath}:`, err instanceof Error ? err.message : err);
    }
  }

  if (hasErrors) {
    process.exit(1);
  }
}

main();
