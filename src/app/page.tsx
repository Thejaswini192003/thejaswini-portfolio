import type { Metadata } from "next";
import { Perspective } from "@/components/landing/perspective";
import { Hero } from "@/components/landing/hero";
import { SectionGrid } from "@/components/landing/section-grid";

export const metadata: Metadata = { title: "Home" };

export default function HomePage() {
  return (
    <>
      <Perspective />
      <div id="home-content">
        <Hero />
        <SectionGrid />
      </div>
    </>
  );
}
