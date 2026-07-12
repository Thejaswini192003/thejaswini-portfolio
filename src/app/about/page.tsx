import type { Metadata } from "next";
import { Compass, Flag, Heart, Rocket, Sparkles } from "lucide-react";
import { content } from "@/lib/content";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { FadeIn } from "@/components/motion";
import { Avatar } from "@/components/avatar";

export const metadata: Metadata = {
  title: "About",
  description: "My journey, mission, and why I chose data analytics.",
};

export default function AboutPage() {
  const { profile } = content;
  const { story } = profile;

  const chapters = [
    { icon: Compass, title: "My journey", text: story.journey },
    { icon: Sparkles, title: "Why data analytics", text: story.whyData },
    { icon: Flag, title: "My mission", text: story.mission },
    { icon: Rocket, title: "Career goals", text: story.goals },
  ];

  return (
    <div className="mx-auto max-w-4xl px-4 py-16 pb-24">
      <FadeIn>
        <Avatar className="mb-6 h-28 w-28 rounded-2xl text-3xl shadow-lg" />
        <p className="text-xs tracking-widest text-primary">THE STORY SO FAR</p>
        <h1 className="mt-2 font-display text-4xl font-bold">
          About {profile.name}
        </h1>
        <p className="mt-4 text-lg text-muted-foreground">{profile.intro}</p>
      </FadeIn>

      <div className="mt-12 space-y-6">
        {chapters.map((c, i) => (
          <FadeIn key={c.title} delay={i * 0.05}>
            <Card>
              <CardHeader>
                <CardTitle className="flex items-center gap-2">
                  <c.icon className="h-5 w-5 text-primary" /> {c.title}
                </CardTitle>
              </CardHeader>
              <CardContent>
                <p className="text-sm leading-relaxed text-muted-foreground">
                  {c.text}
                </p>
              </CardContent>
            </Card>
          </FadeIn>
        ))}

        <FadeIn>
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <Heart className="h-5 w-5 text-primary" /> Interests & values
              </CardTitle>
            </CardHeader>
            <CardContent>
              <p className="mb-2 text-xs font-medium text-muted-foreground">INTERESTS</p>
              <div className="flex flex-wrap gap-2">
                {story.interests.map((i) => (
                  <Badge key={i}>{i}</Badge>
                ))}
              </div>
              <p className="mb-2 mt-5 text-xs font-medium text-muted-foreground">VALUES</p>
              <div className="flex flex-wrap gap-2">
                {story.values.map((v) => (
                  <Badge key={v} className="border-primary/40 bg-primary/10">{v}</Badge>
                ))}
              </div>
            </CardContent>
          </Card>
        </FadeIn>
      </div>
    </div>
  );
}
