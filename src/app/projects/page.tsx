import type { Metadata } from "next";
import { ProjectStore } from "@/components/projects/project-store";

export const metadata: Metadata = {
  title: "Projects",
  description: "Browse projects like premium products — with ratings, impact, and comparison.",
};

export default function ProjectsPage() {
  return <ProjectStore />;
}
