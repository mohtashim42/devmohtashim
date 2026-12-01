"use client";

import { motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { stackGroups, skillMeters } from "@/data/resume";

export default function Skills() {
  return (
    <section id="stack" className="px-6 md:px-10 py-24 md:py-32 bg-[var(--bg-raised)]">
      <div className="max-w-6xl mx-auto">
        <SectionHeading
          path="~/stack.json"
          title="Technologies, frameworks & tools."
          note="Production stack across cross-platform enterprise apps, real-time WebRTC/Redis systems, Oracle/PostgreSQL data, and multi-agent AI."
        />

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-16">
          {stackGroups.map((group, gi) => (
            <Reveal key={group.label} delay={gi * 0.06}>
              <div className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface)]/50 hover:bg-[var(--surface)]/80 hover:border-[var(--accent)]/30 transition-all p-5 h-full flex flex-col">
                <p className="mono-label text-xs text-[var(--accent)] mb-4 flex items-center gap-2">
                  <span className="text-[var(--copper)]">{"//"}</span>
                  <span className="uppercase tracking-wider">{group.label}</span>
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {group.items.map((item) => (
                    <span
                      key={item}
                      className="text-xs md:text-sm px-3 py-1.5 rounded-md border border-[var(--surface-border)] text-[var(--text)] bg-[var(--bg)]/50 hover:border-[var(--accent)]/40 transition-colors"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            </Reveal>
          ))}
        </div>

        <Reveal delay={0.1}>
          <div className="rounded-xl border border-[var(--surface-border)] bg-[var(--surface)]/40 p-6 md:p-8">
            <div className="flex items-center justify-between mb-6">
              <p className="mono-label text-xs text-[var(--text-muted)]">
                top --stack --core-proficiency
              </p>
              <span className="mono-label text-[11px] text-[var(--copper)]">
                benchmarked on production delivery
              </span>
            </div>

            <div className="grid md:grid-cols-2 gap-x-8 gap-y-5">
              {skillMeters.map((s, i) => (
                <div key={s.label}>
                  <div className="flex justify-between mb-1.5">
                    <span className="text-sm text-[var(--text)] font-medium">{s.label}</span>
                    <span className="mono-label text-xs text-[var(--accent)]">
                      {s.value}%
                    </span>
                  </div>
                  <div className="h-2 rounded-full bg-[var(--surface-border)] overflow-hidden">
                    <motion.div
                      className="h-full rounded-full"
                      style={{
                        background:
                          "linear-gradient(90deg, var(--accent-dim), var(--accent))",
                      }}
                      initial={{ width: 0 }}
                      whileInView={{ width: `${s.value}%` }}
                      viewport={{ once: true, margin: "-60px" }}
                      transition={{ duration: 0.9, delay: i * 0.05, ease: "easeOut" }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
