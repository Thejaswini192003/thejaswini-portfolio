"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Badge } from "@/components/ui/badge";

export interface RowItem {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  tags: string[];
  href?: string;
}

function CardInner({ item }: { item: RowItem }) {
  return (
    <>
      <div className="mb-3 h-1.5 w-10 rounded-full bg-gradient-to-r from-primary to-fuchsia-500" />
      <h3 className="line-clamp-2 font-display text-sm font-semibold">
        {item.title}
      </h3>
      <p className="mt-1 text-xs text-muted-foreground">{item.subtitle}</p>
      <p className="mt-2 line-clamp-3 text-xs text-muted-foreground/80">
        {item.description}
      </p>
      <div className="mt-3 flex flex-wrap gap-1">
        {item.tags.map((t) => (
          <Badge key={t} className="text-[10px]">
            {t}
          </Badge>
        ))}
      </div>
    </>
  );
}

export function Row({ title, items }: { title: string; items: RowItem[] }) {
  const cardClass =
    "block h-full w-64 shrink-0 snap-start rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:border-primary/60 hover:shadow-lg hover:shadow-primary/10";
  return (
    <section aria-label={title}>
      <h2 className="mb-4 font-display text-xl font-semibold">{title}</h2>
      <div className="flex snap-x gap-4 overflow-x-auto pb-4 [scrollbar-width:thin]">
        {items.map((item, i) => (
          <motion.div
            key={item.id}
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ delay: Math.min(i * 0.06, 0.4), duration: 0.5 }}
            className="shrink-0"
          >
            {item.href ? (
              <Link href={item.href} className={cardClass}>
                <CardInner item={item} />
              </Link>
            ) : (
              <div className={cardClass}>
                <CardInner item={item} />
              </div>
            )}
          </motion.div>
        ))}
      </div>
    </section>
  );
}
