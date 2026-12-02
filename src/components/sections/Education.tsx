"use client";

import { Reveal, Section, TagList } from "@/components/ui/Section";

const timeline = [
  {
    type: "Current",
    title: "Master of Computer Applications (MCA)",
    institution: "St. Joseph Engineering College (SJEC), Mangaluru · CGPA 8.4",
    period: "2025 – 2027",
    description:
      "Currently pursuing MCA with a strong focus on software development, backend engineering, cloud systems, and practical product building.",
  },
  {
    type: "Completed",
    title: "Bachelor of Computer Applications (BCA)",
    institution: "Mangalore University, Karnataka · CGPA 8.7 / 10",
    period: "2022 – 2025",
    description:
      "Built core foundations in programming, databases, software engineering, and application development while actively working on practical projects.",
  },
  {
    type: "Achievement",
    title: "HackToFuture 2026 National Finalist",
    institution: "Top 41 among 705+ participating teams",
    period: "2026",
    description:
      "Worked on KubeHeal, a Kubernetes-focused self-healing system, gaining hands-on exposure to cloud infrastructure, automation, and engineering collaboration.",
  },
];

const stats = [
  { value: "8.4", label: "MCA CGPA" },
  { value: "8.7", label: "BCA CGPA" },
  { value: "Top 41", label: "Hackathon Finalist" },
  { value: "Java", label: "Primary Focus" },
];

const activities = [
  {
    title: "Coding Event Head — Joshiana 15.0",
    desc: "Led the planning and coordination of a multi-round coding competition for UG and PG participants at SJEC's national-level IT fest, managing event execution and volunteer coordination.",
  },
  {
    title: "Team lead — HackToFuture 2026 & Winter Hackathon 2026",
    desc: "Led team collaboration and coordinated software development tasks.",
  },
  {
    title: "Coderex Coding Competition",
    desc: "Participated, sharpening programming and logical reasoning skills.",
  },
  {
    title: "Mobile App Development Workshop",
    desc: "Hands-on exposure to Android application development, UI design, and Firebase integration.",
  },
];

const learning = ["Java", "Spring Boot", "Next.js", "TypeScript", "System Design", "AI APIs", "DSA"];

export default function Education() {
  return (
    <Section
      id="education"
      index="05"
      label="Education"
      title={
        <>
          Education &amp; <em className="text-muted">learning journey.</em>
        </>
      }
      intro="Academic foundation, practical engineering growth, and technical milestones shaping my development journey."
    >
      <Reveal>
      <ol className="border-t border-line">
        {timeline.map((item) => (
            <li key={item.title} className="grid gap-3 border-b border-line py-10 md:grid-cols-[160px_1fr] md:gap-10">
              <div>
                <p className="font-serif text-2xl text-ink">{item.period}</p>
                <p className="label mt-2 text-accent">{item.type}</p>
              </div>
              <div>
                <h3 className="text-xl font-medium text-ink">{item.title}</h3>
                <p className="mt-1 text-ink-2">{item.institution}</p>
                <p className="mt-4 max-w-2xl leading-relaxed text-muted">{item.description}</p>
              </div>
            </li>
        ))}
      </ol>
      </Reveal>

      <Reveal className="mt-16">
        <dl className="grid grid-cols-2 gap-y-8 sm:grid-cols-4">
          {stats.map((s) => (
            <div key={s.label}>
              <dd className="font-serif text-4xl leading-none text-ink">{s.value}</dd>
              <dt className="label mt-3 text-muted">{s.label}</dt>
            </div>
          ))}
        </dl>
      </Reveal>

      <div className="mt-16 grid gap-10 md:grid-cols-2">
        <Reveal className="rounded-sm bg-surface p-7 ring-1 ring-line">
          <p className="label text-faint">Certification &amp; recognition</p>
          <h3 className="mt-4 font-serif text-2xl text-ink">HackToFuture 2026 Participation Certificate</h3>
          <p className="mt-3 text-sm leading-relaxed text-muted">
            National-level hackathon participation and finalist recognition through collaborative
            engineering problem-solving.
          </p>
        </Reveal>
        <Reveal className="rounded-sm bg-surface p-7 ring-1 ring-line">
          <p className="label text-faint">Currently learning</p>
          <div className="mt-4">
            <TagList items={learning} />
          </div>
        </Reveal>
      </div>

      <Reveal className="mt-16">
        <p className="label mb-6 text-faint">Leadership &amp; activities</p>
        <ul className="border-t border-line">
          {activities.map((a) => (
            <li key={a.title} className="grid gap-2 border-b border-line py-5 md:grid-cols-[300px_1fr] md:gap-8">
              <h3 className="text-ink">{a.title}</h3>
              <p className="text-sm leading-relaxed text-muted">{a.desc}</p>
            </li>
          ))}
        </ul>
      </Reveal>
    </Section>
  );
}
