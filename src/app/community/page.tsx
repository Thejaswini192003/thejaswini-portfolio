import type { Metadata } from "next";
import { Award, Mic2, PenLine, Presentation, Users } from "lucide-react";
import { content } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/motion";

export const metadata: Metadata = {
  title: "Community",
  description: "Volunteering, writing, teaching, and community contributions.",
};

const icons: Record<string, typeof Users> = {
  Volunteering: Users,
  Event: Mic2,
  Writing: PenLine,
  Teaching: Presentation,
};

export default function CommunityPage() {
  const { community, certifications } = content;

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 pb-24">
      <FadeIn>
        <h1 className="font-display text-4xl font-bold">Community & Beyond</h1>
        <p className="mt-2 text-muted-foreground">
          The work between the work — teaching, writing, volunteering, and showing up.
        </p>
      </FadeIn>

      <div className="mt-10 grid gap-5 sm:grid-cols-2">
        {community.map((c, i) => {
          const Icon = icons[c.type] ?? Users;
          return (
            <FadeIn key={c.title} delay={i * 0.05}>
              <Card className="h-full">
                <CardHeader>
                  <Badge className="mb-2 w-fit">{c.type}</Badge>
                  <CardTitle className="flex items-start gap-2 text-base">
                    <Icon className="mt-0.5 h-5 w-5 shrink-0 text-primary" />
                    {c.title}
                  </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-xs text-muted-foreground">{c.period}</p>
                  <p className="mt-2 text-sm text-muted-foreground">{c.description}</p>
                </CardContent>
              </Card>
            </FadeIn>
          );
        })}
      </div>

      <FadeIn className="mt-14">
        <h2 className="mb-4 font-display text-xl font-semibold">Certifications</h2>
        <ul className="divide-y divide-border overflow-hidden rounded-2xl border border-border bg-card">
          {certifications.map((c) => (
            <li key={c.name} className="flex items-center gap-4 p-4">
              <Award className="h-5 w-5 shrink-0 text-primary" />
              <div className="min-w-0 flex-1">
                <p className="text-sm font-medium">{c.name}</p>
                <p className="text-xs text-muted-foreground">{c.issuer}</p>
              </div>
              <span className="text-xs text-muted-foreground">{c.date}</span>
            </li>
          ))}
        </ul>
      </FadeIn>
    </div>
  );
}
