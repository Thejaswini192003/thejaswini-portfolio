"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { MessageCircle } from "lucide-react";

/** Small persistent entry point to the AI assistant, so it doesn't need a nav tab. */
export function FloatingAssistant() {
  const pathname = usePathname();
  if (pathname?.startsWith("/assistant")) return null;
  return (
    <Link
      href="/assistant"
      aria-label="Ask the AI assistant about Thejaswini"
      className="fixed bottom-6 right-6 z-40 inline-flex items-center gap-2 rounded-full bg-primary px-4 py-3 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/30 transition-transform hover:scale-105"
    >
      <MessageCircle className="h-5 w-5" aria-hidden />
      <span className="hidden sm:inline">Ask about my work</span>
    </Link>
  );
}
