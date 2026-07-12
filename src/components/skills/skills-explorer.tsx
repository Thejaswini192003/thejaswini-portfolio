"use client";

import Link from "next/link";
import { useMemo, useState } from "react";
import { Search } from "lucide-react";
import { content } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { FadeIn, motion } from "@/components/motion";
import { cn } from "@/lib/utils";

export function SkillsExplorer() {
  const { skills } = content;
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState<string>("All");

  const categories = useMemo(
    () => ["All", ...Array.from(new Set(skills.map((s) => s.category)))],
    [skills],
  );

  const filtered = useMemo(() => {
    const q = query.toLowerCase();
    return skills.filter(
      (s) =>
        (category === "All" || s.category === category) &&
        (s.name.toLowerCase().includes(q) ||
          s.tools.some((t) => t.toLowerCase().includes(q))),
    );
  }, [skills, query, category]);

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 pb-24">
      <FadeIn>
        <h1 className="font-display text-4xl font-bold">Skills Explorer</h1>
        <p className="mt-2 text-muted-foreground">
          Search, filter, and drill into every skill — with proficiency, tools, and proof.
        </p>
      </FadeIn>

      <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
        <div className="relative flex-1">
          <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
          <input
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search skills or tools…"
            aria-label="Search skills"
            className="h-11 w-full rounded-full border border-border bg-card pl-10 pr-4 text-sm outline-none transition-colors focus:border-primary"
          />
        </div>
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={cn(
                "rounded-full border px-4 py-1.5 text-sm transition-colors",
                category === c
                  ? "border-primary bg-primary text-primary-foreground"
                  : "border-border hover:bg-muted",
              )}
            >
              {c}
            </button>
          ))}
        </div>
      </div>

      <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {filtered.map((s, i) => (
          <motion.div
            key={s.slug}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: Math.min(i * 0.05, 0.3) }}
          >
            <Link
              href={`/skills/${s.slug}`}
              className="block h-full rounded-2xl border border-border bg-card p-5 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-lg hover:shadow-primary/10"
            >
              <div className="flex items-center justify-between">
                <h2 className="font-display text-lg font-semibold">{s.name}</h2>
                <Badge className="text-[10px]">{s.category}</Badge>
              </div>
              <div className="mt-4">
                <div className="mb-1 flex justify-between text-xs text-muted-foreground">
                  <span>Proficiency</span>
                  <span>{s.proficiency}%</span>
                </div>
                <div className="h-2 rounded-full bg-muted">
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${s.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.8, ease: "easeOut" }}
                    className="h-full rounded-full bg-gradient-to-r from-primary to-fuchsia-500"
                  />
                </div>
              </div>
              <p className="mt-3 text-xs text-muted-foreground">
                {s.tools.slice(0, 3).join(", ")}
              </p>
            </Link>
          </motion.div>
        ))}
      </div>

      {filtered.length === 0 && (
        <p className="mt-12 text-center text-muted-foreground">
          No skills match “{query}”. Try another search.
        </p>
      )}
    </div>
  );
}
