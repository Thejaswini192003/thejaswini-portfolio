import type { Metadata } from "next";
import { content } from "@/lib/content";
import { Row, type RowItem } from "@/components/browse/row";
import { BrowseHero } from "@/components/browse/browse-hero";

export const metadata: Metadata = {
  title: "Browse",
  description: "Browse the career catalog: experience, projects, skills, and more.",
};

export default function BrowsePage() {
  const { experience, projects, skills, certifications, education, community } =
    content;

  const rows: { title: string; items: RowItem[] }[] = [
    {
      title: "Work Experience — Original Series",
      items: experience.map((e) => ({
        id: e.slug,
        title: e.role,
        subtitle: `${e.company} · ${e.period}`,
        description: e.summary,
        tags: e.tech.slice(0, 3),
        href: `/browse/experience/${e.slug}`,
      })),
    },
    {
      title: "Projects — Trending Now",
      items: projects.map((p) => ({
        id: p.slug,
        title: p.title,
        subtitle: p.period,
        description: p.solution,
        tags: p.tech.slice(0, 3),
        href: `/projects/${p.slug}`,
      })),
    },
    {
      title: "Skills — Top Rated",
      items: skills.map((s) => ({
        id: s.slug,
        title: s.name,
        subtitle: `${s.proficiency}% proficiency · ${s.years}y`,
        description: s.applications,
        tags: s.tools.slice(0, 3),
        href: `/skills/${s.slug}`,
      })),
    },
    {
      title: "Certifications — Award Winners",
      items: certifications.map((c, i) => ({
        id: `cert-${i}`,
        title: c.name,
        subtitle: `${c.issuer} · ${c.date}`,
        description: "Verified certification",
        tags: [c.issuer],
      })),
    },
    {
      title: "Education & Community — Documentaries",
      items: [
        ...education.map((e, i) => ({
          id: `edu-${i}`,
          title: e.degree,
          subtitle: `${e.school} · ${e.period}`,
          description: e.detail,
          tags: ["Education"],
        })),
        ...community.map((c, i) => ({
          id: `com-${i}`,
          title: c.title,
          subtitle: c.period,
          description: c.description,
          tags: [c.type],
        })),
      ],
    },
  ];

  return (
    <div className="pb-24">
      <BrowseHero />
      <div className="mx-auto max-w-7xl space-y-12 px-4">
        {rows.map((row) => (
          <Row key={row.title} title={row.title} items={row.items} />
        ))}
      </div>
    </div>
  );
}
