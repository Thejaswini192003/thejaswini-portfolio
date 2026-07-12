"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Play } from "lucide-react";
import { content } from "@/lib/content";
import { buttonClass } from "@/components/ui/button";

const words = ["SQL", "Power BI", "Python", "Excel", "Machine Learning"];

export function Hero() {
  const { profile } = content;

  return (
    <section className="relative flex min-h-[92vh] items-center overflow-hidden">
      {/* Motion background */}
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-aurora" />
        <div className="absolute right-1/4 bottom-1/4 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl animate-aurora [animation-delay:-7s]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,hsl(var(--background))_100%)]" />
      </div>

      <div className="mx-auto max-w-5xl px-4 py-24 text-center">
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.2 }}
          className="mb-6 inline-block rounded-full border border-border bg-muted/50 px-4 py-1.5 text-xs tracking-widest text-muted-foreground"
        >
          NOW STREAMING · A DATA STORY
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.21, 0.47, 0.32, 0.98] }}
          className="font-display text-5xl font-bold tracking-tight md:text-7xl"
        >
          {profile.name}
        </motion.h1>

        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25, duration: 0.7 }}
          className="mt-4 font-display text-xl font-medium text-gradient md:text-3xl"
        >
          {profile.title}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.5 }}
          className="mx-auto mt-6 max-w-2xl text-balance text-muted-foreground md:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="mt-6 flex flex-wrap justify-center gap-2"
        >
          {words.map((w, i) => (
            <motion.span
              key={w}
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.8 + i * 0.1 }}
              className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground"
            >
              {w}
            </motion.span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <Link href="/player" className={buttonClass("default")}>
            <Play className="h-4 w-4" /> Play my career
          </Link>
          <Link href="/browse" className={buttonClass("outline")}>
            Browse the catalog <ArrowRight className="h-4 w-4" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
