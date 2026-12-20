import { z } from 'zod';

export const LocationSchema = z.object({
  city: z.string().min(1),
  countryCode: z.string().min(2),
  region: z.string().optional(),
});

export const ProfileSchema = z.object({
  network: z.string().min(1),
  username: z.string().min(1),
  url: z.string().url(),
});

export const BasicsSchema = z.object({
  name: z.string().min(1),
  label: z.string().min(1),
  email: z.string().email(),
  phone: z.string().min(1),
  url: z.string().url(),
  summary: z.string().min(1),
  location: LocationSchema,
  profiles: z.array(ProfileSchema),
});

export const WorkItemSchema = z.object({
  name: z.string().min(1),
  position: z.string().min(1),
  url: z.string().url().optional(),
  location: z.string().optional(),
  startDate: z.string().min(1),
  endDate: z.string().optional(),
  summary: z.string().optional(),
  highlights: z.array(z.string()),
  x_roles: z.array(z.string()).optional(),
});

export const EducationItemSchema = z.object({
  institution: z.string().min(1),
  area: z.string().min(1),
  studyType: z.string().min(1),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  score: z.string().optional(),
  courses: z.array(z.string()).optional(),
  highlights: z.array(z.string()).optional(),
  x_roles: z.array(z.string()).optional(),
});

export const SkillGroupSchema = z.object({
  name: z.string().min(1),
  keywords: z.array(z.string()),
  x_roles: z.array(z.string()).optional(),
});

export const ProjectItemSchema = z.object({
  name: z.string().min(1),
  description: z.string().min(1),
  highlights: z.array(z.string()).optional(),
  keywords: z.array(z.string()).optional(),
  roles: z.array(z.string()).optional(),
  url: z.string().url().optional(),
  x_roles: z.array(z.string()).optional(),
});

export const AwardItemSchema = z.object({
  title: z.string().min(1),
  date: z.string().optional(),
  awarder: z.string().optional(),
  summary: z.string().optional(),
  x_roles: z.array(z.string()).optional(),
});

export const CertificateItemSchema = z.object({
  name: z.string().min(1),
  date: z.string().optional(),
  issuer: z.string().optional(),
  url: z.string().url().optional(),
  x_roles: z.array(z.string()).optional(),
});

export const VolunteerItemSchema = z.object({
  organization: z.string().min(1),
  position: z.string().min(1),
  url: z.string().url().optional(),
  startDate: z.string().optional(),
  endDate: z.string().optional(),
  summary: z.string().optional(),
  highlights: z.array(z.string()).optional(),
  x_group: z.enum(['google', 'community']).optional(),
  x_roles: z.array(z.string()).optional(),
});

export const LanguageItemSchema = z.object({
  language: z.string().min(1),
  fluency: z.string().min(1),
});

export const MembershipItemSchema = z.object({
  name: z.string().min(1),
  url: z.string().url().optional(),
});

export const MetaSchema = z.object({
  version: z.string().min(1),
  lastModified: z.string().min(1),
  memberships: z.array(MembershipItemSchema).optional(),
});

export const ResumeSchema = z.object({
  basics: BasicsSchema,
  work: z.array(WorkItemSchema),
  education: z.array(EducationItemSchema),
  skills: z.array(SkillGroupSchema),
  projects: z.array(ProjectItemSchema),
  awards: z.array(AwardItemSchema),
  certificates: z.array(CertificateItemSchema),
  volunteer: z.array(VolunteerItemSchema),
  languages: z.array(LanguageItemSchema),
  meta: MetaSchema,
});

export type Resume = z.infer<typeof ResumeSchema>;
