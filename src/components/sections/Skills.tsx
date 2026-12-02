"use client";

import { Reveal, Section } from "@/components/ui/Section";

interface Skill {
  name: string;
  level: number;
}

const CATEGORIES: { id: string; label: string; skills: Skill[] }[] = [
  {
    id: "languages",
    label: "Programming Languages",
    skills: [
      { name: "Java", level: 4 },
      { name: "SQL", level: 4 },
      { name: "Python", level: 3 },
      { name: "JavaScript", level: 3 },
      { name: "PHP", level: 3 },
    ],
  },
  {
    id: "web",
    label: "Web Technologies",
    skills: [
      { name: "HTML5 / CSS3", level: 4 },
      { name: "Next.js", level: 3 },
      { name: "TypeScript", level: 3 },
      { name: "Tailwind CSS", level: 4 },
      { name: "Bootstrap", level: 3 },
    ],
  },
  {
    id: "databases",
    label: "Databases",
    skills: [
      { name: "MySQL", level: 4 },
      { name: "PostgreSQL", level: 3 },
      { name: "Firebase (Firestore, Auth)", level: 4 },
      { name: "Supabase", level: 3 },
    ],
  },
  {
    id: "tools",
    label: "Tools & Platforms",
    skills: [
      { name: "Git & GitHub", level: 3 },
      { name: "VS Code", level: 5 },
      { name: "Android Studio", level: 3 },
      { name: "Vercel", level: 3 },
    ],
  },
  {
    id: "learning",
    label: "Currently Learning",
    skills: [
      { name: "Spring Boot", level: 2 },
      { name: "Hibernate/JPA", level: 2 },
      { name: "System Design", level: 2 },
      { name: "Microservices", level: 1 },
    ],
  },
];

// Unrated groups: listed plainly, no level meter.
const PLAIN_GROUPS = [
  { label: "Core Subjects", items: ["OOP", "Data Structures & Algorithms", "DBMS", "Operating Systems", "Computer Networks"] },
  { label: "AI-Assisted Development", items: ["GitHub Copilot", "OpenAI Codex", "Claude Code"] },
];

const LEVEL_LABELS =["", "Learning", "Basic", "Comfortable", "Strong", "Advanced"];

function LevelMeter({ level }: { level: number }) {
  return (
    <span className="flex gap-1" aria-hidden>
      {Array.from({ length: 5 }).map((_, i) => (
        <span key={i} className={`h-[3px] w-4 rounded-full ${i < level ? "bg-accent" : "bg-line"}`} />
      ))}
    </span>
  );
}

export default function Skills() {
  return (
    <Section
      id="skills"
      index="02"
      label="Skills"
      title={
        <>
          Technical expertise &amp; <em className="text-muted">continuous learning.</em>
        </>
      }
    >
      <div className="space-y-14">
        {CATEGORIES.map((cat, ci) => (
          <Reveal key={cat.id} delay={ci * 0.04} className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-10">
            <h3 className="label pt-4 text-muted">{cat.label}</h3>
            <ul className="border-t border-line">
              {cat.skills.map((skill) => (
                <li
                  key={skill.name}
                  className="grid grid-cols-[1fr_auto] items-center gap-4 border-b border-line py-3.5 sm:grid-cols-[1fr_auto_110px]"
                >
                  <span className="text-ink">{skill.name}</span>
                  <LevelMeter level={skill.level} />
                  <span className="hidden text-right text-sm text-muted sm:block">
                    {LEVEL_LABELS[skill.level]}
                  </span>
                  <span className="sr-only">{LEVEL_LABELS[skill.level]}</span>
                </li>
              ))}
            </ul>
          </Reveal>
        ))}

        {PLAIN_GROUPS.map((g) => (
          <Reveal key={g.label} className="grid gap-4 md:grid-cols-[200px_1fr] md:gap-10">
            <h3 className="label pt-4 text-muted">{g.label}</h3>
            <p className="border-y border-line py-4 text-ink">{g.items.join(" · ")}</p>
          </Reveal>
        ))}
      </div>
    </Section>
  );
}
