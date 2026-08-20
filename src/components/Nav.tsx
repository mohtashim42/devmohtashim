"use client";

import { useEffect, useState } from "react";
import { profile } from "@/data/resume";

const links = [
  { id: "about", label: "~/about" },
  { id: "projects", label: "~/projects" },
  { id: "stack", label: "~/stack" },
  { id: "experience", label: "~/experience" },
  { id: "metrics", label: "~/metrics" },
  { id: "contact", label: "~/contact" },
];

export default function Nav() {
  const [active, setActive] = useState("about");
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    const sections = links
      .map((l) => document.getElementById(l.id))
      .filter(Boolean) as HTMLElement[];

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActive(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -35% 0px", threshold: 0 }
    );

    sections.forEach((s) => observer.observe(s));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      className={`fixed top-0 inset-x-0 z-50 transition-all duration-300 ${
        scrolled
          ? "bg-[var(--bg)]/90 backdrop-blur-md border-b border-[var(--surface-border)] shadow-lg"
          : "bg-transparent"
      }`}
    >
      <div className="max-w-6xl mx-auto flex items-center justify-between px-6 md:px-10 h-16">
        <a href="#top" className="mono-label text-sm text-[var(--text)] font-medium flex items-center gap-1.5 group">
          <span className="text-[var(--accent)] font-mono group-hover:rotate-12 transition-transform">▹</span>
          <span>mohtashim</span>
          <span className="text-[var(--accent)]">.dev</span>
        </a>

        <ul className="hidden md:flex items-center gap-7">
          {links.map((l) => (
            <li key={l.id}>
              <a
                href={`#${l.id}`}
                className={`mono-label text-xs transition-colors ${
                  active === l.id
                    ? "text-[var(--accent)] font-medium"
                    : "text-[var(--text-muted)] hover:text-[var(--text)]"
                }`}
              >
                {l.label}
              </a>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-3">
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            className="hidden sm:inline-flex mono-label text-xs px-3 py-1.5 rounded border border-[var(--surface-border)] text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--surface-border)]/80 transition-colors"
          >
            GitHub
          </a>
          <a
            href={`mailto:${profile.email}`}
            className="mono-label text-xs px-3.5 py-1.5 rounded border border-[var(--accent)]/40 text-[var(--accent)] bg-[var(--accent)]/5 hover:bg-[var(--accent)] hover:text-[#0d1117] transition-all font-medium"
          >
            say hi ↗
          </a>
        </div>
      </div>
    </nav>
  );
}
