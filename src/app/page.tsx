import type { Metadata } from "next";
import { Hero } from "@/components/landing/hero";

export const metadata: Metadata = {
  title: "Home",
  description: "S.V. Thejaswini — Data Analyst specializing in Power BI, SQL, and Python analytics.",
};

export default function HomePage() {
  return <Hero />;
}
