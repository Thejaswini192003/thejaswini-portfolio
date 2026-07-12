import type { Metadata } from "next";
import { CareerPlayer } from "@/components/player/career-player";

export const metadata: Metadata = {
  title: "Career Player",
  description: "A music-player-inspired tour of my professional journey.",
};

export default function PlayerPage() {
  return <CareerPlayer />;
}
