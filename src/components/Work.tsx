import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { accomplishments, education } from "@/data/resume";

export default function Work() {
  return (
    <section id="metrics" className="px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          path="~/metrics --track-record"
          title="Milestones & production track record."
          note="Key engineering achievements and formal academic foundation."
        />

        <div className="grid md:grid-cols-3 gap-6 mb-20">
          {accomplishments.map((a, i) => (
            <Reveal key={a.id} delay={i * 0.08}>
              <div className="h-full rounded-xl border border-[var(--surface-border)] bg-[var(--surface)]/50 p-6 flex flex-col justify-between hover:border-[var(--accent)]/30 transition-colors">
                <div>
                  <div className="flex items-center justify-between mb-6">
                    <span className="mono-label text-xs text-[var(--text-muted)]">
                      milestone_{a.id}
                    </span>
                    <span className="flex items-center gap-2">
                      <span className="w-2 h-2 rounded-full bg-[var(--accent)] pulse-dot" />
                      <span className="mono-label text-[11px] text-[var(--accent)] uppercase font-semibold">
                        {a.status}
                      </span>
                    </span>
                  </div>
                  <h3 className="font-[var(--font-display)] text-lg font-semibold text-[var(--text)] mb-2">
                    {a.title}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] leading-relaxed">
                    {a.detail}
                  </p>
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal>
          <div className="flex items-center gap-2 mb-6">
            <span className="mono-label text-xs text-[var(--copper)]">
              ~/education.log
            </span>
            <div className="h-px flex-1 bg-[var(--surface-border)]/60" />
          </div>
        </Reveal>

        <div className="grid md:grid-cols-1 gap-6 max-w-2xl">
          {education.map((ed, i) => (
            <Reveal key={ed.school} delay={i * 0.08}>
              <div className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface)]/40 p-6 hover:border-[var(--copper)]/40 transition-colors">
                <div className="flex flex-wrap justify-between items-start mb-2 gap-4">
                  <div>
                    <h4 className="font-[var(--font-display)] text-lg font-semibold text-[var(--text)]">
                      {ed.school}
                    </h4>
                    <p className="text-sm text-[var(--accent)] mt-0.5">{ed.degree}</p>
                  </div>
                  <span className="mono-label text-xs text-[var(--copper)] px-2.5 py-1 rounded bg-[var(--bg)] border border-[var(--surface-border)] shrink-0">
                    {ed.period}
                  </span>
                </div>
                <p className="text-xs text-[var(--text-muted)] mt-2 mono-label">
                  {ed.location}
                </p>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
