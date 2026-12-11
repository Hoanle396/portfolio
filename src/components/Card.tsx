"use client";

import type { PointerEvent, ReactNode } from "react";

/** Surface card with a soft spotlight that follows the pointer. */
export function Card({ children, className = "" }: { children: ReactNode; className?: string }) {
  const track = (e: PointerEvent<HTMLDivElement>) => {
    const r = e.currentTarget.getBoundingClientRect();
    e.currentTarget.style.setProperty("--x", `${e.clientX - r.left}px`);
    e.currentTarget.style.setProperty("--y", `${e.clientY - r.top}px`);
  };

  return (
    <div
      onPointerMove={track}
      className={`group/card relative h-full overflow-hidden rounded-3xl border border-line bg-surface shadow-[inset_0_1px_0_rgb(255_255_255/0.05)] transition-colors duration-300 hover:border-line-strong ${className}`}
    >
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-300 group-hover/card:opacity-100"
        style={{ background: "radial-gradient(420px circle at var(--x) var(--y), rgb(255 255 255 / 0.055), transparent 45%)" }}
      />
      <div className="relative h-full">{children}</div>
    </div>
  );
}
