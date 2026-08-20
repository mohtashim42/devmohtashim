import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { experience } from "@/data/resume";

export default function Experience() {
  return (
    <section id="experience" className="px-6 md:px-10 py-24 md:py-32">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          path="~/experience.log"
          title="Commit history & work experience."
          note="Engineering roles, production milestones, and high-impact contributions."
        />

        <div className="relative pl-8 md:pl-10">
          <div className="absolute left-[7px] md:left-[9px] top-2 bottom-2 w-px bg-[var(--surface-border)]" />

          <div className="space-y-14">
            {experience.map((job, i) => (
              <Reveal key={job.id} delay={i * 0.08}>
                <div className="relative rounded-xl border border-[var(--surface-border)] bg-[var(--surface)]/40 p-6 md:p-8 hover:border-[var(--accent)]/40 transition-colors">
                  <span className="absolute -left-8 md:-left-10 top-6 w-3.5 h-3.5 rounded-full bg-[var(--accent)] pulse-dot -translate-x-1/2" />

                  <div className="flex flex-wrap items-baseline gap-x-3 gap-y-1 mb-3">
                    <span className="mono-label text-xs text-[var(--copper)] font-medium">
                      commit {job.id}
                    </span>
                    <span className="mono-label text-xs text-[var(--text-muted)]">
                      on {job.branch}
                    </span>
                    <span className="mono-label text-xs text-[var(--accent)] ml-auto px-2 py-0.5 rounded bg-[var(--bg)] border border-[var(--surface-border)]">
                      {job.period}
                    </span>
                  </div>

                  <h3 className="font-[var(--font-display)] text-xl md:text-2xl font-semibold text-[var(--text)] mb-1">
                    {job.role}
                  </h3>
                  <p className="text-sm text-[var(--text-muted)] mb-5 flex items-center gap-2">
                    <span className="text-[var(--copper)]">{job.org}</span>
                    <span>•</span>
                    <span>{job.location}</span>
                  </p>

                  <ul className="space-y-2.5 mono-label text-[13px] leading-relaxed">
                    {job.diff.map((line, li) => (
                      <li key={li} className="flex items-start gap-3">
                        <span className="text-[var(--accent)] shrink-0 font-bold mt-0.5">+</span>
                        <span className="text-[var(--text-muted)]">{line}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
