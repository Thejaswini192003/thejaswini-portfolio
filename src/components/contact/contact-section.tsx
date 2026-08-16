"use client";

import { useState } from "react";
import { Github, Linkedin, Mail, PenLine, Send } from "lucide-react";
import { content } from "@/lib/content";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/motion";

export function ContactSection() {
  const { profile } = content;
  const [form, setForm] = useState({ name: "", email: "", message: "" });

  const linkedinQr = `https://api.qrserver.com/v1/create-qr-code/?size=180x180&data=${encodeURIComponent(profile.social.linkedin)}`;

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    const subject = encodeURIComponent(`Portfolio contact from ${form.name}`);
    const body = encodeURIComponent(`${form.message}\n\n— ${form.name} (${form.email})`);
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
  }

  const links = [
    { icon: Mail, label: "Email", href: `mailto:${profile.email}`, text: profile.email },
    { icon: Linkedin, label: "LinkedIn", href: profile.social.linkedin, text: "in/thejaswinisv" },
    { icon: Github, label: "GitHub", href: profile.social.github, text: "github.com/Thejaswini192003" },
    { icon: PenLine, label: "Medium", href: profile.social.medium, text: "Data stories & case studies" },
  ];

  return (
    <div className="mx-auto max-w-5xl px-4 py-16 pb-24">
      <FadeIn>
        <h1 className="font-display text-4xl font-bold">Let&apos;s talk data</h1>
        <p className="mt-2 text-muted-foreground">
          Open to Data Analyst roles, speaking, and collaboration.
        </p>
      </FadeIn>

      <div className="mt-10 grid gap-6 lg:grid-cols-2">
        <FadeIn>
          <Card>
            <CardHeader>
              <CardTitle>Send a message</CardTitle>
            </CardHeader>
            <CardContent>
              <form onSubmit={handleSubmit} className="space-y-4">
                <div>
                  <label htmlFor="name" className="mb-1 block text-sm font-medium">
                    Name
                  </label>
                  <input
                    id="name"
                    required
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="email" className="mb-1 block text-sm font-medium">
                    Email
                  </label>
                  <input
                    id="email"
                    type="email"
                    required
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    className="h-11 w-full rounded-xl border border-border bg-background px-4 text-sm outline-none focus:border-primary"
                  />
                </div>
                <div>
                  <label htmlFor="message" className="mb-1 block text-sm font-medium">
                    Message
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={5}
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    className="w-full resize-y rounded-xl border border-border bg-background p-4 text-sm outline-none focus:border-primary"
                  />
                </div>
                <Button type="submit" className="w-full">
                  <Send className="h-4 w-4" /> Send via email
                </Button>
              </form>
            </CardContent>
          </Card>
        </FadeIn>

        <div className="space-y-6">
          <FadeIn>
            <Card>
              <CardHeader>
                <CardTitle>Direct channels</CardTitle>
              </CardHeader>
              <CardContent className="space-y-1">
                {links.map((l) => (
                  <a
                    key={l.label}
                    href={l.href}
                    target={l.href.startsWith("http") ? "_blank" : undefined}
                    rel="noreferrer"
                    className="flex items-center gap-3 rounded-xl p-3 transition-colors hover:bg-muted"
                  >
                    <l.icon className="h-5 w-5 text-primary" />
                    <div>
                      <p className="text-sm font-medium">{l.label}</p>
                      <p className="text-xs text-muted-foreground">{l.text}</p>
                    </div>
                  </a>
                ))}
              </CardContent>
            </Card>
          </FadeIn>

          <FadeIn>
            <Card>
              <CardHeader>
                <CardTitle>Resume & quick connect</CardTitle>
              </CardHeader>
              <CardContent className="flex items-center gap-6">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  src={linkedinQr}
                  alt="QR code linking to LinkedIn profile"
                  width={140}
                  height={140}
                  loading="lazy"
                  className="rounded-xl border border-border bg-white p-2"
                />
                <div className="space-y-3">
                  <p className="text-sm text-muted-foreground">
                    Scan to open my LinkedIn.
                  </p>
                </div>
              </CardContent>
            </Card>
          </FadeIn>
        </div>
      </div>
    </div>
  );
}
