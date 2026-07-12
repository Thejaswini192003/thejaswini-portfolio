import type { Metadata } from "next";
import { Marketplace } from "@/components/hire/marketplace";

export const metadata: Metadata = {
  title: "Hire Me",
  description: "Hire S.V. Thejaswini — availability, projects, and a recruiter shortlist.",
};

export default function HirePage() {
  return <Marketplace />;
}
