import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Award, Briefcase, Wrench } from "lucide-react";
import { content, getSkill, relatedProjects } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function generateStaticParams() {
  return content.skills.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const s = getSkill((await params).slug);
  return { title: s?.name ?? "Skill" };
}

export default async function SkillDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const s = getSkill((await params).slug);
  if (!s) notFound();

  const projects = relatedProjects(s.projects);

  return (
    <article className="mx-auto max-w-4xl px-4 py-16">
      <Link
        href="/skills"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to explorer
      </Link>

      <Badge>{s.category}</Badge>
      <h1 className="mt-3 font-display text-4xl font-bold">{s.name}</h1>
      <p className="mt-2 text-muted-foreground">
        {s.years} year{s.years > 1 ? "s" : ""} of hands-on experience
      </p>

      <div className="mt-6 max-w-md">
        <div className="mb-1 flex justify-between text-sm">
          <span className="text-muted-foreground">Proficiency</span>
          <span className="font-medium">{s.proficiency}%</span>
        </div>
        <div className="h-2.5 rounded-full bg-muted">
          <div
            className="h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500"
            style={{ width: `${s.proficiency}%` }}
          />
        </div>
      </div>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Wrench className="h-5 w-5 text-primary" /> Tools & techniques
          </CardTitle>
        </CardHeader>
        <CardContent className="flex flex-wrap gap-2">
          {s.tools.map((t) => (
            <Badge key={t}>{t}</Badge>
          ))}
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Briefcase className="h-5 w-5 text-primary" /> Business applications
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{s.applications}</p>
        </CardContent>
      </Card>

      {s.certifications.length > 0 && (
        <Card className="mt-6">
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Award className="h-5 w-5 text-primary" /> Certifications
            </CardTitle>
          </CardHeader>
          <CardContent>
            <ul className="space-y-2 text-sm text-muted-foreground">
              {s.certifications.map((c) => (
                <li key={c}>{c}</li>
              ))}
            </ul>
          </CardContent>
        </Card>
      )}

      {projects.length > 0 && (
        <section className="mt-12">
          <h2 className="mb-4 font-display text-xl font-semibold">
            Projects using {s.name}
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {projects.map((p) => (
              <Link
                key={p.slug}
                href={`/projects/${p.slug}`}
                className="rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:border-primary/50"
              >
                <p className="font-display text-sm font-semibold">{p.title}</p>
                <p className="mt-1 line-clamp-2 text-xs text-muted-foreground">
                  {p.impact}
                </p>
              </Link>
            ))}
          </div>
        </section>
      )}
    </article>
  );
}
