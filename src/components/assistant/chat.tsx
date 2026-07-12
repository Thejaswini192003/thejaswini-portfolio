"use client";

import { useRef, useState } from "react";
import { Send, Bot, Sparkles, BookOpen } from "lucide-react";
import { Button } from "@/components/ui/button";

type Msg = { role: "user" | "assistant"; content: string; sources?: string[] };

const SUGGESTIONS = [
  "Tell me about Thejaswini",
  "What Power BI projects has she built?",
  "What SQL experience does she have?",
  "Why should we hire her?",
  "Does she have AI experience?",
  "What certifications does she hold?",
];

export function AssistantChat() {
  const [messages, setMessages] = useState<Msg[]>([]);
  const [input, setInput] = useState("");
  const [busy, setBusy] = useState(false);
  const [offline, setOffline] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  async function send(text: string) {
    const q = text.trim();
    if (!q || busy) return;
    const next: Msg[] = [...messages, { role: "user", content: q }];
    setMessages(next);
    setInput("");
    setBusy(true);
    let reply: Msg = { role: "assistant", content: "" };
    try {
      const res = await fetch("/api/assistant", {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ messages: next.map(({ role, content }) => ({ role, content })) }),
      });
      const data = await res.json();
      if (data.reply) {
        reply = { role: "assistant", content: data.reply, sources: data.sources };
      } else if (data.chunks?.length) {
        setOffline(true);
        reply = {
          role: "assistant",
          content: "Here's what the knowledge base says:\n\n" + data.chunks.map((c: { heading: string; text: string }) => `${c.heading}\n${c.text}`).join("\n\n"),
          sources: [...new Set<string>(data.chunks.map((c: { heading: string }) => c.heading))],
        };
      } else {
        setOffline(true);
        reply = { role: "assistant", content: "I couldn't find anything relevant in the knowledge base for that. Try asking about her projects, skills, experience, or certifications." };
      }
    } catch {
      reply = { role: "assistant", content: "Something went wrong reaching the assistant. Please try again." };
    }
    setMessages((m) => [...m, reply]);
    setBusy(false);
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }

  return (
    <div className="mx-auto max-w-3xl px-4 py-12">
      <h1 className="flex items-center gap-2 font-display text-3xl font-bold"><Bot className="h-7 w-7 text-primary" aria-hidden /> AI Resume Assistant</h1>
      <p className="mt-2 text-muted-foreground">
        Retrieval-augmented answers grounded in Thejaswini&apos;s resume, projects, and certifications. Paste a job description to compare it against her profile.
      </p>
      {offline && <p className="mt-2 rounded-lg bg-muted px-3 py-2 text-xs text-muted-foreground">Extractive mode — no LLM key configured, so answers are the retrieved knowledge-base passages themselves.</p>}

      <div className="mt-6 flex flex-wrap gap-2">
        {SUGGESTIONS.map((s) => (
          <button key={s} onClick={() => send(s)} className="inline-flex items-center gap-1 rounded-full border border-border px-3 py-1.5 text-xs text-muted-foreground transition-colors hover:border-primary/60 hover:text-foreground">
            <Sparkles className="h-3 w-3" aria-hidden />{s}
          </button>
        ))}
      </div>

      <div className="mt-6 min-h-[240px] space-y-4 rounded-2xl border border-border p-4" aria-live="polite">
        {messages.length === 0 && <p className="text-sm text-muted-foreground">Try one of the suggestions above to get started.</p>}
        {messages.map((m, i) => (
          <div key={i} className={m.role === "user" ? "flex justify-end" : "flex justify-start"}>
            <div className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm ${m.role === "user" ? "bg-primary text-primary-foreground" : "bg-muted"}`}>
              <span className="whitespace-pre-wrap">{m.content}</span>
              {m.sources && m.sources.length > 0 && (
                <span className="mt-2 flex flex-wrap items-center gap-1.5 border-t border-border/60 pt-2 text-xs text-muted-foreground">
                  <BookOpen className="h-3 w-3" aria-hidden />
                  {m.sources.map((s) => <span key={s} className="rounded-full bg-background/60 px-2 py-0.5">{s}</span>)}
                </span>
              )}
            </div>
          </div>
        ))}
        {busy && <p className="text-sm text-muted-foreground">Retrieving…</p>}
        <div ref={endRef} />
      </div>

      <form className="mt-4 flex gap-2" onSubmit={(e) => { e.preventDefault(); void send(input); }}>
        <textarea
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => { if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); void send(input); } }}
          rows={2}
          placeholder="Ask a question or paste a job description…"
          className="flex-1 resize-none rounded-xl border border-border bg-background px-4 py-2.5 text-sm outline-none focus:ring-2 focus:ring-primary/40"
          aria-label="Message the assistant"
        />
        <Button type="submit" disabled={busy || !input.trim()} aria-label="Send"><Send className="h-4 w-4" aria-hidden /></Button>
      </form>
    </div>
  );
}
