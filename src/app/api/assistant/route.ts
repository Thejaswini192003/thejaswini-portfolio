import { NextResponse } from "next/server";
import { retrieve, loadChunks } from "@/lib/rag";

export const runtime = "nodejs";

type Msg = { role: "user" | "assistant"; content: string };

export async function POST(req: Request) {
  const { messages } = (await req.json()) as { messages: Msg[] };
  const question = messages.filter((m) => m.role === "user").at(-1)?.content ?? "";

  // Small talk — don't run retrieval for greetings
  const trimmed = question.trim().toLowerCase();
  if (/^(hi+|hey+|hello+|hai|hola|yo|good (morning|afternoon|evening)|greetings)[!,. ]*$/.test(trimmed)) {
    return NextResponse.json({
      reply: "Hi! I'm Thejaswini's portfolio assistant. Ask me about her projects, skills, experience, or certifications — or paste a job description and I'll compare it against her profile.",
    });
  }
  if (/^(thanks|thank you|thx|ok|okay|cool|great|nice)[!,. ]*$/.test(trimmed)) {
    return NextResponse.json({ reply: "You're welcome! Anything else you'd like to know about Thejaswini?" });
  }
  // Contact intent — reply with direct contact details
  if (/(contact|reach|phone|mobile|number|email|e-mail|mail id|linkedin|connect|get in touch|talk to her)/.test(trimmed)) {
    return NextResponse.json({
      reply: "You can reach Thejaswini here:\n\nEmail: svthejaswinivasu@gmail.com\nLinkedIn: https://www.linkedin.com/in/thejaswinisv/\n\nShe's quick to respond on both. You can also use the contact form on this site.",
    });
  }

  // RAG step 1 — retrieve the most relevant knowledge-base chunks for this question
  let chunks = await retrieve(question, 6);
  if (chunks.length === 0) {
    // generic question ("tell me about her") — fall back to the overview sections
    const all = await loadChunks();
    chunks = all.filter((c) => ["About Thejaswini", "Summary", "Why hire her"].includes(c.heading));
  }

  const key = process.env.ANTHROPIC_API_KEY;
  if (!key) {
    // Extractive fallback: return retrieved chunks directly, no LLM required
    return NextResponse.json({
      fallback: true,
      chunks: chunks.map((c) => ({ heading: c.heading, text: c.text })),
    });
  }

  // RAG step 2 — generate grounded answer from retrieved context only
  const context = chunks.map((c, i) => `[${i + 1}] (${c.heading})\n${c.text}`).join("\n\n");
  const res = await fetch("https://api.anthropic.com/v1/messages", {
    method: "POST",
    headers: { "content-type": "application/json", "x-api-key": key, "anthropic-version": "2023-06-01" },
    body: JSON.stringify({
      model: process.env.ASSISTANT_MODEL ?? "claude-haiku-4-5-20251001",
      max_tokens: 800,
      system: `You are the portfolio assistant for S.V. Thejaswini. Answer strictly from the retrieved context below — do not invent facts. If asked to compare her profile with a job description, analyze the pasted JD against the context honestly, noting both matches and gaps. If the context doesn't cover something, say so. Be concise and recruiter-friendly.\n\n<retrieved_context>\n${context}\n</retrieved_context>`,
      messages: messages.slice(-10),
    }),
  });
  if (!res.ok) {
    return NextResponse.json({
      fallback: true,
      chunks: chunks.map((c) => ({ heading: c.heading, text: c.text })),
    });
  }
  const data = await res.json();
  const text = data.content?.map((b: { text?: string }) => b.text ?? "").join("") ?? "";
  return NextResponse.json({
    reply: text,
    sources: chunks.map((c) => c.heading).filter((v, i, a) => a.indexOf(v) === i),
  });
}
