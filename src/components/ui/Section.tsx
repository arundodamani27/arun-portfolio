"use client";

import { motion, MotionConfig } from "framer-motion";
import type { ReactNode } from "react";

const EASE = [0.22, 1, 0.36, 1] as const;

/** Respects the visitor's reduced-motion setting for every animation below. */
export function MotionProvider({ children }: { children: ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

/** Fades content up once as it scrolls into view. */
export function Reveal({
  children,
  delay = 0,
  className,
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.7, ease: EASE, delay }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/**
 * Editorial section shell: a hairline rule, a numbered label in the left
 * column, and the heading + content on the right.
 */
export function Section({
  id,
  index,
  label,
  title,
  intro,
  children,
}: {
  id: string;
  index: string;
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children: ReactNode;
}) {
  return (
    <section id={id} className="px-4 sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl border-t border-line py-20 sm:py-28">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-3">
            <p className="label flex items-center gap-3 text-muted lg:sticky lg:top-28">
              <span className="text-accent">{index}</span>
              <span className="h-px w-6 bg-line" aria-hidden />
              {label}
            </p>
          </Reveal>

          <div className="lg:col-span-9">
            <Reveal>
              <h2 className="font-serif text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl lg:text-6xl text-balance">
                {title}
              </h2>
              {intro && (
                <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted text-pretty">
                  {intro}
                </p>
              )}
            </Reveal>
            <div className="mt-14">{children}</div>
          </div>
        </div>
      </div>
    </section>
  );
}

/** Pill-free tag: plain text separated by thin slashes. */
export function TagList({ items }: { items: string[] }) {
  return (
    <ul className="flex flex-wrap gap-x-2 gap-y-1 text-sm text-muted">
      {items.map((item, i) => (
        <li key={item} className="flex items-center gap-2">
          {item}
          {i < items.length - 1 && (
            <span className="text-faint" aria-hidden>
              /
            </span>
          )}
        </li>
      ))}
    </ul>
  );
}

export function ArrowUpRight({ className = "h-4 w-4" }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth={1.6}
      className={className}
      aria-hidden
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M7 17L17 7M8 7h9v9" />
    </svg>
  );
}
