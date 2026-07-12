"use client";

import Link from "next/link";
import {
  BarChart3,
  Clapperboard,
  FileSearch,
  Headphones,
  Lightbulb,
  ShoppingBag,
  Users,
} from "lucide-react";
import { FadeIn, Stagger, staggerItem, motion } from "@/components/motion";

const sections = [
  {
    href: "/browse",
    icon: Clapperboard,
    title: "Streaming Resume",
    desc: "Browse my career like a streaming catalog — experience, projects, and skills as titles.",
  },
  {
    href: "/player",
    icon: Headphones,
    title: "Career Player",
    desc: "A music-player take on my journey: top tracks, playlists, and what's playing now.",
  },
  {
    href: "/projects",
    icon: ShoppingBag,
    title: "Project Store",
    desc: "Every project as a premium product — ratings, impact, and side-by-side comparison.",
  },
  {
    href: "/skills",
    icon: Lightbulb,
    title: "Skills Explorer",
    desc: "Search and filter an interactive catalog of skills with proficiency and proof.",
  },
  {
    href: "/assistant",
    icon: FileSearch,
    title: "Resume Assistant",
    desc: "Paste a job description and get an instant ATS-style match score.",
  },
  {
    href: "/dashboard",
    icon: BarChart3,
    title: "Analytics Dashboard",
    desc: "An executive dashboard of my career — because I analyze everything, including me.",
  },
  {
    href: "/community",
    icon: Users,
    title: "Community",
    desc: "Volunteering, writing, teaching, and 600+ member community contributions.",
  },
];

export function SectionGrid() {
  return (
    <section className="mx-auto max-w-7xl px-4 pb-24">
      <FadeIn>
        <h2 className="mb-2 text-center font-display text-3xl font-bold">
          Choose your experience
        </h2>
        <p className="mb-10 text-center text-muted-foreground">
          One career, many ways to explore it.
        </p>
      </FadeIn>
      <Stagger className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {sections.map((s) => (
          <motion.div key={s.href} variants={staggerItem}>
            <Link
              href={s.href}
              className="group block h-full rounded-2xl border border-border bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-xl hover:shadow-primary/10"
            >
              <s.icon className="mb-4 h-8 w-8 text-primary transition-transform group-hover:scale-110" />
              <h3 className="font-display text-lg font-semibold">{s.title}</h3>
              <p className="mt-2 text-sm text-muted-foreground">{s.desc}</p>
            </Link>
          </motion.div>
        ))}
      </Stagger>
    </section>
  );
}
