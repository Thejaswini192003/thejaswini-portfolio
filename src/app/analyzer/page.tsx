import type { Metadata } from "next";
import { ResumeAnalyzer } from "@/components/analyzer/resume-analyzer";

export const metadata: Metadata = {
  title: "Resume Analyzer",
  description: "Paste a job description and get an instant ATS-style match score against my resume.",
};

export default function AnalyzerPage() {
  return <ResumeAnalyzer />;
}
