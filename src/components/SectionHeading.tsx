import Reveal from "./Reveal";

export default function SectionHeading({
  path,
  title,
  note,
}: {
  path: string;
  title: string;
  note?: string;
}) {
  return (
    <Reveal className="mb-12 md:mb-16">
      <p className="mono-label text-xs md:text-sm text-[var(--accent)] mb-3">
        {path}
      </p>
      <div className="flex items-end justify-between flex-wrap gap-4">
        <h2 className="font-[var(--font-display)] text-3xl md:text-5xl font-semibold tracking-tight text-[var(--text)]">
          {title}
        </h2>
        {note && (
          <p className="mono-label text-xs text-[var(--text-muted)] max-w-xs text-right hidden md:block">
            {note}
          </p>
        )}
      </div>
      <div className="h-px w-full bg-gradient-to-r from-[var(--surface-border)] via-[var(--surface-border)] to-transparent mt-6" />
    </Reveal>
  );
}
