import profile from "@content/profile.json";
import experience from "@content/experience.json";
import projects from "@content/projects.json";
import skills from "@content/skills.json";
import certifications from "@content/certifications.json";
import community from "@content/community.json";
import education from "@content/education.json";

export type Profile = typeof profile;
export type Experience = (typeof experience)[number];
export type Project = (typeof projects)[number];
export type Skill = (typeof skills)[number];
export type Certification = (typeof certifications)[number];
export type CommunityItem = (typeof community)[number];
export type Education = (typeof education)[number];

export const content = {
  profile,
  experience,
  projects,
  skills,
  certifications,
  community,
  education,
};

export function getProject(slug: string): Project | undefined {
  return projects.find((p) => p.slug === slug);
}

export function getSkill(slug: string): Skill | undefined {
  return skills.find((s) => s.slug === slug);
}

export function getExperience(slug: string): Experience | undefined {
  return experience.find((e) => e.slug === slug);
}

export function relatedProjects(slugs: string[]): Project[] {
  return projects.filter((p) => slugs.includes(p.slug));
}
