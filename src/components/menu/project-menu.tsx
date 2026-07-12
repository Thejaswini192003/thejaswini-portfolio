"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Github, ExternalLink } from "lucide-react";
import { content } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";

const CATEGORY_ICONS: Record<string, string> = {
  "Dashboard Kitchen": "🍽",
  "Python Lab": "🐍",
  "Power BI House": "📊",
  "SQL Café": "🗄",
  "AI Studio": "🤖",
  "ML Hub": "📈",
};

export function ProjectMenu() {
  type Proj = (typeof content.projects)[number];
  const projects = content.projects as Proj[];

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="font-display text-4xl font-bold tracking-tight">Project <span className="text-gradient">Menu</span></h1>
      <p className="mt-2 max-w-xl text-muted-foreground">Every project served by specialty. Pick a station, see what&apos;s cooking.</p>
      <div className="mt-10 grid gap-5 md:grid-cols-2 xl:grid-cols-3">
        {projects.map((p) => {
          const cat = (p as { category?: string }).category ?? "Dashboard Kitchen";
          return (
            <motion.article
              key={p.slug}
              whileHover={{ y: -4 }}
              className="flex flex-col rounded-2xl border border-border p-5"
            >
              <span className="inline-flex w-fit items-center gap-1.5 rounded-full bg-muted px-3 py-1 text-xs font-medium">
                <span aria-hidden>{CATEGORY_ICONS[cat] ?? "🍽"}</span>{cat}
              </span>
              <h3 className="mt-3 font-semibold leading-snug">{p.title}</h3>
              <dl className="mt-3 space-y-2 text-sm">
                <div><dt className="font-medium text-muted-foreground">Business problem</dt><dd>{p.problem}</dd></div>
                <div><dt className="font-medium text-muted-foreground">Solution</dt><dd>{p.solution}</dd></div>
              </dl>
              <div className="mt-3 flex flex-wrap gap-1.5">{p.tech.slice(0, 4).map((t) => <Badge key={t}>{t}</Badge>)}</div>
              <div className="mt-auto flex gap-2 pt-4">
                <Button asChild size="sm"><Link href={`/projects/${p.slug}`}>View Project</Link></Button>
                {p.github && <Button asChild size="sm" variant="outline"><a href={p.github} target="_blank" rel="noreferrer"><Github className="mr-1.5 h-4 w-4" aria-hidden />Code</a></Button>}
                {p.demo && <Button asChild size="sm" variant="outline"><a href={p.demo} target="_blank" rel="noreferrer"><ExternalLink className="mr-1.5 h-4 w-4" aria-hidden />Live Demo</a></Button>}
              </div>
            </motion.article>
          );
        })}
      </div>
    </div>
  );
}
