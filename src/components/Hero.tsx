"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/data/resume";

const lines = [
  { prompt: "$", text: "whoami" },
  { prompt: ">", text: "muhammad_mohtashim" },
  { prompt: "$", text: "cat role.txt" },
  { prompt: ">", text: "Software Engineer — Enterprise · WebRTC · Multi-Agent AI" },
  { prompt: "$", text: "shipped --stats" },
  { prompt: ">", text: "2,600+ GitHub commits · 15+ production apps · RajcoTalk & Copilot" },
  { prompt: "$", text: "status --check" },
  { prompt: ">", text: "building enterprise systems @ Rajco Industries ●", success: true },
];

const frameStats = [
  { value: "2,600+", label: "Commits", accent: "text-[var(--accent)]" },
  { value: "15+", label: "Shipped", accent: "text-[var(--text)]" },
  { value: "5.0 ★", label: "Upwork", accent: "text-[var(--copper)]" },
];

function useTypedLines(active: boolean) {
  const [doneLines, setDoneLines] = useState<string[]>([]);
  const [currentText, setCurrentText] = useState("");
  const [lineIndex, setLineIndex] = useState(0);

  useEffect(() => {
    if (!active) return;
    if (lineIndex >= lines.length) return;

    const full = `${lines[lineIndex].prompt} ${lines[lineIndex].text}`;
    if (currentText.length < full.length) {
      const t = setTimeout(
        () => setCurrentText(full.slice(0, currentText.length + 1)),
        currentText.length === 0 ? 220 : 18
      );
      return () => clearTimeout(t);
    } else {
      const t = setTimeout(() => {
        setDoneLines((d) => [...d, full]);
        setCurrentText("");
        setLineIndex((i) => i + 1);
      }, 380);
      return () => clearTimeout(t);
    }
  }, [active, currentText, lineIndex]);

  return { doneLines, currentText, finished: lineIndex >= lines.length };
}

export default function Hero() {
  const [active, setActive] = useState(false);
  useEffect(() => {
    const t = setTimeout(() => setActive(true), 300);
    return () => clearTimeout(t);
  }, []);
  const { doneLines, currentText, finished } = useTypedLines(active);

  return (
    <section
      id="top"
      className="relative min-h-screen flex items-center dot-grid pt-24 pb-16 px-6 md:px-10"
    >
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            "radial-gradient(60% 50% at 50% 0%, rgba(125,232,198,0.08), transparent)",
        }}
      />
      <div className="max-w-6xl mx-auto grid md:grid-cols-[1.15fr_0.85fr] gap-12 md:gap-16 items-center w-full relative">
        <div>
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="flex flex-wrap items-center gap-3 mb-5"
          >
            <span className="mono-label text-xs text-[var(--copper)]">
              /home/mohtashim — portfolio.tsx
            </span>
            <span className="mono-label text-[11px] px-2.5 py-0.5 rounded-full border border-[var(--accent)]/40 text-[var(--accent)] bg-[var(--accent)]/10 flex items-center gap-1.5">
              <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-dot" />
              Software Engineer · Full-Stack &amp; AI
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-[var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-[var(--text)] mb-6"
          >
            I ship real-time apps,
            <br />
            <span className="text-[var(--accent)]">resilient backends,</span>
            <br />
            and systems that last.
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="text-[var(--text-muted)] text-base md:text-lg max-w-lg mb-8 leading-relaxed"
          >
            {profile.summary}
          </motion.p>

          {/* Quick Action Links */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.25 }}
            className="flex flex-wrap items-center gap-3 mb-8"
          >
            <a
              href="#projects"
              className="mono-label text-xs px-5 py-2.5 rounded-md bg-[var(--accent)] text-[#0d1117] font-semibold hover:bg-[var(--copper)] transition-all flex items-center gap-2 shadow-[0_0_20px_rgba(125,232,198,0.2)]"
            >
              <span>Explore Projects</span>
              <span>↓</span>
            </a>
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-label text-xs px-4 py-2.5 rounded-md border border-[var(--surface-border)] bg-[var(--surface)]/70 text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)] transition-all flex items-center gap-1.5"
            >
              <span>GitHub</span>
              <span className="text-[var(--accent)]">({profile.githubContributions})</span>
              <span>↗</span>
            </a>
            <a
              href={profile.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="mono-label text-xs px-4 py-2.5 rounded-md border border-[var(--surface-border)] bg-[var(--surface)]/70 text-[var(--text)] hover:border-[var(--copper)] hover:text-[var(--copper)] transition-all flex items-center gap-1.5"
            >
              <span>LinkedIn</span>
              <span>↗</span>
            </a>
          </motion.div>

          {/* Terminal Box */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="rounded-lg border border-[var(--surface-border)] bg-[var(--surface)]/70 backdrop-blur px-5 py-4 max-w-md shadow-xl"
          >
            <div className="flex gap-1.5 mb-3">
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--danger)]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--copper)]/70" />
              <span className="w-2.5 h-2.5 rounded-full bg-[var(--accent)]/70" />
            </div>
            <div className="mono-label text-[13px] leading-relaxed min-h-[148px]">
              {doneLines.map((l, i) => (
                <div
                  key={i}
                  className={
                    l.startsWith(">")
                      ? "text-[var(--accent)]"
                      : "text-[var(--text)]"
                  }
                >
                  {l}
                </div>
              ))}
              {!finished && (
                <div
                  className={
                    currentText.startsWith(">")
                      ? "text-[var(--accent)]"
                      : "text-[var(--text)]"
                  }
                >
                  {currentText}
                  <span className="cursor-blink">&nbsp;</span>
                </div>
              )}
              {finished && (
                <div className="text-[var(--text)]">
                  <span className="cursor-blink">&nbsp;</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>

        {/* Redesigned Architectural Portrait Frame */}
        <motion.div
          initial={{ opacity: 0, scale: 0.94, y: 12 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="relative w-full max-w-[300px] sm:max-w-[325px] md:max-w-[340px] group">
            {/* Ambient Dual-Tone Aura */}
            <div
              className="absolute -inset-6 rounded-3xl pointer-events-none blur-2xl opacity-75 transition-opacity duration-500 group-hover:opacity-100"
              style={{
                background:
                  "radial-gradient(circle at 20% 15%, rgba(125,232,198,0.18), transparent 55%), radial-gradient(circle at 85% 85%, rgba(232,166,114,0.16), transparent 55%)",
              }}
            />

            {/* Offset Architectural Backplate */}
            <div className="absolute inset-0 translate-x-3 translate-y-3 rounded-2xl border border-[var(--accent)]/25 bg-[var(--bg-raised)]/90 dot-grid pointer-events-none transition-transform duration-500 group-hover:translate-x-4 group-hover:translate-y-4" />

            {/* Precision Corner Brackets */}
            <span className="pointer-events-none absolute -top-1.5 -left-1.5 w-4 h-4 border-t-2 border-l-2 border-[var(--accent)] rounded-tl-md z-20 transition-colors duration-300 group-hover:border-white" />
            <span className="pointer-events-none absolute -top-1.5 -right-1.5 w-4 h-4 border-t-2 border-r-2 border-[var(--copper)] rounded-tr-md z-20 transition-colors duration-300 group-hover:border-[var(--accent)]" />
            <span className="pointer-events-none absolute -bottom-1.5 -left-1.5 w-4 h-4 border-b-2 border-l-2 border-[var(--copper)] rounded-bl-md z-20 transition-colors duration-300 group-hover:border-[var(--accent)]" />
            <span className="pointer-events-none absolute -bottom-1.5 -right-1.5 w-4 h-4 border-b-2 border-r-2 border-[var(--accent)] rounded-br-md z-20 transition-colors duration-300 group-hover:border-white" />

            {/* Main Studio Matte Card */}
            <div className="relative rounded-2xl border border-[var(--surface-border)] bg-[var(--surface)]/95 backdrop-blur-md p-3 shadow-[0_24px_60px_rgba(0,0,0,0.65)]">
              {/* Top Telemetry Header */}
              <div className="flex items-center justify-between px-1 pb-2.5 mb-2.5 border-b border-[var(--surface-border)]/70">
                <div className="flex items-center gap-2">
                  <div className="flex gap-1">
                    <span className="w-2 h-2 rounded-full bg-[var(--danger)]/75" />
                    <span className="w-2 h-2 rounded-full bg-[var(--copper)]/75" />
                    <span className="w-2 h-2 rounded-full bg-[var(--accent)]/75" />
                  </div>
                  <span className="mono-label text-[10px] text-[var(--text-muted)]">
                    profile.raw
                  </span>
                </div>
                <span className="mono-label text-[10px] text-[var(--accent)] flex items-center gap-1.5">
                  <span className="w-1.5 h-1.5 rounded-full bg-[var(--accent)] pulse-dot" />
                  <span>SIALKOT · PK</span>
                </span>
              </div>

              {/* Inner Portrait Viewport */}
              <div className="relative aspect-[4/5] w-full rounded-xl overflow-hidden border border-[var(--surface-border)] bg-[#141a22]">
                <Image
                  src={profile.photo}
                  alt={profile.name}
                  fill
                  sizes="(max-width: 768px) 300px, 340px"
                  preload
                  className="object-cover object-top brightness-[0.94] contrast-[1.05] saturate-[0.95] transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Studio Edge Vignette for Seamless Dark Integration */}
                <div
                  className="absolute inset-0 pointer-events-none"
                  style={{
                    background:
                      "radial-gradient(ellipse at 50% 42%, transparent 48%, rgba(13,17,23,0.58) 100%)",
                  }}
                />

                {/* Bottom Fade Into Identity Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#0d1117] via-[#0d1117]/25 to-transparent pointer-events-none" />

                {/* Top Glass Specular Hairline */}
                <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-white/20 to-transparent pointer-events-none" />

                {/* Bottom Identity Badge */}
                <div className="absolute inset-x-0 bottom-0 p-3.5 flex items-end justify-between gap-2 z-10">
                  <div>
                    <p className="font-[var(--font-display)] text-sm font-semibold text-[var(--text)] leading-tight">
                      {profile.name}
                    </p>
                    <p className="mono-label text-[11px] text-[var(--accent)] mt-0.5">
                      Software Engineer
                    </p>
                  </div>
                  <span className="mono-label text-[10px] px-2 py-0.5 rounded border border-[var(--copper)]/40 bg-[#0d1117]/85 text-[var(--copper)] backdrop-blur-sm shrink-0">
                    LAN · AI · WEB
                  </span>
                </div>
              </div>

              {/* Bottom Telemetry Strip */}
              <div className="grid grid-cols-3 gap-2 pt-3">
                {frameStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border border-[var(--surface-border)]/70 bg-[var(--bg)]/75 py-1.5 px-2 text-center"
                  >
                    <p className={`mono-label text-xs font-semibold ${stat.accent}`}>
                      {stat.value}
                    </p>
                    <p className="mono-label text-[9px] text-[var(--text-muted)] uppercase mt-0.5">
                      {stat.label}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
