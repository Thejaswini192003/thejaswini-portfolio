"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { motion } from "framer-motion";
import {
  Award,
  BookOpen,
  Briefcase,
  FolderKanban,
  GraduationCap,
  Pause,
  Play,
  SkipBack,
  SkipForward,
  Users,
} from "lucide-react";
import { content } from "@/lib/content";
import { Avatar } from "@/components/avatar";
import { FadeIn } from "@/components/motion";
import { cn } from "@/lib/utils";

const playlists = [
  { name: "Projects", icon: FolderKanban, href: "/projects", count: content.projects.length },
  { name: "Skills", icon: GraduationCap, href: "/skills", count: content.skills.length },
  { name: "Experience", icon: Briefcase, href: "/browse", count: content.experience.length },
  { name: "Certifications", icon: Award, href: "/browse", count: content.certifications.length },
  { name: "Learning Journey", icon: BookOpen, href: "/dashboard", count: 12 },
];

const recentlyPlayed = [
  { label: "Latest Project", title: "MLverse — Learn ML Visually", href: "/projects/mlverse" },
  { label: "Latest Build", title: "Research-X-AI Copilot", href: "/projects/research-x-ai" },
  { label: "Latest Certification", title: "Microsoft Fabric Mini", href: "/browse" },
  { label: "Latest Role", title: "Data Analytics Trainer @ Windesk", href: "/browse/experience/windesk-trainer" },
];

function Waveform({ playing }: { playing: boolean }) {
  const bars = [40, 70, 55, 90, 60, 80, 45, 75, 65, 50, 85, 58, 72, 48, 66];
  return (
    <div className="flex h-12 items-end gap-1" aria-hidden>
      {bars.map((h, i) => (
        <motion.span
          key={i}
          className="w-1.5 rounded-full bg-primary/80"
          animate={
            playing
              ? { height: [`${h * 0.4}%`, `${h}%`, `${h * 0.5}%`] }
              : { height: `${h * 0.4}%` }
          }
          transition={
            playing
              ? { repeat: Infinity, duration: 0.8 + (i % 5) * 0.15, ease: "easeInOut" }
              : { duration: 0.3 }
          }
        />
      ))}
    </div>
  );
}

const AUDIO_SRC = "/audio/career.m4a";

function fmt(t: number) {
  if (!Number.isFinite(t)) return "0:00";
  const m = Math.floor(t / 60);
  const s = Math.floor(t % 60);
  return `${m}:${s.toString().padStart(2, "0")}`;
}

export function CareerPlayer() {
  const [playing, setPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const [time, setTime] = useState(0);
  const [duration, setDuration] = useState(0);
  const [audioOk, setAudioOk] = useState(true);
  const audioRef = useRef<HTMLAudioElement>(null);
  const { profile, skills } = content;

  const toggle = () => {
    const a = audioRef.current;
    if (!a || !audioOk) return;
    if (a.paused) a.play().catch(() => setAudioOk(false));
    else a.pause();
  };

  const seekBy = (delta: number) => {
    const a = audioRef.current;
    if (a) a.currentTime = Math.max(0, Math.min(a.duration || 0, a.currentTime + delta));
  };

  const seekTo = (e: React.MouseEvent<HTMLDivElement>) => {
    const a = audioRef.current;
    if (!a || !a.duration) return;
    const rect = e.currentTarget.getBoundingClientRect();
    a.currentTime = ((e.clientX - rect.left) / rect.width) * a.duration;
  };

  const topTracks = [...skills].sort((a, b) => b.proficiency - a.proficiency);

  return (
    <div className="mx-auto max-w-6xl px-4 py-12 pb-24">
      {/* Now playing */}
      <FadeIn>
        <section
          aria-label="Now playing"
          className="rounded-3xl border border-border bg-gradient-to-br from-primary/10 via-card to-card p-8"
        >
          <audio
            ref={audioRef}
            src={AUDIO_SRC}
            preload="metadata"
            onPlay={() => setPlaying(true)}
            onPause={() => setPlaying(false)}
            onEnded={() => setPlaying(false)}
            onLoadedMetadata={(e) => setDuration(e.currentTarget.duration)}
            onError={() => setAudioOk(false)}
            onTimeUpdate={(e) => {
              const a = e.currentTarget;
              setTime(a.currentTime);
              setProgress(a.duration ? (a.currentTime / a.duration) * 100 : 0);
            }}
          />
          <p className="text-xs tracking-widest text-primary">NOW PLAYING</p>
          <div className="mt-4 flex flex-col gap-8 md:flex-row md:items-center">
            <Avatar className="h-32 w-32 shrink-0 rounded-2xl text-4xl shadow-xl shadow-primary/25" />
            <div className="min-w-0 flex-1">
              <h1 className="font-display text-3xl font-bold">{profile.name}</h1>
              <p className="mt-1 text-primary">{profile.title}</p>
              <p className="mt-3 max-w-xl text-sm text-muted-foreground">
                {profile.intro}
              </p>
            </div>
            <Waveform playing={playing} />
          </div>

          {/* Progress + controls */}
          <div className="mt-8">
            <div
              onClick={seekTo}
              className="h-1.5 w-full cursor-pointer overflow-hidden rounded-full bg-muted"
              role="progressbar"
              aria-valuenow={Math.round(progress)}
              aria-valuemin={0}
              aria-valuemax={100}
              aria-label="Career progress"
            >
              <div
                className="h-full rounded-full bg-primary transition-[width]"
                style={{ width: `${progress}%` }}
              />
            </div>
            <div className="mt-1 flex justify-between text-xs text-muted-foreground">
              <span>{audioOk ? `${fmt(time)} · The $54M Data Analyst` : "2021 · First dataset"}</span>
              <span>{audioOk ? fmt(duration) : "2026 · Still curious"}</span>
            </div>
            <div className="mt-4 flex items-center justify-center gap-4">
              <button onClick={() => seekBy(-10)} className="rounded-full p-2 hover:bg-muted" aria-label="Back 10 seconds">
                <SkipBack className="h-5 w-5" />
              </button>
              <button
                onClick={toggle}
                className="rounded-full bg-primary p-4 text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105"
                aria-label={playing ? "Pause" : "Play"}
              >
                {playing ? <Pause className="h-6 w-6" /> : <Play className="h-6 w-6" />}
              </button>
              <button onClick={() => seekBy(10)} className="rounded-full p-2 hover:bg-muted" aria-label="Forward 10 seconds">
                <SkipForward className="h-5 w-5" />
              </button>
            </div>
          </div>
        </section>
      </FadeIn>

      {/* Playlists */}
      <FadeIn className="mt-14">
        <h2 className="mb-4 font-display text-xl font-semibold">Career playlists</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {playlists.map((p) => (
            <Link
              key={p.name}
              href={p.href}
              className="group flex items-center gap-4 rounded-xl border border-border bg-card p-4 transition-all hover:border-primary/50 hover:bg-muted/50"
            >
              <div className="rounded-lg bg-primary/10 p-3 text-primary transition-transform group-hover:scale-110">
                <p.icon className="h-5 w-5" />
              </div>
              <div>
                <p className="font-medium">{p.name}</p>
                <p className="text-xs text-muted-foreground">{p.count} tracks</p>
              </div>
            </Link>
          ))}
        </div>
      </FadeIn>

      {/* Top tracks */}
      <FadeIn className="mt-14">
        <h2 className="mb-4 font-display text-xl font-semibold">Top tracks</h2>
        <ol className="divide-y divide-border rounded-2xl border border-border bg-card">
          {topTracks.slice(0, 7).map((s, i) => (
            <li key={s.slug}>
              <Link
                href={`/skills/${s.slug}`}
                className={cn(
                  "flex items-center gap-4 p-4 transition-colors hover:bg-muted/60",
                  i === 0 && "rounded-t-2xl",
                )}
              >
                <span className="w-6 text-center font-display text-sm text-muted-foreground">
                  {i + 1}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="font-medium">{s.name}</p>
                  <p className="truncate text-xs text-muted-foreground">
                    {s.tools.join(" · ")}
                  </p>
                </div>
                <div className="hidden w-32 sm:block">
                  <div className="h-1 rounded-full bg-muted">
                    <div
                      className="h-full rounded-full bg-primary"
                      style={{ width: `${s.proficiency}%` }}
                    />
                  </div>
                </div>
                <span className="w-10 text-right text-xs text-muted-foreground">
                  {s.proficiency}%
                </span>
              </Link>
            </li>
          ))}
        </ol>
      </FadeIn>

      {/* Recently played */}
      <FadeIn className="mt-14">
        <h2 className="mb-4 font-display text-xl font-semibold">Recently played</h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-5">
          {recentlyPlayed.map((r) => (
            <Link
              key={r.label}
              href={r.href}
              className="rounded-xl border border-border bg-card p-4 transition-all hover:-translate-y-1 hover:border-primary/50"
            >
              <p className="text-[10px] tracking-widest text-primary">
                {r.label.toUpperCase()}
              </p>
              <p className="mt-2 text-sm font-medium">{r.title}</p>
            </Link>
          ))}
        </div>
      </FadeIn>
    </div>
  );
}
