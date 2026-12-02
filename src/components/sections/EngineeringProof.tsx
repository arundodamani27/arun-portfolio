"use client";

import { ArrowUpRight, Reveal, Section } from "@/components/ui/Section";

const metrics = [
  { value: "Top 41", label: "HackToFuture Finalist", description: "National finalist among 705+ participating teams." },
  { value: "4", label: "Projects Built", description: "Full-stack, institutional, and systems-focused applications." },
  { value: "8.4", label: "MCA CGPA", description: "Maintaining strong academic performance throughout MCA." },
  { value: "Java", label: "Technical Focus", description: "Java Full Stack, Spring Boot, Backend Systems & Cloud." },
];

const highlights = [
  {
    title: "VanishlyShare",
    description:
      "Built a zero-login file and text sharing platform with access codes, QR sharing, Supabase Storage, and PostgreSQL-backed expiry tracking.",
  },
  {
    title: "PRAGATI",
    description:
      "Implementing multi-stage appraisal and approval workflows for HOD, Dean, and Principal in a live faculty appraisal system at SJEC.",
  },
  {
    title: "KubeHeal",
    description:
      "Built a Kubernetes-focused self-healing system during HackToFuture 2026, helping the team reach National Finalist status.",
  },
  {
    title: "BusTracker",
    description:
      "Developed a practical transport tracking web application focused on real-time route visibility and accessibility.",
  },
  {
    title: "HackToFuture 2026",
    description:
      "National Finalist in Cloud Architecture (Top 41 out of 705+ teams) for building KubeHeal, a Kubernetes self-healing solution.",
  },
  {
    title: "Joshiana 15.0",
    description:
      "Coding Event Head at SJEC's national-level IT fest, running a multi-round coding competition for UG and PG participants.",
  },
  {
    title: "Java Full Stack Development",
    description:
      "Currently focused on Java, Spring Boot, REST APIs, PostgreSQL, and modern full-stack application development.",
  },
];

const profiles = [
  { label: "GitHub profile", href: "https://github.com/arundodamani27" },
  { label: "LinkedIn", href: "https://linkedin.com/in/arundodamani" },
];

export default function EngineeringProof() {
  return (
    <Section
      id="engineering"
      index="04"
      label="Proof of work"
      title={
        <>
          Building through <em className="text-muted">real engineering work.</em>
        </>
      }
      intro="Practical projects, technical exploration, and measurable milestones that reflect my engineering growth."
    >
      <Reveal>
        <dl className="grid grid-cols-2 border-y border-line lg:grid-cols-4">
          {metrics.map((m, i) => (
            <div
              key={m.label}
              className={`py-8 pr-4 ${i % 2 === 1 ? "border-l border-line pl-5" : ""} ${
                i >= 2 ? "border-t border-line lg:border-t-0" : ""
              } ${i === 2 ? "lg:border-l lg:pl-5" : ""}`}
            >
              <dd className="font-serif text-5xl leading-none text-ink sm:text-6xl">{m.value}</dd>
              <dt className="mt-4 text-sm font-medium text-ink">{m.label}</dt>
              <dd className="mt-1 text-sm leading-relaxed text-muted">{m.description}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <Reveal className="mt-20">
        <p className="label mb-6 text-faint">Engineering highlights</p>
        <ol>
          {highlights.map((h, i) => (
            <li key={h.title} className="grid gap-2 border-t border-line py-6 md:grid-cols-[60px_240px_1fr] md:gap-8">
              <span className="label pt-1 text-faint">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="text-ink">{h.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{h.description}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="mt-10 flex flex-wrap gap-6 border-t border-line pt-8">
        {profiles.map((p) => (
          <a
            key={p.label}
            href={p.href}
            target="_blank"
            rel="noopener noreferrer"
            className="link-underline inline-flex items-center gap-1 text-ink"
          >
            {p.label}
            <ArrowUpRight className="h-3.5 w-3.5 text-accent" />
          </a>
        ))}
      </Reveal>
    </Section>
  );
}
