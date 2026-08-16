"use client";

import Link from "next/link";
import { useState } from "react";
import { Github, ExternalLink, Linkedin, ArrowRight, ImageIcon } from "lucide-react";
import { content } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { FadeIn, Stagger, staggerItem, motion } from "@/components/motion";

type Project = (typeof content.projects)[number] & {
  image?: string;
  linkedin?: string;
};

function Thumb({ src, title }: { src?: string; title: string }) {
  const [broken, setBroken] = useState(false);
  if (!src || broken)
    return (
      <div className="flex h-40 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 px-4 text-center font-display text-base font-semibold text-primary">
        <ImageIcon className="mr-2 h-4 w-4 opacity-60" aria-hidden />
        {title.split("—")[0].trim()}
      </div>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={`${title} screenshot`}
      loading="lazy"
      onError={() => setBroken(true)}
      className="h-40 w-full rounded-xl object-cover"
    />
  );
}

export function ProjectStore() {
  const projects = content.projects as Project[];

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24">
      <FadeIn>
        <h1 className="font-display text-4xl font-bold">Projects</h1>
        <p className="mt-2 max-w-2xl text-muted-foreground">
          Analytics work end to end — the business problem, what I built, and the measurable result.
        </p>
      </FadeIn>

      <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <motion.article
            key={p.slug}
            variants={staggerItem}
            className="group flex flex-col rounded-2xl border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
          >
            <Thumb src={p.image} title={p.title} />

            <div className="mt-4 flex items-center justify-between">
              <span className="text-xs text-muted-foreground">{p.period}</span>
              <span className="rounded-full bg-muted px-2 py-0.5 text-[10px] font-medium">
                {(p as { category?: string }).category}
              </span>
            </div>

            <h2 className="mt-2 font-display text-base font-semibold leading-snug">{p.title}</h2>
            <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">{p.solution}</p>

            <div className="mt-3 flex flex-wrap gap-1">
              {p.tech.slice(0, 4).map((t) => (
                <Badge key={t} className="text-[10px]">{t}</Badge>
              ))}
            </div>

            <Link
              href={`/projects/${p.slug}`}
              className="mt-4 inline-flex items-center justify-center gap-1.5 rounded-full bg-primary py-2 text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
            >
              View case study <ArrowRight className="h-4 w-4" aria-hidden />
            </Link>

            <div className="mt-2 flex items-center justify-center gap-1">
              {p.github && (
                <a
                  href={p.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Github className="h-3.5 w-3.5" aria-hidden /> Code
                </a>
              )}
              {p.demo && (
                <a
                  href={p.demo}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <ExternalLink className="h-3.5 w-3.5" aria-hidden /> Demo
                </a>
              )}
              {p.linkedin && (
                <a
                  href={p.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:bg-muted hover:text-foreground"
                >
                  <Linkedin className="h-3.5 w-3.5" aria-hidden /> Post
                </a>
              )}
            </div>
          </motion.article>
        ))}
      </Stagger>
    </div>
  );
}
