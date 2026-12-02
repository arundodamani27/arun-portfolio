"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useState } from "react";
import type { FormEvent } from "react";
import { ArrowUpRight, Reveal, Section } from "@/components/ui/Section";

type FormState = "idle" | "submitting" | "success" | "error";

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

const CONTACT_CHANNELS = [
  { label: "Email", value: "arundodamani27@gmail.com", href: "mailto:arundodamani27@gmail.com" },
  { label: "GitHub", value: "github.com/arundodamani27", href: "https://github.com/arundodamani27" },
  { label: "LinkedIn", value: "linkedin.com/in/arundodamani", href: "https://linkedin.com/in/arundodamani" },
];

const SUBJECTS = ["Job opportunity", "Freelance project", "Open source collab", "Just saying hi", "Other"];

const EMPTY: FormData = { name: "", email: "", subject: "", message: "" };

const fieldClass =
  "w-full border-0 border-b border-line bg-transparent px-0 py-3 text-lg text-ink placeholder:text-faint outline-none transition-colors focus:border-accent focus:ring-0";

export default function Contact() {
  const [formData, setFormData] = useState<FormData>(EMPTY);
  const [formState, setFormState] = useState<FormState>("idle");

  const set = (key: keyof FormData) => (v: string) => setFormData((prev) => ({ ...prev, [key]: v }));

  const isValid = Boolean(formData.name && formData.email && formData.message);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    if (!isValid) return;
    try {
      setFormState("submitting");
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(formData),
      });
      if (!res.ok) throw new Error(`Request failed: ${res.status}`);
      setFormState("success");
    } catch (error) {
      console.error(error);
      setFormState("error");
    }
  };

  return (
    <Section
      id="contact"
      index="06"
      label="Contact"
      title={
        <>
          Let&apos;s build something <em className="text-accent">together.</em>
        </>
      }
      intro="Whether you have a role in mind, an idea to explore, or just want to connect — my inbox is open. I reply within 24 hours."
    >
      <div className="grid gap-16 lg:grid-cols-[1.4fr_1fr]">
        <Reveal>
          <AnimatePresence mode="wait">
            {formState === "success" ? (
              <motion.div
                key="success"
                initial={{ opacity: 0, y: 12 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="border-l-2 border-accent py-4 pl-6"
                role="status"
              >
                <h3 className="font-serif text-3xl text-ink">Message sent!</h3>
                <p className="mt-2 text-muted">Thanks for reaching out. I&apos;ll get back to you within 24 hours.</p>
                <button
                  type="button"
                  onClick={() => {
                    setFormData(EMPTY);
                    setFormState("idle");
                  }}
                  className="link-underline mt-6 text-sm text-ink"
                >
                  Send another message →
                </button>
              </motion.div>
            ) : (
              <motion.form
                key="form"
                onSubmit={handleSubmit}
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                className="space-y-10"
                noValidate
              >
                <div className="grid gap-10 sm:grid-cols-2">
                  <label className="block">
                    <span className="label text-muted">
                      Full name <span className="text-accent">*</span>
                    </span>
                    <input
                      required
                      autoComplete="name"
                      value={formData.name}
                      onChange={(e) => set("name")(e.target.value)}
                      placeholder="Jane Smith"
                      className={fieldClass}
                    />
                  </label>
                  <label className="block">
                    <span className="label text-muted">
                      Email address <span className="text-accent">*</span>
                    </span>
                    <input
                      required
                      type="email"
                      autoComplete="email"
                      value={formData.email}
                      onChange={(e) => set("email")(e.target.value)}
                      placeholder="jane@company.com"
                      className={fieldClass}
                    />
                  </label>
                </div>

                <fieldset>
                  <legend className="label text-muted">What&apos;s this about?</legend>
                  <div className="mt-4 flex flex-wrap gap-2">
                    {SUBJECTS.map((s) => {
                      const selected = formData.subject === s;
                      return (
                        <button
                          key={s}
                          type="button"
                          aria-pressed={selected}
                          onClick={() => set("subject")(selected ? "" : s)}
                          className={`rounded-full border px-4 py-2 text-sm transition-colors ${
                            selected
                              ? "border-ink bg-ink text-paper"
                              : "border-line text-ink-2 hover:border-ink"
                          }`}
                        >
                          {s}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <label className="block">
                  <span className="flex items-center justify-between">
                    <span className="label text-muted">
                      Message <span className="text-accent">*</span>
                    </span>
                    <span className="label text-faint">{formData.message.length} / 1000</span>
                  </span>
                  <textarea
                    required
                    rows={5}
                    maxLength={1000}
                    value={formData.message}
                    onChange={(e) => set("message")(e.target.value)}
                    placeholder="Tell me about your project, role, or just say hello..."
                    className={`${fieldClass} resize-none`}
                  />
                </label>

                <div className="flex flex-wrap items-center gap-6">
                  <button
                    type="submit"
                    disabled={!isValid || formState === "submitting"}
                    className="group inline-flex items-center gap-2 rounded-full bg-accent px-7 py-3.5 text-sm font-medium text-accent-ink transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    {formState === "submitting" ? "Sending…" : "Send message"}
                    <span className="transition-transform group-hover:translate-x-0.5" aria-hidden>
                      →
                    </span>
                  </button>
                  <p className="text-xs text-faint">No spam, ever. Your info stays private.</p>
                </div>

                {formState === "error" && (
                  <p role="alert" className="text-sm text-accent">
                    Something went wrong sending your message. Please try again or email me directly.
                  </p>
                )}
              </motion.form>
            )}
          </AnimatePresence>
        </Reveal>

        <Reveal delay={0.1} className="space-y-12">
          <div>
            <p className="label flex items-center gap-2 text-ink">
              <span className="h-2 w-2 rounded-full bg-accent" aria-hidden />
              Available for work
            </p>
            <p className="mt-3 leading-relaxed text-muted">
              Currently open to full-time roles and select freelance projects. Especially excited
              about developer tools, AI products, and high-growth startups.
            </p>
          </div>

          <div>
            <p className="label text-faint">Reach me anywhere</p>
            <ul className="mt-4 border-t border-line">
              {CONTACT_CHANNELS.map((c) => (
                <li key={c.label}>
                  <a
                    href={c.href}
                    target={c.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="group flex items-center justify-between gap-4 border-b border-line py-4"
                  >
                    <span>
                      <span className="label block text-faint">{c.label}</span>
                      <span className="mt-1 block break-all text-ink">{c.value}</span>
                    </span>
                    <ArrowUpRight className="h-4 w-4 shrink-0 text-muted transition-all group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-accent" />
                  </a>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-sm text-muted">
              Typical response time is <span className="text-ink">under 24 hours</span>.
            </p>
          </div>
        </Reveal>
      </div>
    </Section>
  );
}
