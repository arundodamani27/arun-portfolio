"use client";

import { Reveal, Section } from "@/components/ui/Section";

const VALUES = [
  {
    title: "Problem Solving",
    desc: "Building efficient and maintainable software solutions through strong logical thinking and practical implementation.",
  },
  {
    title: "Java Development",
    desc: "Focused on Java, OOP, SQL, Spring ecosystem, and backend engineering concepts.",
  },
  {
    title: "Leadership & Teamwork",
    desc: "Led teams in hackathons and collaborated on projects while delivering solutions under deadlines.",
  },
];

const QUICK_FACTS = ["Mangaluru, Karnataka", "MCA @ SJEC"];

export default function About() {
  return (
    <Section
      id="about"
      index="01"
      label="About"
      title={
        <>
          Building software that <em className="text-accent">solves real-world problems.</em>
        </>
      }
    >
      <Reveal className="grid gap-8 md:grid-cols-2">
        <p className="text-lg leading-relaxed text-ink-2 text-pretty">
          I&apos;m Arun, an MCA student at St. Joseph Engineering College, Mangaluru. I enjoy
          building scalable software solutions using Java, SQL, modern web technologies, and cloud
          platforms.
        </p>
        <p className="text-lg leading-relaxed text-muted text-pretty">
          I&apos;ve built VanishlyShare, a zero-login file-sharing platform, and I&apos;m
          contributing to PRAGATI, the faculty appraisal system used at SJEC. I have a strong
          foundation in OOP, data structures, and DBMS, and I&apos;m especially interested in Java
          full stack development and generative AI.
        </p>
      </Reveal>

      <Reveal className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
        {QUICK_FACTS.map((f) => (
          <span key={f} className="label text-muted">
            {f}
          </span>
        ))}
      </Reveal>

      <Reveal className="mt-20">
        <p className="label mb-6 text-faint">What I bring</p>
        <ol className="grid border-t border-line md:grid-cols-3">
          {VALUES.map(({ title, desc }, i) => (
            <li
              key={title}
              className="border-b border-line py-8 md:border-b-0 md:pr-8 md:[&:not(:first-child)]:border-l md:[&:not(:first-child)]:pl-8"
            >
              <span className="font-serif text-3xl text-accent">0{i + 1}</span>
              <h3 className="mt-4 text-base font-medium text-ink">{title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{desc}</p>
            </li>
          ))}
        </ol>
      </Reveal>

      <Reveal className="mt-16 flex flex-col gap-1 border-l-2 border-accent pl-6">
        <p className="font-serif text-2xl text-ink">
          Open to software development internships, hackathons, and collaborative projects.
        </p>
        <p className="text-sm text-muted">Especially interested in Java backend development.</p>
      </Reveal>
    </Section>
  );
}
