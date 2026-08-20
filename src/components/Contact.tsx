import Reveal from "./Reveal";
import { profile } from "@/data/resume";

export default function Contact() {
  return (
    <section id="contact" className="px-6 md:px-10 py-24 md:py-32 dot-grid relative">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(50% 60% at 50% 100%, rgba(232,166,114,0.08), transparent)",
        }}
      />
      <div className="max-w-3xl mx-auto text-center relative">
        <Reveal>
          <p className="mono-label text-xs text-[var(--accent)] mb-4">
            ~/contact --open
          </p>
          <h2 className="font-[var(--font-display)] text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text)] mb-6">
            Let&apos;s build something high-impact.
          </h2>
          <p className="text-[var(--text-muted)] max-w-lg mx-auto mb-10 leading-relaxed">
            Open for full-stack engineering roles, multi-model AI integrations, high-scale e-commerce platforms, and freelance contracts.
          </p>
        </Reveal>

        <Reveal delay={0.1}>
          <div className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface)]/70 backdrop-blur p-6 md:p-8 text-left max-w-lg mx-auto mb-10 shadow-2xl">
            <div className="flex gap-1.5 mb-5 pb-3 border-b border-[var(--surface-border)]/60">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--danger)]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--copper)]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]/70" />
              <span className="mono-label text-[11px] text-[var(--text-muted)] ml-auto">
                terminal --channels
              </span>
            </div>

            <div className="space-y-4">
              <div>
                <p className="mono-label text-xs text-[var(--text-muted)] mb-1">
                  $ contact --email
                </p>
                <a
                  href={`mailto:${profile.email}`}
                  className="mono-label text-sm text-[var(--accent)] hover:underline flex items-center gap-1.5"
                >
                  <span>{profile.email}</span>
                  <span>↗</span>
                </a>
              </div>

              <div>
                <p className="mono-label text-xs text-[var(--text-muted)] mb-1">
                  $ contact --phone
                </p>
                <a
                  href={`tel:${profile.phone.replace(/\s/g, "")}`}
                  className="mono-label text-sm text-[var(--text)] hover:text-[var(--accent)] transition-colors flex items-center gap-1.5"
                >
                  <span>{profile.phone}</span>
                  <span>↗</span>
                </a>
              </div>

              <div>
                <p className="mono-label text-xs text-[var(--text-muted)] mb-1">
                  $ contact --linkedin
                </p>
                <a
                  href={profile.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label text-sm text-[var(--copper)] hover:underline flex items-center gap-1.5"
                >
                  <span>{profile.linkedin.replace("https://", "")}</span>
                  <span>↗</span>
                </a>
              </div>

              <div>
                <p className="mono-label text-xs text-[var(--text-muted)] mb-1">
                  $ contact --github
                </p>
                <a
                  href={profile.github}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mono-label text-sm text-[var(--text)] hover:text-[var(--accent)] transition-colors flex items-center gap-1.5"
                >
                  <span>{profile.github.replace("https://", "")}</span>
                  <span>↗</span>
                </a>
              </div>
            </div>
          </div>
        </Reveal>

        <Reveal delay={0.2}>
          <div className="flex flex-wrap items-center justify-center gap-4">
            <a
              href={`mailto:${profile.email}`}
              className="inline-block mono-label text-xs md:text-sm px-7 py-3.5 rounded-lg bg-[var(--accent)] text-[#0d1117] font-semibold hover:bg-[var(--copper)] transition-all shadow-[0_0_20px_rgba(125,232,198,0.25)]"
            >
              send an email ↗
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-block mono-label text-xs md:text-sm px-6 py-3.5 rounded-lg border border-[var(--surface-border)] bg-[var(--surface)] text-[var(--text)] hover:border-[var(--copper)] hover:text-[var(--copper)] transition-all"
            >
              connect on linkedin ↗
            </a>
          </div>
        </Reveal>
      </div>

      <footer className="mt-24 pt-8 border-t border-[var(--surface-border)] max-w-6xl mx-auto flex flex-col sm:flex-row items-center justify-between gap-3 text-xs text-[var(--text-muted)] mono-label">
        <span>© {new Date().getFullYear()} {profile.name} — Full Stack & AI Engineer</span>
        <div className="flex items-center gap-4">
          <a href={profile.github} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
            GitHub
          </a>
          <span>•</span>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer" className="hover:text-[var(--accent)]">
            LinkedIn
          </a>
          <span>•</span>
          <span>{profile.location}</span>
        </div>
      </footer>
    </section>
  );
}
