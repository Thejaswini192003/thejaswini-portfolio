import Link from "next/link";
import { Github, Linkedin, Mail, PenLine } from "lucide-react";
import { content } from "@/lib/content";

export function Footer() {
  const { profile } = content;
  return (
    <footer className="border-t border-border/50 py-10">
      <div className="mx-auto flex max-w-7xl flex-col items-center gap-4 px-4 text-center">
        <p className="font-display text-sm text-muted-foreground">
          Built with curiosity by {profile.name} · {new Date().getFullYear()}
        </p>
        <div className="flex gap-3">
          <a href={`mailto:${profile.email}`} aria-label="Email" className="rounded-md p-2 hover:bg-muted">
            <Mail className="h-4 w-4" />
          </a>
          <a href={profile.social.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn" className="rounded-md p-2 hover:bg-muted">
            <Linkedin className="h-4 w-4" />
          </a>
          <a href={profile.social.github} target="_blank" rel="noreferrer" aria-label="GitHub" className="rounded-md p-2 hover:bg-muted">
            <Github className="h-4 w-4" />
          </a>
          <a href={profile.social.medium} target="_blank" rel="noreferrer" aria-label="Medium" className="rounded-md p-2 hover:bg-muted">
            <PenLine className="h-4 w-4" />
          </a>
        </div>
        <Link href="/contact" className="text-xs text-muted-foreground underline-offset-4 hover:underline">
          Get in touch
        </Link>
      </div>
    </footer>
  );
}
