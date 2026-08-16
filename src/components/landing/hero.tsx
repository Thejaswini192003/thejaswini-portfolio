"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Mail } from "lucide-react";
import { content } from "@/lib/content";
import { Avatar } from "@/components/avatar";
import { buttonClass } from "@/components/ui/button";

const STACK = ["Power BI", "SQL", "Excel", "Python", "DAX"];

const PROOF = [
  { value: "70%", label: "data accuracy gain" },
  { value: "20%", label: "operational cost cut" },
  { value: "5+", label: "dashboards shipped" },
];

export function Hero() {
  const { profile } = content;

  return (
    <section className="relative flex min-h-[88vh] items-center overflow-hidden">
      <div aria-hidden className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute left-1/4 top-1/4 h-96 w-96 rounded-full bg-primary/20 blur-3xl animate-aurora" />
        <div className="absolute bottom-1/4 right-1/4 h-80 w-80 rounded-full bg-fuchsia-500/15 blur-3xl animate-aurora [animation-delay:-7s]" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_40%,hsl(var(--background))_100%)]" />
      </div>

      <div className="mx-auto max-w-4xl px-4 py-24 text-center">
        <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mb-8 flex justify-center">
          <Avatar className="h-28 w-28 rounded-full text-3xl ring-2 ring-primary/30" />
        </motion.div>

        <motion.h1
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7 }}
          className="font-display text-4xl font-bold tracking-tight md:text-6xl"
        >
          {profile.name}
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="mt-3 font-display text-xl font-medium text-gradient md:text-2xl"
        >
          Data Analyst · Power BI · SQL · Python
        </motion.p>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.3 }}
          className="mx-auto mt-5 max-w-2xl text-balance text-muted-foreground md:text-lg"
        >
          {profile.tagline}
        </motion.p>

        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.45 }}
          className="mt-6 flex flex-wrap justify-center gap-2"
        >
          {STACK.map((w) => (
            <span key={w} className="rounded-full border border-border px-3 py-1 text-xs text-muted-foreground">{w}</span>
          ))}
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-10 flex flex-wrap justify-center gap-3"
        >
          <Link href="/projects" className={buttonClass("default")}>
            View my projects <ArrowRight className="h-4 w-4" />
          </Link>
          <Link href="/contact" className={buttonClass("outline")}>
            <Mail className="h-4 w-4" /> Get in touch
          </Link>
        </motion.div>

        <motion.dl
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.75 }}
          className="mx-auto mt-16 grid max-w-lg grid-cols-3 gap-6"
        >
          {PROOF.map((s) => (
            <div key={s.label}>
              <dt className="font-display text-2xl font-bold text-primary md:text-3xl">{s.value}</dt>
              <dd className="mt-1 text-xs text-muted-foreground">{s.label}</dd>
            </div>
          ))}
        </motion.dl>
      </div>
    </section>
  );
}
