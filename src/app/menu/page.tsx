import type { Metadata } from "next";
import { ProjectMenu } from "@/components/menu/project-menu";

export const metadata: Metadata = {
  title: "Project Menu",
  description: "Projects organized by specialty — dashboards, SQL, Python, ML, and AI.",
};

export default function MenuPage() {
  return <ProjectMenu />;
}
