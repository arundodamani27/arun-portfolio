"use client";

import Image from "next/image";
import { ArrowUpRight, Reveal, Section, TagList } from "@/components/ui/Section";

interface Project {
  title: string;
  image?: string;
  tagline: string;
  description: string;
  tech: string[];
  status: string;
  github?: string;
  live?: string;
  featured?: boolean;
}

// Leave github / live / image undefined until they exist; the UI hides them.
const projects: Project[] = [
  {
    title: "VanishlyShare",
    image: "/projects/snapbridge.png",
    tagline: "Zero-login file & text sharing across devices.",
    description:
      "A platform for temporary file and text sharing using access codes and QR codes. File upload and retrieval run on Next.js API routes and Supabase Storage with access tracking and manual deletion, while PostgreSQL manages sharing metadata, access status, and expiration. The responsive interface includes file validation and temporary access controls.",
    tech: ["Next.js", "TypeScript", "Supabase", "PostgreSQL", "Tailwind CSS", "Vercel"],
    status: "Featured",
    github: "https://github.com/arundodamani27/vanishly",
    live: "https://vanishly-share.vercel.app",
    featured: true,
  },
  {
    title: "PRAGATI",
    tagline: "Performance Based Appraisal System (PBAS Rev. 3.0) used by SJEC faculty.",
    description:
      "Contributing to the development and enhancement of an existing web-based faculty appraisal system. Implementing Category 3 workflows for score entry, reviewer comments, and multi-stage approval tracking; managing appraisal records, claimed and approved scores, and evaluator-specific statuses; and building role-specific evaluation and approval workflows for the HOD, Dean of Student Welfare, and Principal.",
    tech: ["PHP", "MySQL", "JavaScript", "Bootstrap"],
    status: "In development · Institutional",
  },
  {
    title: "KubeHeal",
    tagline: "AI-assisted Kubernetes self-healing system.",
    description:
      "Built during HackToFuture 2026, KubeHeal focuses on detecting Kubernetes pod failures and enabling automated recovery workflows. This project helped our team become National Finalists (Top 41 among 705+ teams).",
    tech: ["Python", "Docker", "Kubernetes", "Cloud Systems", "Automation"],
    status: "Hackathon Finalist",
  },
  {
    title: "BusTracker",
    tagline: "Real-time bus tracking web application.",
    description:
      "A practical transport tracking solution designed to help users monitor bus movement and route information through a clean and accessible web interface.",
    tech: ["JavaScript", "HTML", "CSS", "Firebase", "Real-time Data"],
    status: "Completed",
  },
];

function ProjectLinks({ project }: { project: Project }) {
  const links = [
    project.live && { label: "Live demo", href: project.live },
    project.github && { label: "Source code", href: project.github },
  ].filter(Boolean) as { label: string; href: string }[];

  if (!links.length) return null;
  return (
    <div className="flex flex-wrap gap-6">
      {links.map((l) => (
        <a
          key={l.label}
          href={l.href}
          target="_blank"
          rel="noopener noreferrer"
          className="link-underline inline-flex items-center gap-1 text-sm text-ink"
        >
          {l.label}
          <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
        </a>
      ))}
    </div>
  );
}

export default function Projects() {
  const featured = projects.find((p) => p.featured);
  const others = projects.filter((p) => !p.featured);

  return (
    <Section
      id="projects"
      index="03"
      label="Selected work"
      title={
        <>
          Real projects &amp; <em className="text-muted">engineering work.</em>
        </>
      }
      intro="A showcase of practical full-stack applications, hackathon projects, and real-world engineering solutions."
    >
      {featured && (
        <Reveal>
          <article className="group">
            {featured.image && (
              <a
                href={featured.live ?? featured.github}
                target="_blank"
                rel="noopener noreferrer"
                className="block overflow-hidden rounded-sm border border-line bg-paper-2"
                aria-label={`Open ${featured.title}`}
              >
                <div className="relative aspect-[16/9]">
                  <Image
                    src={featured.image}
                    alt={`${featured.title} screenshot`}
                    fill
                    sizes="(min-width: 1024px) 860px, 100vw"
                    className="object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                  />
                </div>
              </a>
            )}
            <div className="mt-8 grid gap-6 md:grid-cols-[1fr_1.2fr] md:gap-12">
              <div>
                <p className="label text-accent">{featured.status}</p>
                <h3 className="mt-3 font-serif text-4xl text-ink sm:text-5xl">{featured.title}</h3>
                <p className="mt-3 text-ink-2">{featured.tagline}</p>
              </div>
              <div className="space-y-6">
                <p className="leading-relaxed text-muted">{featured.description}</p>
                <TagList items={featured.tech} />
                <ProjectLinks project={featured} />
              </div>
            </div>
          </article>
        </Reveal>
      )}

      <div className="mt-20 border-t border-line">
        {others.map((p, i) => (
          <Reveal key={p.title} delay={i * 0.05}>
            <article className="grid gap-4 border-b border-line py-10 md:grid-cols-[60px_1fr_1.2fr] md:gap-10">
              <span className="label pt-2 text-faint">0{i + 2}</span>
              <div>
                <p className="label text-accent">{p.status}</p>
                <h3 className="mt-2 font-serif text-3xl text-ink sm:text-4xl">{p.title}</h3>
                <p className="mt-2 text-ink-2">{p.tagline}</p>
              </div>
              <div className="space-y-5">
                <p className="leading-relaxed text-muted">{p.description}</p>
                <TagList items={p.tech} />
                <ProjectLinks project={p} />
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
