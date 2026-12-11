"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { nav, profile } from "@/data/profile";
import { Icon } from "./Icons";
import { Logo } from "./Logo";

export function Navbar() {
  const [active, setActive] = useState("");
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(e.target.id)),
      { rootMargin: "-45% 0px -50% 0px" },
    );
    nav.forEach(({ id }) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <header className="fixed inset-x-0 top-4 z-50 px-4">
      <nav className="mx-auto flex max-w-3xl items-center justify-between rounded-full border border-white/8 bg-bg/85 py-1.5 pr-1.5 pl-1.5 shadow-2xl shadow-black/40 backdrop-blur-xl">
        <a href="#top" className="flex items-center gap-2.5 rounded-full pr-2 text-sm font-medium">
          <Logo size={28} />
          {profile.displayName}
        </a>

        <ul className="hidden items-center md:flex">
          {nav.slice(0, -1).map((item) => (
            <li key={item.id}>
              <a
                href={`#${item.id}`}
                className={`relative block rounded-full px-3.5 py-1.5 text-sm transition-colors ${active === item.id ? "text-fg" : "text-muted hover:text-fg"}`}
              >
                {active === item.id && (
                  <motion.span layoutId="nav-pill" className="absolute inset-0 -z-10 rounded-full bg-white/8" transition={{ type: "spring", stiffness: 400, damping: 34 }} />
                )}
                {item.label}
              </a>
            </li>
          ))}
        </ul>

        <a href="#contact" className="hidden rounded-full bg-fg px-4 py-1.5 text-sm font-medium text-bg transition hover:bg-white md:block">
          Contact
        </a>

        <button
          type="button"
          className="grid size-9 place-items-center rounded-full text-lg text-muted hover:text-fg md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <Icon name={open ? "close" : "menu"} />
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.ul
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="mx-auto mt-2 max-w-3xl rounded-3xl border border-white/8 bg-bg/95 p-2 backdrop-blur-xl md:hidden"
          >
            {nav.map((item) => (
              <li key={item.id}>
                <a href={`#${item.id}`} onClick={() => setOpen(false)} className="block rounded-2xl px-4 py-3 text-muted hover:bg-white/5 hover:text-fg">
                  {item.label}
                </a>
              </li>
            ))}
          </motion.ul>
        )}
      </AnimatePresence>
    </header>
  );
}
