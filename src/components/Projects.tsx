"use client";

import { useState } from "react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { projects } from "@/data/resume";

const categories = [
  "All",
  "Enterprise",
  "AI & Systems",
  "E-Commerce",
  "Agency / Tech",
  "Healthcare",
] as const;

export default function Projects() {
  const [selectedCategory, setSelectedCategory] = useState<string>("All");

  const filteredProjects =
    selectedCategory === "All"
      ? projects
      : projects.filter((p) => p.category === selectedCategory);

  return (
    <section id="projects" className="px-6 md:px-10 py-24 md:py-32 bg-[var(--bg-raised)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          path="~/projects --live"
          title="Shipped systems & production platforms."
          note="Enterprise real-time communication, autonomous multi-agent AI copilots, and live commercial platforms."
        />

        {/* Filter categories */}
        <Reveal delay={0.05}>
          <div className="flex flex-wrap items-center gap-2 mb-12">
            <span className="mono-label text-xs text-[var(--text-muted)] mr-2">
              filter:
            </span>
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`mono-label text-xs px-3.5 py-1.5 rounded-md border transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? "border-[var(--accent)] bg-[var(--accent)]/10 text-[var(--accent)] shadow-[0_0_12px_rgba(125,232,198,0.15)]"
                    : "border-[var(--surface-border)] bg-[var(--surface)]/40 text-[var(--text-muted)] hover:text-[var(--text)] hover:border-[var(--surface-border)]/80"
                }`}
              >
                {cat === "All" ? "./all" : cat.toLowerCase().replace(/\s+/g, "-")}
              </button>
            ))}
          </div>
        </Reveal>

        {/* Projects Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredProjects.map((project, i) => (
            <Reveal key={project.id} delay={i * 0.08}>
              <div className="group h-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface)]/60 hover:bg-[var(--surface)]/90 hover:border-[var(--accent)]/50 transition-all duration-300 p-6 flex flex-col justify-between relative overflow-hidden">
                {/* Subtle top ambient glow on hover */}
                <div className="absolute -top-16 -right-16 w-32 h-32 bg-[var(--accent)]/5 rounded-full blur-2xl group-hover:bg-[var(--accent)]/15 transition-all duration-500 pointer-events-none" />

                <div>
                  {/* Top Bar / Status */}
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <div className="flex items-center gap-2">
                      <span className="mono-label text-[11px] px-2 py-0.5 rounded bg-[var(--bg)] border border-[var(--surface-border)] text-[var(--copper)]">
                        {project.category}
                      </span>
                    </div>

                    <div className="flex items-center gap-2">
                      {project.liveUrl ? (
                        <a
                          href={project.liveUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="flex items-center gap-1.5 mono-label text-[11px] text-[var(--accent)] hover:underline"
                        >
                          <span className="w-2 h-2 rounded-full bg-[var(--accent)] pulse-dot" />
                          <span>LIVE</span>
                        </a>
                      ) : (
                        <span className="flex items-center gap-1.5 mono-label text-[11px] text-[var(--copper)]">
                          <span className="w-2 h-2 rounded-full bg-[var(--copper)]" />
                          <span>REPO</span>
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Title & Subtitle */}
                  <h3 className="font-[var(--font-display)] text-xl font-semibold text-[var(--text)] group-hover:text-[var(--accent)] transition-colors mb-1">
                    {project.title}
                  </h3>
                  <p className="mono-label text-xs text-[var(--copper-dim)] mb-3.5">
                    {project.subtitle}
                  </p>

                  {/* Description */}
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed mb-5">
                    {project.description}
                  </p>

                  {/* Key Highlights */}
                  {project.highlights && project.highlights.length > 0 && (
                    <div className="mb-5 space-y-1.5">
                      {project.highlights.map((h, hi) => (
                        <div key={hi} className="flex items-center gap-2 text-xs text-[var(--text-muted)]">
                          <span className="text-[var(--accent)] text-xs">▹</span>
                          <span>{h}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>

                {/* Bottom section: Tags & Live Link */}
                <div className="pt-4 border-t border-[var(--surface-border)]/60 mt-auto">
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {project.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] mono-label px-2 py-0.5 rounded bg-[var(--bg)]/80 border border-[var(--surface-border)]/60 text-[var(--text-muted)]"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between pt-1">
                    {project.liveUrl && (
                      <a
                        href={project.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mono-label text-xs text-[var(--accent)] hover:text-white transition-colors group/link font-medium"
                      >
                        <span>visit {project.displayUrl || "website"}</span>
                        <span className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform">
                          ↗
                        </span>
                      </a>
                    )}

                    {project.githubUrl && !project.liveUrl && (
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 mono-label text-xs text-[var(--accent)] hover:text-white transition-colors group/link font-medium"
                      >
                        <span>view architecture</span>
                        <span className="group-hover/link:translate-x-0.5 group-hover/link:-translate-y-0.5 transition-transform">
                          ↗
                        </span>
                      </a>
                    )}

                    <span className="mono-label text-[10px] text-[var(--text-muted)]/50 ml-auto">
                      id:{project.id}
                    </span>
                  </div>
                </div>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
