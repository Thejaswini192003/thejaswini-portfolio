"use client";

import { useState } from "react";
import { content } from "@/lib/content";

/** Profile photo (from content/profile.json -> public/photo.jpg). Falls back to initials until the image exists. */
export function Avatar({ className = "" }: { className?: string }) {
  const [failed, setFailed] = useState(false);
  const { profile } = content;
  const photo = (profile as { photo?: string }).photo;
  if (!photo || failed)
    return (
      <span className={`flex items-center justify-center bg-gradient-to-br from-primary to-fuchsia-500 font-display font-bold text-white ${className}`} aria-hidden>
        {profile.name.split(" ").map((w) => w[0]).slice(-1)}
      </span>
    );
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img src={photo} alt={`Portrait of ${profile.name}`} className={`object-cover ${className}`} onError={() => setFailed(true)} />
  );
}
