"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Scale, Star, X } from "lucide-react";
import { content, type Project } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { FadeIn, Stagger, staggerItem, motion } from "@/components/motion";
import { cn } from "@/lib/utils";

function Stars({ rating }: { rating: number }) {
  return (
    <span className="inline-flex items-center gap-1 text-amber-500" aria-label={`Rated ${rating} out of 5`}>
      <Star className="h-3.5 w-3.5 fill-current" />
      <span className="text-xs font-medium">{rating.toFixed(1)}</span>
    </span>
  );
}

export function ProjectStore() {
  const { projects } = content;
  const [compare, setCompare] = useState<string[]>([]);

  const compared = useMemo(
    () => projects.filter((p) => compare.includes(p.slug)),
    [projects, compare],
  );

  function toggleCompare(slug: string) {
    setCompare((c) =>
      c.includes(slug) ? c.filter((s) => s !== slug) : c.length < 3 ? [...c, slug] : c,
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-32">
      <FadeIn>
        <h1 className="font-display text-4xl font-bold">Project Store</h1>
        <p className="mt-2 text-muted-foreground">
          Every project, presented like a premium product. Select up to 3 to compare.
        </p>
      </FadeIn>

      <Stagger className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((p) => (
          <motion.article
            key={p.slug}
            variants={staggerItem}
            className={cn(
              "group flex flex-col rounded-2xl border bg-card p-5 transition-all hover:-translate-y-1 hover:shadow-xl hover:shadow-primary/10",
              compare.includes(p.slug) ? "border-primary" : "border-border",
            )}
          >
            <div className="mb-4 flex h-32 items-center justify-center rounded-xl bg-gradient-to-br from-primary/15 to-fuchsia-500/10 font-display text-lg font-semibold text-primary">
              {p.title.split("—")[0].trim()}
            </div>
            <div className="flex items-center justify-between">
              <Stars rating={p.rating} />
              <span className="text-xs text-muted-foreground">{p.period}</span>
            </div>
            <h2 className="mt-2 font-display text-base font-semibold">{p.title}</h2>
            <p className="mt-2 line-clamp-3 flex-1 text-sm text-muted-foreground">
              {p.solution}
            </p>
            <div className="mt-3 flex flex-wrap gap-1">
              {p.tech.slice(0, 4).map((t) => (
                <Badge key={t} className="text-[10px]">{t}</Badge>
              ))}
            </div>
            <div className="mt-4 flex gap-2">
              <Link
                href={`/projects/${p.slug}`}
                className="flex-1 rounded-full bg-primary py-2 text-center text-sm font-medium text-primary-foreground transition-opacity hover:opacity-90"
              >
                View details
              </Link>
              <Button
                variant="outline"
                onClick={() => toggleCompare(p.slug)}
                aria-pressed={compare.includes(p.slug)}
                aria-label={`Compare ${p.title}`}
              >
                <Scale className="h-4 w-4" />
              </Button>
            </div>
          </motion.article>
        ))}
      </Stagger>

      {/* Compare tray */}
      {compared.length > 0 && (
        <motion.div
          initial={{ y: 100, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/90 backdrop-blur-xl"
        >
          <div className="mx-auto max-w-7xl overflow-x-auto px-4 py-4">
            <div className="mb-3 flex items-center justify-between">
              <p className="text-sm font-medium">
                Comparing {compared.length} project{compared.length > 1 ? "s" : ""}
              </p>
              <button
                onClick={() => setCompare([])}
                className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground"
              >
                <X className="h-3.5 w-3.5" /> Clear
              </button>
            </div>
            <div className="grid min-w-[640px] gap-4" style={{ gridTemplateColumns: `repeat(${compared.length}, 1fr)` }}>
              {compared.map((p: Project) => (
                <div key={p.slug} className="rounded-xl border border-border bg-card p-4 text-xs">
                  <p className="font-display text-sm font-semibold">{p.title}</p>
                  <p className="mt-2"><span className="text-muted-foreground">Rating:</span> {p.rating}</p>
                  <p className="mt-1"><span className="text-muted-foreground">Stack:</span> {p.tech.join(", ")}</p>
                  <p className="mt-1"><span className="text-muted-foreground">Impact:</span> {p.impact}</p>
                </div>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </div>
  );
}
