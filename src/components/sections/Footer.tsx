const NAV_LINKS = [
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Projects", href: "#projects" },
  { label: "Engineering", href: "#engineering" },
  { label: "Education", href: "#education" },
  { label: "Contact", href: "#contact" },
];

const SOCIAL_LINKS = [
  { label: "GitHub", href: "https://github.com/arundodamani27" },
  { label: "LinkedIn", href: "https://linkedin.com/in/arundodamani" },
  { label: "Email", href: "mailto:arundodamani27@gmail.com" },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    // Always dark, whatever the page theme, so it reads as a closing band.
    <footer data-theme="dark" className="bg-paper px-4 text-ink sm:px-8 lg:px-12">
      <div className="mx-auto max-w-6xl pt-20 pb-8">
        <div className="grid gap-12 md:grid-cols-[1.5fr_1fr_1fr]">
          <div>
            <a href="#hero" className="font-serif text-5xl leading-none tracking-tight sm:text-6xl">
              Arun<span className="text-accent">.</span>
            </a>
            <p className="mt-4 max-w-xs text-sm leading-relaxed opacity-60">
              Full-stack engineer building fast, polished products end-to-end.
            </p>
          </div>

          <nav aria-label="Footer">
            <p className="label opacity-50">Navigate</p>
            <ul className="mt-4 space-y-2">
              {NAV_LINKS.map((l) => (
                <li key={l.href}>
                  <a href={l.href} className="link-underline text-sm opacity-80 hover:opacity-100">
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <div>
            <p className="label opacity-50">Elsewhere</p>
            <ul className="mt-4 space-y-2">
              {SOCIAL_LINKS.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    target={l.href.startsWith("mailto") ? undefined : "_blank"}
                    rel="noopener noreferrer"
                    className="link-underline text-sm opacity-80 hover:opacity-100"
                  >
                    {l.label} ↗
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="mt-20 flex flex-col gap-3 border-t border-line pt-6 text-xs opacity-50 sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} Arun. All rights reserved.</p>
          <p>Built with Next.js, TypeScript, Tailwind &amp; Framer Motion</p>
          <a href="#hero" className="hover:opacity-100">
            Back to top ↑
          </a>
        </div>
      </div>
    </footer>
  );
}
