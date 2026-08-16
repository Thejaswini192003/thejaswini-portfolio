"use client";

import { useState } from "react";

/** Project screenshot with graceful fallback when the image file isn't present yet. */
export function ProjectShot({ src, title }: { src?: string; title: string }) {
  const [broken, setBroken] = useState(false);
  if (!src || broken) return null;
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={src}
      alt={`${title} screenshot`}
      onError={() => setBroken(true)}
      className="mt-8 w-full rounded-2xl border border-border object-cover"
    />
  );
}
