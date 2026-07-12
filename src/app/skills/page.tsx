import type { Metadata } from "next";
import { SkillsExplorer } from "@/components/skills/skills-explorer";

export const metadata: Metadata = {
  title: "Skills",
  description: "An interactive, searchable catalog of skills with proficiency and proof.",
};

export default function SkillsPage() {
  return <SkillsExplorer />;
}
