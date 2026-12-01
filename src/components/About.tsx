import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { profile, languages } from "@/data/resume";

const specs = [
  { key: "role", value: `${profile.role} @ Rajco Industries` },
  { key: "location", value: profile.location },
  { key: "focus", value: "Enterprise · WebRTC · Multi-Agent AI" },
  { key: "languages", value: languages.join(", ") },
  {
    key: "github",
    value: `${profile.githubUsername} (${profile.githubContributions})`,
    href: profile.github,
  },
  { key: "linkedin", value: profile.linkedinUsername, href: profile.linkedin },
  { key: "uptime", value: "4+ years (shipping since 2021)" },
];

export default function About() {
  return (
    <section id="about" className="px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          path="~/about.md"
          title="A software engineer who architects and ships end to end."
          note="From air-gapped LAN/WAN real-time platforms and Oracle RAG pipelines to production storefronts."
        />
        <div className="grid md:grid-cols-[1.2fr_1fr] gap-12 items-start">
          <Reveal delay={0.05}>
            <div className="space-y-5 text-[var(--text-muted)] text-base md:text-lg leading-relaxed">
              <p>
                I specialize in scalable enterprise web and cross-platform mobile/desktop systems,
                high-throughput backend APIs, and real-time distributed architectures. Across 4+ years
                of shipping production software and 2,600+ GitHub contributions, I have delivered 15+
                production platforms spanning ERP, unified communications, and e-commerce.
              </p>
              <p>
                At <span className="text-[var(--accent)] font-medium">Rajco Industries</span>, I engineer
                mission-critical enterprise systems using React Native (Expo), Electron, Node.js, TypeScript,
                and Python FastAPI—powering dual-topology air-gapped LAN &amp; cloud WAN networks, LiveKit
                WebRTC SFU video/voice pipelines, Redis Pub/Sub, and PostgreSQL/Oracle DB connection pools.
              </p>
              <p>
                From building flagship internal platforms like{" "}
                <span className="text-[var(--accent)] font-medium">RajcoTalk (RT)</span> and autonomous
                multi-agent <span className="text-[var(--accent)] font-medium">Rajco Copilot</span> to
                high-traffic commercial products like{" "}
                <span className="text-[var(--accent)] font-medium">Cerova</span>,{" "}
                <span className="text-[var(--accent)] font-medium">Maffs Mobile</span>, and{" "}
                <span className="text-[var(--accent)] font-medium">Flex Armour</span>, I build resilient
                software engineered for real-world scale.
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
