"use client";

import { useAnimate, useInView, useReducedMotion } from "motion/react";
import { createContext, useContext, useEffect, useRef, useState, type ElementType, type ReactNode } from "react";
import { Cursor, Handles, IBeam } from "./Cursor";
import { CREW } from "./crew";

const VIEW_MARGIN = "0px 0px -8% 0px";
const DRAG_EASE = [0.22, 1, 0.36, 1] as const; // fast start, gentle settle — like a hand-dragged box
const member = (c: number) => CREW[c % CREW.length];

/** Where each crew member flies in from, relative to the element's top-left corner. */
const APPROACH: [number, number][] = [
  [-90, -70],
  [110, -60],
  [-80, 80],
  [120, 90],
  [-120, 20],
  [70, -100],
  [40, 110],
  [-60, -110],
];

const HIDDEN_CLIP = "inset(0% 100% 100% 0% round 12px)";
const SHOWN_CLIP = "inset(0% 0% 0% 0% round 0px)";

/**
 * Whether the enclosing Build has finished dragging out its frame. Nested Builds and Types wait
 * for it, so a card appears first as an empty frame and its details are then built one by one.
 */
const Gate = createContext(true);

type BuildProps = {
  children: ReactNode;
  as?: ElementType;
  /** Crew member index. */
  c?: number;
  /** Seconds to wait after the element is visible and its parent frame is built. */
  delay?: number;
  duration?: number;
  /** Show the cursor's name tag. */
  tag?: boolean;
  className?: string;
};

/**
 * A crew cursor glides in, presses, and drags a selection box from the top-left to the
 * bottom-right corner; the wrapped element materialises inside the box as it grows.
 */
export function Build({ children, as: Tag = "div", c = 0, delay = 0, duration = 0.55, tag = false, className = "" }: BuildProps) {
  const reduce = useReducedMotion();
  const parentReady = useContext(Gate);
  const [scope, animate] = useAnimate<HTMLElement>();
  const inView = useInView(scope, { once: true, margin: VIEW_MARGIN });
  const [built, setBuilt] = useState(false);
  const badge = useRef<HTMLSpanElement>(null);
  const { name, color } = member(c);
  const [dx, dy] = APPROACH[c % APPROACH.length];

  useEffect(() => {
    const root = scope.current;
    const content = root.querySelector<HTMLElement>(":scope > [data-content]")!;
    const box = root.querySelector<HTMLElement>(":scope > [data-box]")!;
    const part = (selector: string) => box.querySelector<HTMLElement>(selector)!;
    const finish = () => {
      // Drop the clip and filter so hover lifts and shadows aren't cut off.
      content.style.clipPath = "none";
      content.style.filter = "none";
      content.style.opacity = "1";
    };
    if (reduce) return finish();
    if (!inView || !parentReady) return;

    const cursor = part("[data-cursor]");
    const arrow = part("[data-arrow]");
    const ripple = part("[data-ripple]");
    const frame = part("[data-frame]");
    const showBadge = root.offsetWidth >= 90 && root.offsetHeight >= 28;
    let cancelled = false;
    let raf = 0;
    const measure = () => {
      if (badge.current) badge.current.textContent = `${box.offsetWidth} × ${box.offsetHeight}`;
      raf = requestAnimationFrame(measure);
    };

    (async () => {
      // 1. glide in
      animate(cursor, { opacity: 1 }, { duration: 0.2, delay });
      await animate(cursor, { x: 0, y: 0 }, { type: "spring", duration: 0.6, bounce: 0.1, delay });
      if (cancelled) return;

      // 2. press
      animate(arrow, { scale: 0.8 }, { duration: 0.1 });
      animate(ripple, { scale: [0.2, 1.6], opacity: [0.7, 0] }, { duration: 0.5, ease: "easeOut" });
      if (badge.current) badge.current.style.display = showBadge ? "" : "none";
      await animate(frame, { opacity: 1 }, { duration: 0.08 });
      if (cancelled) return;

      // 3. drag out the box while the element materialises
      measure();
      await Promise.all([
        animate(box, { width: "100%", height: "100%" }, { duration, ease: DRAG_EASE }),
        animate(content, { clipPath: SHOWN_CLIP, opacity: [0.4, 1], filter: ["blur(4px)", "blur(0px)"] }, { duration, ease: DRAG_EASE }),
      ]);
      cancelAnimationFrame(raf);
      if (cancelled) return;
      finish();
      setBuilt(true);

      // 4. release, deselect, drift away
      animate(arrow, { scale: 1 }, { duration: 0.12 });
      animate(frame, { opacity: 0 }, { duration: 0.35, delay: 0.25 });
      animate(cursor, { x: 18, y: 14, opacity: 0 }, { duration: 0.6, delay: 0.35, ease: "easeInOut" });
    })();

    return () => {
      cancelled = true;
      cancelAnimationFrame(raf);
    };
  }, [inView, parentReady, reduce, animate, scope, delay, duration]);

  // The wrapper must be a positioned box for the selection overlay; keep a caller's own positioning.
  const position = /\b(absolute|fixed|sticky)\b/.test(className) ? "" : "relative";

  return (
    <Tag ref={scope} className={`${position} ${className}`}>
      <div data-content className="h-full" style={{ clipPath: HIDDEN_CLIP, opacity: 0.4 }}>
        <Gate.Provider value={Boolean(reduce) || built}>{children}</Gate.Provider>
      </div>
      <div data-box aria-hidden className="pointer-events-none absolute top-0 left-0 z-40 h-0 w-0">
        <span data-ripple className="absolute top-0 left-0 size-6 -translate-1/2 rounded-full border-2 opacity-0" style={{ borderColor: color }} />
        <div
          data-frame
          className="absolute inset-0 rounded-[3px] border"
          style={{ borderColor: color, background: `color-mix(in oklab, ${color} 7%, transparent)`, opacity: 0 }}
        >
          <Handles color={color} />
          <span
            ref={badge}
            className="absolute top-full left-1/2 mt-1.5 -translate-x-1/2 rounded-md px-1.5 py-px font-mono text-[10px] leading-4 font-medium whitespace-nowrap text-bg tabular-nums"
            style={{ background: color }}
          />
        </div>
        <div data-cursor className="absolute top-full left-full" style={{ opacity: 0, transform: `translate(${dx}px, ${dy}px)` }}>
          <Cursor color={color} name={tag ? name : undefined} />
        </div>
      </div>
    </Tag>
  );
}

export type Segment = string | { text: string; className?: string };

type TypeProps = {
  text: Segment | Segment[];
  as?: ElementType;
  c?: number;
  delay?: number;
  /** Average seconds per character. */
  speed?: number;
  className?: string;
};

/** Human-ish rhythm: uneven keystrokes, short pauses after spaces and longer ones after punctuation. */
function keystroke(char: string, i: number, speed: number) {
  const jitter = 0.55 + ((i * 37) % 11) / 11; // deterministic 0.55–1.5×
  const pause = /[.,!?;:—]/.test(char) ? 5 : char === " " ? 1.5 : 1;
  return speed * 1000 * jitter * pause;
}

/** Text typed out by a slim I-beam cursor. The full text keeps its space from the start, so nothing reflows. */
export function Type({ text, as: Tag = "span", c = 0, delay = 0, speed = 0.03, className }: TypeProps) {
  const reduce = useReducedMotion();
  const parentReady = useContext(Gate);
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: VIEW_MARGIN });
  const [typed, setTyped] = useState(0);
  const [caret, setCaret] = useState<"off" | "on" | "fading">("off");
  const segments = (Array.isArray(text) ? text : [text]).map((s) => (typeof s === "string" ? { text: s } : s));
  const full = segments.map((s) => s.text).join("");
  const starts = segments.map((_, i) => segments.slice(0, i).reduce((n, s) => n + s.text.length, 0));
  const total = full.length;

  useEffect(() => {
    if (!inView || !parentReady || reduce) return;
    let timer: ReturnType<typeof setTimeout>;
    let n = 0;
    const step = () => {
      n += 1;
      setTyped(n);
      if (n < total) timer = setTimeout(step, keystroke(full[n - 1], n, speed));
      else timer = setTimeout(() => setCaret("fading"), 600);
    };
    timer = setTimeout(() => {
      setCaret("on");
      step();
    }, delay * 1000);
    return () => clearTimeout(timer);
  }, [inView, parentReady, reduce, total, full, speed, delay]);

  const shown = reduce ? total : typed;
  const { color } = member(c);

  return (
    <Tag ref={ref} className={className}>
      {segments.map((s, i) => {
        const start = starts[i];
        const end = start + s.text.length;
        const k = Math.min(Math.max(shown - start, 0), s.text.length);
        const caretHere = caret !== "off" && shown >= start && (shown < end || i === segments.length - 1);
        return (
          <span key={i}>
            <span className={s.className}>{s.text.slice(0, k)}</span>
            {caretHere && (
              // Inline (not inline-block) with a word joiner, so the caret never creates a line-break opportunity.
              <span aria-hidden className="relative">
                {"\u2060"}
                <span
                  className={`absolute top-1/2 left-0 block h-[min(1.15em,30px)] -translate-1/2 transition-opacity duration-500 ${caret === "fading" ? "opacity-0" : "opacity-100"}`}
                >
                  <IBeam color={color} />
                </span>
              </span>
            )}
            <span className={`${s.className ?? ""} opacity-0`}>{s.text.slice(k)}</span>
          </span>
        );
      })}
    </Tag>
  );
}
