import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile, languages } from "@/data/resume";

const specs = [
  { key: "role", value: profile.role },
  { key: "location", value: profile.location },
  { key: "focus", value: "Full-Stack · Multi-LLM Systems · E-Commerce" },
  { key: "languages", value: languages.join(", ") },
  { key: "github", value: profile.githubUsername, href: profile.github },
  { key: "linkedin", value: profile.linkedinUsername, href: profile.linkedin },
  { key: "uptime", value: "3+ years (shipping since 2021)" },
];

export default function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          path="~/about.md"
          title="A full stack & AI engineer who builds and ships end to end."
          note="From database schema & high-throughput APIs to polished production storefronts."
        />
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 items-start">
          <Reveal delay={0.05}>
            <div className="space-y-5 text-[var(--text-muted)] text-base md:text-lg leading-relaxed">
              <p>
                I build production-grade web applications, enterprise microservices, and multi-model AI integrations.
                Over the past 3+ years, I have engineered and launched 15+ production e-commerce platforms, SaaS systems,
                and real-time applications with a strong focus on clean code architecture, database optimization, and sub-200ms API performance.
              </p>
              <p>
                My core expertise spans JavaScript/TypeScript (React, Next.js, Node.js, NestJS), Python (FastAPI, Flask), React Native (Expo),
                and modern AI workflows including multi-LLM gateways (concurrent fan-out, SSE streaming, Judge models) and WhatsApp AI bots.
              </p>
              <p>
                Whether architecting multi-tenant e-commerce platforms like <span className="text-[var(--accent)] font-medium">Cerova</span>,
                high-volume storefronts like <span className="text-[var(--accent)] font-medium">Maffs Mobile</span> and <span className="text-[var(--accent)] font-medium">Flex Armour</span>,
                or developing high-performance AI engines, I deliver scalable systems built for real-world traffic.
              </p>
            </div>
          </Reveal>

          <Reveal delay={0.15}>
            <div className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface)]/60 backdrop-blur p-6">
              <div className="flex items-center justify-between mb-4 pb-3 border-b border-[var(--surface-border)]/60">
                <p className="mono-label text-xs text-[var(--text-muted)]">
                  specs --show --detailed
                </p>
                <span className="flex items-center gap-1.5 mono-label text-[11px] text-[var(--accent)]">
                  <span className="w-2 h-2 rounded-full bg-[var(--accent)] pulse-dot" />
                  active
                </span>
              </div>

              <dl className="space-y-3.5">
                {specs.map((s) => (
                  <div
                    key={s.key}
                    className="flex justify-between items-center gap-4 text-sm border-b border-[var(--surface-border)]/40 pb-3 last:border-none last:pb-0"
                  >
                    <dt className="mono-label text-xs text-[var(--copper)] shrink-0">
                      {s.key}
                    </dt>
                    <dd className="text-[var(--text)] text-right mono-label text-xs truncate max-w-[240px]">
                      {s.href ? (
                        <a
                          href={s.href}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="text-[var(--accent)] hover:underline flex items-center gap-1 justify-end"
                        >
                          <span>{s.value}</span>
                          <span>↗</span>
                        </a>
                      ) : (
                        s.value
                      )}
                    </dd>
                  </div>
                ))}
              </dl>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
