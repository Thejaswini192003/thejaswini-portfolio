import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, TrendingUp } from "lucide-react";
import { content, getExperience } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";

export function generateStaticParams() {
  return content.experience.map((e) => ({ slug: e.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const exp = getExperience((await params).slug);
  return { title: exp ? `${exp.role} @ ${exp.company}` : "Experience" };
}

export default async function ExperienceDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const exp = getExperience((await params).slug);
  if (!exp) notFound();

  return (
    <article className="mx-auto max-w-4xl px-4 py-16">
      <Link
        href="/browse"
        className="mb-8 inline-flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft className="h-4 w-4" /> Back to browse
      </Link>

      <p className="text-xs tracking-widest text-primary">WORK EXPERIENCE</p>
      <h1 className="mt-2 font-display text-4xl font-bold">{exp.role}</h1>
      <p className="mt-2 text-lg text-muted-foreground">
        {exp.company} · {exp.period}
      </p>

      <div className="mt-4 flex flex-wrap gap-2">
        {exp.tech.map((t) => (
          <Badge key={t}>{t}</Badge>
        ))}
      </div>

      <Card className="mt-10">
        <CardHeader>
          <CardTitle>What I did</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="space-y-3">
            {exp.highlights.map((h) => (
              <li key={h} className="flex gap-3 text-sm text-muted-foreground">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-primary" />
                {h}
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>

      <Card className="mt-6">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <TrendingUp className="h-5 w-5 text-primary" /> Business impact
          </CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-sm text-muted-foreground">{exp.impact}</p>
        </CardContent>
      </Card>
    </article>
  );
}
