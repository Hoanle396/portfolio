import { Type, type Segment } from "./cursors/Build";

/** Section label, title and intro, each typed out by a different crew member. */
export function SectionHeading({
  index,
  label,
  title,
  intro,
  c = 0,
}: {
  index: string;
  label: string;
  title: Segment[];
  intro?: string;
  c?: number;
}) {
  return (
    <div className="mb-14 max-w-2xl">
      <p className="mb-5 flex items-center gap-3 font-mono text-xs tracking-widest text-subtle uppercase">
        <span className="text-muted">{index}</span>
        <span className="h-px w-8 bg-line-strong" />
        <Type text={label} c={c} speed={0.04} />
      </p>
      <Type as="h2" text={title} c={c + 1} delay={0.3} speed={0.035} className="text-4xl font-semibold tracking-[-0.035em] text-balance sm:text-5xl" />
      {intro && <Type as="p" text={intro} c={c + 2} delay={0.8} speed={0.01} className="mt-5 text-lg text-muted text-pretty" />}
    </div>
  );
}
