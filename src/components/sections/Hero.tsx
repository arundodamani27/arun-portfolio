"use client";

import { motion } from "framer-motion";
import Image from "next/image";
import { ArrowUpRight } from "@/components/ui/Section";

const EASE = [0.22, 1, 0.36, 1] as const;

const socialLinks = [
  { label: "GitHub", href: "https://github.com/arundodamani27" },
  { label: "LinkedIn", href: "https://linkedin.com/in/arundodamani" },
];

const techBadges = ["Java", "SQL", "Next.js", "TypeScript", "PostgreSQL", "Supabase"];

const META = [
  { k: "Based in", v: "Mangaluru, India" },
  { k: "Studying", v: "MCA @ SJEC" },
  { k: "Recent", v: "HackToFuture 2026 National Finalist" },
];

const rise = (delay: number) => ({
  initial: { opacity: 0, y: 24 },
  animate: { opacity: 1, y: 0 },
  transition: { duration: 0.8, ease: EASE, delay },
});

export default function Hero() {
  return (
    <section id="hero" className="px-4 pt-28 sm:px-8 sm:pt-36 lg:px-12">
      <div className="mx-auto max-w-6xl pb-20 sm:pb-28">
        <motion.p {...rise(0.05)} className="label mb-8 flex items-center gap-2 text-muted">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-accent opacity-60" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-accent" />
          </span>
          Open to internships &amp; developer opportunities
        </motion.p>

        <div className="grid items-end gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <motion.h1
              {...rise(0.12)}
              className="font-serif text-[clamp(3.25rem,10vw,8.5rem)] leading-[0.92] tracking-[-0.02em] text-ink"
            >
              Hi, I&apos;m Arun.
              <br />
              <span className="italic text-muted">Java full stack</span>{" "}
              <span className="whitespace-nowrap">developer.</span>
            </motion.h1>
          </div>

          <motion.figure {...rise(0.3)} className="lg:col-span-4">
            <div className="relative aspect-[4/5] w-full max-w-[220px] overflow-hidden sm:max-w-[280px] lg:max-w-[320px] rounded-sm bg-paper-2 lg:ml-auto">
              <Image
                src="/profile.png"
                alt="Portrait of Arun"
                fill
                sizes="(min-width: 1024px) 320px, 80vw"
                className="object-cover"
                priority
              />
            </div>
          </motion.figure>
        </div>

        <div className="mt-16 grid gap-12 border-t border-line pt-10 lg:grid-cols-12">
          <motion.div {...rise(0.4)} className="lg:col-span-7">
            <p className="max-w-xl text-lg leading-relaxed text-ink-2 text-pretty">
              I&apos;m an MCA student at St. Joseph Engineering College and an aspiring Java Full
              Stack Developer. I build scalable web applications using Java, SQL, Next.js, and cloud
              technologies. Recently, I led a team to become a National Finalist at HackToFuture
              2026, ranking among the Top 41 teams nationwide.
            </p>
            <p className="mt-4 max-w-xl text-lg leading-relaxed text-muted text-pretty">
              My goal is to create impactful software products that solve real-world problems.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex items-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90"
              >
                View my work
                <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
                  →
                </span>
              </a>
              <a
                href="/arun_resume.pdf"
                download
                className="inline-flex items-center gap-2 rounded-full border border-line px-6 py-3 text-sm text-ink transition-colors hover:border-ink"
              >
                Download resume
              </a>
            </div>
          </motion.div>

          <motion.dl {...rise(0.5)} className="space-y-5 lg:col-span-5">
            {META.map(({ k, v }) => (
              <div key={k} className="grid grid-cols-[110px_1fr] gap-4">
                <dt className="label pt-0.5 text-faint">{k}</dt>
                <dd className="text-ink">{v}</dd>
              </div>
            ))}
            <div className="grid grid-cols-[110px_1fr] gap-4">
              <dt className="label pt-0.5 text-faint">Stack</dt>
              <dd className="text-ink">{techBadges.join(", ")}</dd>
            </div>
            <div className="grid grid-cols-[110px_1fr] gap-4">
              <dt className="label pt-0.5 text-faint">Elsewhere</dt>
              <dd className="flex flex-wrap gap-5">
                {socialLinks.map((s) => (
                  <a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="link-underline inline-flex items-center gap-1 text-ink"
                  >
                    {s.label}
                    <ArrowUpRight className="h-3.5 w-3.5 text-muted" />
                  </a>
                ))}
              </dd>
            </div>
          </motion.dl>
        </div>
      </div>
    </section>
  );
}
