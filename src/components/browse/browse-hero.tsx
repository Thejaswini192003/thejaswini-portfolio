"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Info, Play } from "lucide-react";
import { content } from "@/lib/content";
import { buttonClass } from "@/components/ui/button";

export function BrowseHero() {
  const featured = content.projects.find((p) => p.featured) ?? content.projects[0];

  return (
    <section className="relative mb-12 overflow-hidden">
      <div
        aria-hidden
        className="absolute inset-0 -z-10 bg-gradient-to-b from-primary/15 via-transparent to-transparent"
      />
      <div className="mx-auto max-w-7xl px-4 py-20">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-xs tracking-widest text-primary"
        >
          FEATURED TITLE
        </motion.p>
        <motion.h1
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="mt-3 max-w-2xl font-display text-4xl font-bold md:text-5xl"
        >
          {featured.title}
        </motion.h1>
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mt-4 max-w-xl text-muted-foreground"
        >
          {featured.solution}
        </motion.p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-6 flex gap-3"
        >
          <Link href={`/projects/${featured.slug}`} className={buttonClass("default")}>
            <Play className="h-4 w-4" /> View project
          </Link>
          <Link href="/projects" className={buttonClass("outline")}>
            <Info className="h-4 w-4" /> All projects
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
