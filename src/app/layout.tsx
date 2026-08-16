import type { Metadata } from "next";
import "./globals.css";
import { RoleProvider } from "@/lib/role";
import { ThemeProvider } from "@/components/theme-provider";
import { Navbar } from "@/components/navbar";
import { Footer } from "@/components/footer";
import { FloatingAssistant } from "@/components/assistant/floating-assistant";
import { content } from "@/lib/content";

export const metadata: Metadata = {
  title: {
    default: `${content.profile.name} — ${content.profile.title}`,
    template: `%s | ${content.profile.name}`,
  },
  description: content.profile.tagline,
  openGraph: {
    title: `${content.profile.name} — ${content.profile.title}`,
    description: content.profile.tagline,
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans" suppressHydrationWarning>
        <ThemeProvider attribute="class" defaultTheme="dark" enableSystem>
          <a
            href="#main"
            className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-md focus:bg-primary focus:px-4 focus:py-2 focus:text-primary-foreground"
          >
            Skip to content
          </a>
          <RoleProvider>
          <Navbar />
          <main id="main" className="min-h-screen">
            {children}
          </main>
          <Footer />
          <FloatingAssistant />
          </RoleProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
