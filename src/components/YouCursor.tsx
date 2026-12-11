"use client";

import { motion, useMotionValue, useSpring } from "motion/react";
import { useEffect, useState, useSyncExternalStore } from "react";

const FINE_POINTER = "(pointer: fine)";
const subscribe = (cb: () => void) => {
  const mq = window.matchMedia(FINE_POINTER);
  mq.addEventListener("change", cb);
  return () => mq.removeEventListener("change", cb);
};

/** A "You" name tag that trails the visitor's pointer, so they feel part of the crew. */
export function YouCursor() {
  const enabled = useSyncExternalStore(subscribe, () => window.matchMedia(FINE_POINTER).matches, () => false);
  const [visible, setVisible] = useState(false);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const sx = useSpring(x, { stiffness: 900, damping: 50 });
  const sy = useSpring(y, { stiffness: 900, damping: 50 });

  useEffect(() => {
    if (!enabled) return;
    const move = (e: PointerEvent) => {
      x.set(e.clientX + 14);
      y.set(e.clientY + 18);
      setVisible(true);
    };
    const leave = () => setVisible(false);
    window.addEventListener("pointermove", move);
    document.documentElement.addEventListener("pointerleave", leave);
    return () => {
      window.removeEventListener("pointermove", move);
      document.documentElement.removeEventListener("pointerleave", leave);
    };
  }, [enabled, x, y]);

  if (!enabled) return null;

  return (
    <motion.div
      aria-hidden
      className="pointer-events-none fixed top-0 left-0 z-80 rounded-md bg-fg px-1.5 py-px text-[10px] leading-4 font-semibold text-bg shadow-lg transition-opacity duration-200"
      style={{ x: sx, y: sy, opacity: visible ? 1 : 0 }}
    >
      You
    </motion.div>
  );
}
