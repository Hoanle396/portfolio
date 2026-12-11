import type { ReactNode } from "react";
import type { Preview } from "@/data/profile";
import { Build } from "./cursors/Build";

/** Small illustrated header for a project card, drawn entirely with markup. */
export function ProjectPreview({ kind, c = 0 }: { kind: Preview; c?: number }) {
  return (
    <div aria-hidden className="relative h-44 overflow-hidden border-b border-line bg-[radial-gradient(80%_100%_at_50%_0%,rgb(255_255_255/0.045),transparent_70%)]">
      <div className="bg-dots absolute inset-0 opacity-60" />
      <div className="relative grid h-full place-items-center px-6 transition-transform duration-500 group-hover/card:scale-[1.03]">
        <Build c={c} delay={0.15} duration={0.5}>
          {PREVIEWS[kind]()}
        </Build>
      </div>
    </div>
  );
}

const PREVIEWS: Record<Preview, () => ReactNode> = {
  ui: () => (
    <div className="grid w-full max-w-60 gap-2.5 rounded-xl border border-white/10 bg-bg/80 p-3.5 shadow-xl">
      <div className="flex items-center gap-2 rounded-lg border border-white/10 px-2.5 py-1.5 text-[11px] text-subtle">
        <span className="size-2.5 rounded-full border border-subtle" /> Search components…
      </div>
      <div className="flex items-center justify-between">
        <span className="rounded-md bg-fg px-3 py-1 text-[11px] font-medium text-bg">Button</span>
        <span className="rounded-full bg-accent/15 px-2 py-0.5 text-[10px] text-accent">New</span>
        <span className="flex h-4 w-7 items-center rounded-full bg-accent p-0.5">
          <span className="ml-auto size-3 rounded-full bg-white" />
        </span>
      </div>
      <div className="flex gap-1.5">
        {["#9b8cff", "#38bdf8", "#34d399", "#f472b6", "#fbbf24"].map((c) => (
          <span key={c} className="h-1.5 flex-1 rounded-full" style={{ background: c }} />
        ))}
      </div>
    </div>
  ),

  qr: () => (
    <div className="flex items-center gap-4 rounded-xl border border-white/10 bg-bg/80 p-3 shadow-xl">
      <QrCode />
      <div className="text-[11px] leading-5">
        <p className="font-mono text-subtle">VietQR · NAPAS</p>
        <p className="text-base font-semibold tracking-tight">150,000₫</p>
        <p className="text-subtle">Order #A1024</p>
      </div>
    </div>
  ),

  framework: () => (
    <pre className="w-full max-w-64 rounded-xl border border-white/10 bg-bg/80 p-3.5 font-mono text-[11px] leading-5 shadow-xl">
      <span className="text-amber-300">@Controller</span>
      <span className="text-muted">(</span>
      <span className="text-emerald-300">&quot;/users&quot;</span>
      <span className="text-muted">)</span>
      {"\n"}
      <span className="text-accent">export class</span> <span className="text-sky-300">Users</span> {"{"}
      {"\n  "}
      <span className="text-amber-300">@Get</span>
      <span className="text-muted">(</span>
      <span className="text-emerald-300">&quot;:id&quot;</span>
      <span className="text-muted">)</span>
      {"\n  "}
      <span className="text-sky-300">find</span>(<span className="text-amber-300">@Param</span>() id) {"{…}"}
      {"\n}"}
    </pre>
  ),

  logger: () => (
    <div className="w-full max-w-68 rounded-xl border border-white/10 bg-bg/80 p-3 font-mono text-[10.5px] leading-5 shadow-xl">
      {[
        ["INFO", "text-sky-300", "server listening :8080"],
        ["DEBUG", "text-subtle", "pool ready (8 conns)"],
        ["WARN", "text-amber-300", "token expires in 5m"],
        ["ERROR", "text-rose-300", "upstream timeout"],
      ].map(([level, color, msg]) => (
        <p key={level} className="truncate">
          <span className="text-subtle">10:42 </span>
          <span className={`inline-block w-11 ${color}`}>{level}</span>
          <span className="text-muted">{msg}</span>
        </p>
      ))}
    </div>
  ),

  pdf: () => (
    <div className="flex items-center gap-4">
      <div className="grid grid-cols-2 gap-1.5">
        {["from-sky-400/60 to-indigo-500/60", "from-amber-300/60 to-rose-400/60", "from-emerald-300/60 to-teal-500/60", "from-fuchsia-400/60 to-violet-500/60"].map((g) => (
          <span key={g} className={`size-9 rounded-md bg-linear-to-br ${g} ring-1 ring-white/10`} />
        ))}
      </div>
      <span className="text-subtle">→</span>
      <div className="relative h-24 w-19 rounded-lg border border-white/10 bg-bg/80 p-2 shadow-xl">
        <span className="block h-1 w-9 rounded bg-white/15" />
        <span className="mt-1.5 block h-1 w-12 rounded bg-white/10" />
        <span className="mt-1.5 block h-7 rounded bg-white/5" />
        <span className="absolute right-2 bottom-2 rounded bg-rose-500 px-1.5 text-[9px] font-bold text-white">PDF</span>
      </div>
    </div>
  ),

  plate: () => (
    <div className="relative">
      <div className="rounded-lg border-2 border-neutral-300 bg-neutral-100 px-4 py-2 font-mono text-xl font-bold tracking-wider text-neutral-900 shadow-xl">51F-123.45</div>
      <span className="absolute -inset-2.5 rounded-md border-2 border-emerald-400" />
      <span className="absolute -top-8 -left-2.5 rounded bg-emerald-400 px-1.5 py-0.5 font-mono text-[10px] font-semibold text-bg">plate · 0.98</span>
    </div>
  ),
};

/** Deterministic QR-looking grid with the three finder squares. */
function QrCode() {
  const n = 21;
  const finder = (x: number, y: number) =>
    [
      [0, 0],
      [n - 7, 0],
      [0, n - 7],
    ].some(([fx, fy]) => x >= fx && x < fx + 7 && y >= fy && y < fy + 7);
  const cells: [number, number][] = [];
  for (let y = 0; y < n; y++)
    for (let x = 0; x < n; x++) if (!finder(x, y) && (x * 7 + y * 13 + ((x * y) % 7)) % 3 === 0) cells.push([x, y]);

  return (
    <svg viewBox={`-1 -1 ${n + 2} ${n + 2}`} className="size-24 rounded-md bg-white">
      {cells.map(([x, y]) => (
        <rect key={`${x}-${y}`} x={x} y={y} width="1" height="1" fill="#0b0b0f" />
      ))}
      {[
        [0, 0],
        [n - 7, 0],
        [0, n - 7],
      ].map(([x, y]) => (
        <g key={`${x}-${y}`}>
          <rect x={x + 0.5} y={y + 0.5} width="6" height="6" rx="1.2" fill="none" stroke="#0b0b0f" />
          <rect x={x + 2} y={y + 2} width="3" height="3" rx="0.6" fill="#0b0b0f" />
        </g>
      ))}
    </svg>
  );
}
