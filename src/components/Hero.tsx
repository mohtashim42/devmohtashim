"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Image from "next/image";
import { profile } from "@/data/resume";

const lines = [
  { prompt: "$", text: "whoami" },
  { prompt: ">", text: "muhammad_mohtashim" },
  { prompt: "$", text: "cat role.txt" },
  { prompt: ">", text: "Full Stack & AI Engineer — MERN · Next.js · FastAPI · Multi-LLM" },
  { prompt: "$", text: "shipped --stats" },
  { prompt: ">", text: "15+ live production e-commerce & SaaS platforms" },
  { prompt: "$", text: "status --check" },
  { prompt: ">", text: "available for high-impact opportunities ●", success: true },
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
              Full Stack & AI Engineer
            </span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="font-[var(--font-display)] text-4xl sm:text-5xl md:text-6xl font-semibold leading-[1.05] tracking-tight text-[var(--text)] mb-6"
          >
            Building high-scale
            <br />
            <span className="text-[var(--accent)]">full-stack & AI systems</span>
            <br />
            end to end.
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

        <motion.div
          initial={{ opacity: 0, scale: 0.92 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="relative flex justify-center md:justify-end"
        >
          <div className="scan-ring rounded-2xl">
            <div className="relative w-56 h-64 sm:w-64 sm:h-72 md:w-72 md:h-80 rounded-2xl overflow-hidden border border-[var(--surface-border)]">
              <Image
                src={profile.photo}
                alt={profile.name}
                fill
                sizes="(max-width: 768px) 260px, 320px"
                className="object-cover grayscale-[10%]"
                priority
              />
              <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg)]/40 via-transparent to-transparent" />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
