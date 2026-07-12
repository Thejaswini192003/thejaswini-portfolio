"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import { BookmarkPlus, BookmarkCheck, Mail, CalendarClock, MapPin, Briefcase, Star } from "lucide-react";
import { content } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";

function useShortlist() {
  const [list, setList] = useState<string[]>([]);
  useEffect(() => {
    try { setList(JSON.parse(window.localStorage.getItem("shortlist") ?? "[]")); } catch { /* ignore */ }
  }, []);
  const toggle = (slug: string) =>
    setList((prev) => {
      const next = prev.includes(slug) ? prev.filter((s) => s !== slug) : [...prev, slug];
      window.localStorage.setItem("shortlist", JSON.stringify(next));
      return next;
    });
  return { list, toggle };
}

export function Marketplace() {
  const { profile, projects } = content;
  const { list, toggle } = useShortlist();
  const shortlisted = projects.filter((p) => list.includes(p.slug));

  return (
    <div className="mx-auto max-w-6xl px-4 py-12">
      <motion.section initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="rounded-3xl border border-border bg-muted/30 p-8">
        <p className="text-sm font-medium text-primary">Available for immediate joining</p>
        <h1 className="mt-2 font-display text-4xl font-bold tracking-tight">Hire {profile.name.split(" ").pop()}</h1>
        <p className="mt-3 max-w-2xl text-muted-foreground">{profile.intro}</p>
        <div className="mt-4 flex flex-wrap gap-4 text-sm text-muted-foreground">
          <span className="inline-flex items-center gap-1.5"><MapPin className="h-4 w-4" aria-hidden /> {profile.location}</span>
          <span className="inline-flex items-center gap-1.5"><Briefcase className="h-4 w-4" aria-hidden /> Data Analyst · BI · AI</span>
          <span className="inline-flex items-center gap-1.5"><CalendarClock className="h-4 w-4" aria-hidden /> Notice period: immediate</span>
        </div>
        <div className="mt-6 flex flex-wrap gap-3">
          <Button asChild><a href={`mailto:${profile.email}?subject=Interview%20invitation`}>Hire Me</a></Button>
          <Button asChild variant="outline"><a href={`mailto:${profile.email}?subject=Schedule%20interview`}><CalendarClock className="mr-2 h-4 w-4" aria-hidden />Schedule Interview</a></Button>
          <Button asChild variant="ghost"><Link href="/contact"><Mail className="mr-2 h-4 w-4" aria-hidden />Contact</Link></Button>
        </div>
      </motion.section>

      <section className="mt-14" aria-labelledby="catalog-heading">
        <h2 id="catalog-heading" className="font-display text-2xl font-bold">Project Catalog</h2>
        <p className="text-sm text-muted-foreground">Browse like products. Shortlist what you want to discuss in the interview.</p>
        <div className="mt-6 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {projects.map((p) => {
            const saved = list.includes(p.slug);
            return (
              <motion.article key={p.slug} whileHover={{ y: -4 }} className="flex flex-col rounded-2xl border border-border p-5">
                <div className="flex items-start justify-between gap-2">
                  <h3 className="font-semibold leading-snug">{p.title}</h3>
                  <span className="inline-flex shrink-0 items-center gap-1 text-sm text-amber-500"><Star className="h-4 w-4 fill-current" aria-hidden />{p.rating}</span>
                </div>
                <p className="mt-2 line-clamp-3 text-sm text-muted-foreground">{p.solution}</p>
                <div className="mt-3 flex flex-wrap gap-1.5">
                  {p.tech.slice(0, 4).map((t) => <Badge key={t}>{t}</Badge>)}
                </div>
                <div className="mt-auto flex gap-2 pt-4">
                  <Button asChild size="sm" variant="outline"><Link href={`/projects/${p.slug}`}>View</Link></Button>
                  <Button size="sm" variant={saved ? "default" : "ghost"} onClick={() => toggle(p.slug)} aria-pressed={saved}>
                    {saved ? <BookmarkCheck className="mr-1.5 h-4 w-4" aria-hidden /> : <BookmarkPlus className="mr-1.5 h-4 w-4" aria-hidden />}
                    {saved ? "Shortlisted" : "Add to Hiring Shortlist"}
                  </Button>
                </div>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="mt-14 rounded-2xl border border-dashed border-border p-6" aria-labelledby="shortlist-heading">
        <h2 id="shortlist-heading" className="font-display text-xl font-bold">Your Hiring Shortlist ({shortlisted.length})</h2>
        {shortlisted.length === 0 ? (
          <p className="mt-2 text-sm text-muted-foreground">Nothing saved yet — shortlist projects above and bring this list to the interview.</p>
        ) : (
          <ul className="mt-3 space-y-2">
            {shortlisted.map((p) => (
              <li key={p.slug} className="flex items-center justify-between rounded-lg bg-muted/40 px-4 py-2 text-sm">
                <Link className="hover:underline" href={`/projects/${p.slug}`}>{p.title}</Link>
                <button className="text-muted-foreground hover:text-foreground" onClick={() => toggle(p.slug)} aria-label={`Remove ${p.title} from shortlist`}>Remove</button>
              </li>
            ))}
          </ul>
        )}
      </section>
    </div>
  );
}
