"use client";

import { createContext, useContext, useEffect, useState } from "react";

export type Role = "da" | "bi" | "ds" | "de" | "ai" | "recruiter";

export const ROLES: { id: Role; label: string; emoji: string; blurb: string; focus: string[] }[] = [
  { id: "da", label: "Data Analyst", emoji: "📊", blurb: "SQL, Excel, dashboards, and analytics that answer business questions.", focus: ["SQL", "Excel", "Power BI", "Data Cleaning", "Analytics"] },
  { id: "bi", label: "BI Analyst", emoji: "📈", blurb: "Executive dashboards, DAX, ETL, and KPI reporting at scale.", focus: ["Power BI", "DAX", "ETL", "KPI Reporting", "Microsoft Fabric"] },
  { id: "ds", label: "Data Scientist", emoji: "🤖", blurb: "Python, statistics, machine learning, and predictive analytics.", focus: ["Python", "Machine Learning", "Statistics", "Model Evaluation"] },
  { id: "de", label: "Data Engineer", emoji: "🛠", blurb: "ETL pipelines, data integration, and analytics-ready data models.", focus: ["SQL", "ETL", "Power Query", "Data Integration"] },
  { id: "ai", label: "AI Engineer", emoji: "🧠", blurb: "AI agents, RAG, LLM apps, and workflow automation.", focus: ["AI Agents", "RAG", "LLMs", "n8n Automation"] },
  { id: "recruiter", label: "Recruiter", emoji: "💼", blurb: "A fast 3-minute overview: resume, skills, experience, and contact.", focus: ["Resume", "Experience", "Certifications", "Contact"] },
];

const RoleContext = createContext<{ role: Role | null; setRole: (r: Role | null) => void }>({ role: null, setRole: () => {} });

export function RoleProvider({ children }: { children: React.ReactNode }) {
  const [role, setRoleState] = useState<Role | null>(null);
  useEffect(() => {
    const saved = window.localStorage.getItem("perspective") as Role | null;
    if (saved) setRoleState(saved);
  }, []);
  const setRole = (r: Role | null) => {
    setRoleState(r);
    if (r) window.localStorage.setItem("perspective", r);
    else window.localStorage.removeItem("perspective");
  };
  return <RoleContext.Provider value={{ role, setRole }}>{children}</RoleContext.Provider>;
}

export const useRole = () => useContext(RoleContext);

/** Order items so those matching the active role come first. */
export function prioritize<T extends { roles?: string[] }>(items: T[], role: Role | null): T[] {
  if (!role || role === "recruiter") return items;
  return [...items].sort((a, b) => Number(b.roles?.includes(role) ?? 0) - Number(a.roles?.includes(role) ?? 0));
}
