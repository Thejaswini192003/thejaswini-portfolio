"use client";

import { motion } from "framer-motion";
import { ROLES, useRole, type Role } from "@/lib/role";
import { Avatar } from "@/components/avatar";

const TILE_COLORS: Record<Role, string> = {
  recruiter: "bg-blue-500",
  da: "bg-red-500",
  bi: "bg-amber-400",
  ds: "bg-emerald-500",
  de: "bg-cyan-500",
  ai: "bg-fuchsia-500",
};

const ORDER: Role[] = ["da", "bi", "ds", "de", "ai"];

function Face() {
  return (
    <svg viewBox="0 0 100 100" className="h-full w-full p-5" aria-hidden>
      <circle cx="32" cy="34" r="7" fill="white" />
      <circle cx="68" cy="34" r="7" fill="white" />
      <path d="M22 60 Q50 88 78 60" stroke="white" strokeWidth="9" fill="none" strokeLinecap="round" />
    </svg>
  );
}

export function Perspective() {
  const { role, setRole } = useRole();

  const pick = (r: Role) => {
    setRole(r);
    document.getElementById("home-content")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section
      className="flex min-h-[calc(100vh-3.5rem)] flex-col items-center justify-center bg-neutral-950 px-4 py-16 text-center"
      aria-labelledby="perspective-heading"
    >
      <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} className="mb-6">
        <Avatar className="h-28 w-28 rounded-full text-3xl ring-2 ring-white/20" />
      </motion.div>
      <motion.h1
        id="perspective-heading"
        initial={{ opacity: 0, y: 16 }}
        animate={{ opacity: 1, y: 0 }}
        className="font-display text-3xl font-semibold tracking-tight text-white sm:text-5xl"
      >
        Who do you want to hire?
      </motion.h1>
      <p className="mt-3 text-sm text-neutral-400 sm:text-base">
        Pick a profile — the whole portfolio adapts to your hiring lens.
      </p>

      <div className="mt-12 flex flex-wrap items-start justify-center gap-6 sm:gap-8">
        {ORDER.map((id, i) => {
          const r = ROLES.find((x) => x.id === id)!;
          return (
            <motion.button
              key={r.id}
              onClick={() => pick(r.id)}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.07 }}
              whileHover={{ scale: 1.08 }}
              className="group flex w-24 flex-col items-center gap-3 sm:w-32"
              aria-pressed={role === r.id}
            >
              <span
                className={`aspect-square w-full overflow-hidden rounded-lg ${TILE_COLORS[r.id]} ring-offset-2 ring-offset-neutral-950 transition group-hover:ring-4 group-hover:ring-white ${role === r.id ? "ring-4 ring-white" : ""}`}
              >
                <Face />
              </span>
              <span className="text-sm text-neutral-400 transition group-hover:text-white sm:text-base">
                {r.label}
              </span>
            </motion.button>
          );
        })}
      </div>

      {role && (
        <p className="mt-10 text-xs text-neutral-500">
          Viewing as <strong className="text-neutral-300">{ROLES.find((x) => x.id === role)?.label}</strong> ·{" "}
          <button className="underline hover:text-white" onClick={() => setRole(null)}>
            switch profile
          </button>
        </p>
      )}
    </section>
  );
}
