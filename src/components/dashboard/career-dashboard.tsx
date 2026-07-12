"use client";

import {
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Award, Briefcase, FolderKanban, Users } from "lucide-react";
import { content } from "@/lib/content";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/motion";

const growth = [
  { year: "2021", level: 10, label: "First dataset" },
  { year: "2022", level: 25, label: "Core statistics & Python" },
  { year: "2023", level: 45, label: "First ML internship" },
  { year: "2024", level: 65, label: "Graduated · certifications" },
  { year: "2025", level: 85, label: "Analyst & trainer roles" },
  { year: "2026", level: 95, label: "Shipping AI products" },
];

const techUsage = [
  { name: "Power BI", value: 30 },
  { name: "SQL", value: 25 },
  { name: "Python", value: 20 },
  { name: "Excel", value: 15 },
  { name: "ML/AI", value: 10 },
];

const COLORS = ["#8b5cf6", "#d946ef", "#f59e0b", "#10b981", "#3b82f6"];

const timeline = [
  { period: "2023", items: 1 },
  { period: "2024", items: 5 },
  { period: "2025", items: 7 },
  { period: "2026", items: 4 },
];

export function CareerDashboard() {
  const kpis = [
    { icon: Briefcase, label: "Roles & internships", value: content.experience.length },
    { icon: FolderKanban, label: "Projects shipped", value: content.projects.length },
    { icon: Award, label: "Certifications", value: content.certifications.length },
    { icon: Users, label: "Community members", value: "600+" },
  ];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24">
      <FadeIn>
        <h1 className="font-display text-4xl font-bold">Career Analytics</h1>
        <p className="mt-2 text-muted-foreground">
          I analyze everything — including my own career. Live from the content files.
        </p>
      </FadeIn>

      {/* KPI cards */}
      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {kpis.map((k) => (
          <FadeIn key={k.label}>
            <Card>
              <CardContent className="flex items-center gap-4 p-6">
                <div className="rounded-xl bg-primary/10 p-3 text-primary">
                  <k.icon className="h-6 w-6" />
                </div>
                <div>
                  <p className="font-display text-2xl font-bold">{k.value}</p>
                  <p className="text-xs text-muted-foreground">{k.label}</p>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        ))}
      </div>

      <div className="mt-8 grid gap-6 lg:grid-cols-2">
        <FadeIn>
          <Card>
            <CardHeader>
              <CardTitle>Career growth</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={growth}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="year" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                    formatter={(v: number, _n, entry) => [
                      `${v} · ${(entry.payload as (typeof growth)[number]).label}`,
                      "Growth",
                    ]}
                  />
                  <Line
                    type="monotone"
                    dataKey="level"
                    stroke="#8b5cf6"
                    strokeWidth={3}
                    dot={{ fill: "#8b5cf6", r: 4 }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn>
          <Card>
            <CardHeader>
              <CardTitle>Technology usage</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <PieChart>
                  <Pie
                    data={techUsage}
                    dataKey="value"
                    nameKey="name"
                    innerRadius={55}
                    outerRadius={90}
                    paddingAngle={4}
                    label={(e) => e.name}
                    fontSize={12}
                  >
                    {techUsage.map((_, i) => (
                      <Cell key={i} fill={COLORS[i % COLORS.length]} />
                    ))}
                  </Pie>
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                  />
                </PieChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn>
          <Card>
            <CardHeader>
              <CardTitle>Learning & milestones per year</CardTitle>
            </CardHeader>
            <CardContent className="h-72">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={timeline}>
                  <CartesianGrid strokeDasharray="3 3" stroke="hsl(var(--border))" />
                  <XAxis dataKey="period" stroke="hsl(var(--muted-foreground))" fontSize={12} />
                  <YAxis stroke="hsl(var(--muted-foreground))" fontSize={12} allowDecimals={false} />
                  <Tooltip
                    contentStyle={{
                      background: "hsl(var(--card))",
                      border: "1px solid hsl(var(--border))",
                      borderRadius: 12,
                      fontSize: 12,
                    }}
                  />
                  <Bar dataKey="items" fill="#d946ef" radius={[6, 6, 0, 0]} />
                </BarChart>
              </ResponsiveContainer>
            </CardContent>
          </Card>
        </FadeIn>

        <FadeIn>
          <Card>
            <CardHeader>
              <CardTitle>Skill proficiency</CardTitle>
            </CardHeader>
            <CardContent className="h-72 overflow-y-auto">
              <ul className="space-y-3">
                {[...content.skills]
                  .sort((a, b) => b.proficiency - a.proficiency)
                  .map((s) => (
                    <li key={s.slug} className="flex items-center gap-3 text-sm">
                      <span className="w-32 truncate">{s.name}</span>
                      <div className="h-2 flex-1 rounded-full bg-muted">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500"
                          style={{ width: `${s.proficiency}%` }}
                        />
                      </div>
                      <span className="w-9 text-right text-xs text-muted-foreground">
                        {s.proficiency}%
                      </span>
                    </li>
                  ))}
              </ul>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
