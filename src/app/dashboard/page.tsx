import type { Metadata } from "next";
import { CareerDashboard } from "@/components/dashboard/career-dashboard";

export const metadata: Metadata = {
  title: "Dashboard",
  description: "An executive analytics dashboard of my career — KPIs, charts, and growth.",
};

export default function DashboardPage() {
  return <CareerDashboard />;
}
