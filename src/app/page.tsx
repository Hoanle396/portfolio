import type { ReactNode } from "react";
import { experience, featuredProject, openSource, profile, projects, site, skills } from "@/data/profile";
import { Card } from "@/components/Card";
import { Build, Type } from "@/components/cursors/Build";
import { CREW } from "@/components/cursors/crew";
import { Icon } from "@/components/Icons";
import { LocalTime } from "@/components/LocalTime";
import { Logo } from "@/components/Logo";
import { Navbar } from "@/components/Navbar";
import { ProjectPreview } from "@/components/ProjectPreview";
import { ScrollProgress } from "@/components/ScrollProgress";
import { SectionHeading } from "@/components/ui";
import { YouCursor } from "@/components/YouCursor";

const serif = (text: string) => ({ text, className: "accent-serif" });

export default function Home() {
  return (
    <>
      <ScrollProgress />
      <YouCursor />
      <div aria-hidden className="grain" />
      <Navbar />
      <main id="top" className="relative overflow-x-clip">
        <div aria-hidden className="bg-aurora pointer-events-none absolute inset-x-0 top-0 h-[720px]" />
        <div aria-hidden className="bg-dots pointer-events-none absolute inset-x-0 top-0 h-[720px]" />
        <Hero />
        <About />
        <Work />
        <Stack />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

function Section({ id, children }: { id: string; children: ReactNode }) {
  return (
    <section id={id} className="mx-auto max-w-6xl scroll-mt-24 px-5 py-28 sm:px-8 sm:py-36">
      {children}
    </section>
  );
}

function Label({ text, c = 0, delay = 0 }: { text: string; c?: number; delay?: number }) {
  return <Type as="p" text={text} c={c} delay={delay} speed={0.025} className="font-mono text-[11px] tracking-widest text-subtle uppercase" />;
}

/** A row of pills, each dragged in by its own cursor. */
function Chips({ items, c = 0, delay = 0, className = "" }: { items: string[]; c?: number; delay?: number; className?: string }) {
  return (
    <ul className={`flex flex-wrap gap-2 ${className}`}>
      {items.map((t, i) => (
        <Build as="li" key={t} c={c + i} delay={delay + i * 0.07} duration={0.4}>
          <span className="block rounded-full border border-white/8 bg-white/3 px-3 py-1 text-xs text-muted">{t}</span>
        </Build>
      ))}
    </ul>
  );
}

function Hero() {
  return (
    <section className="relative mx-auto flex max-w-6xl flex-col items-center px-5 pt-40 pb-20 text-center sm:px-8 sm:pt-52 sm:pb-28">
      <Build c={4} tag className="mb-10 inline-block rounded-full">
        <a
          href="#about"
          className="inline-flex items-center gap-2.5 rounded-full border border-white/10 bg-white/3 py-1 pr-4 pl-1 text-sm text-muted backdrop-blur transition hover:border-white/20"
        >
          <Logo size={26} />
          <span className="text-fg">
            {profile.companyRole} at {profile.company}
          </span>
          <span className="h-3.5 w-px bg-white/15 max-sm:hidden" />
          <span className="flex items-center gap-1.5 max-sm:hidden">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-400" />
            </span>
            Open to work
          </span>
        </a>
      </Build>

      <Type
        as="h1"
        c={0}
        delay={0.5}
        speed={0.045}
        text={["Fullstack engineer crafting ", serif("delightful"), " web products."]}
        className="max-w-5xl text-[clamp(2.75rem,7.2vw,5.75rem)] leading-[0.98] font-semibold tracking-[-0.045em] text-balance"
      />

      <Type as="p" c={3} delay={1.6} speed={0.008} text={profile.intro} className="mt-8 max-w-2xl text-lg leading-relaxed text-muted text-pretty" />

      <div className="mt-11 flex flex-wrap items-center justify-center gap-3">
        <Build c={1} tag delay={1.2} className="rounded-full">
          <a href="#work" className="group inline-flex items-center gap-2 rounded-full bg-fg px-6 py-3 text-sm font-medium text-bg transition hover:bg-white">
            View my work
            <Icon name="arrow" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </a>
        </Build>
        <Build c={2} tag delay={1.45} className="rounded-full">
          <a
            href={`mailto:${profile.email}`}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/3 px-6 py-3 text-sm font-medium transition hover:border-white/20 hover:bg-white/6"
          >
            <Icon name="mail" className="text-muted" />
            {profile.email}
          </a>
        </Build>
      </div>

      <div className="mt-20 flex flex-col items-center gap-6 sm:flex-row sm:gap-8">
        <div className="flex items-center gap-3 text-sm text-subtle">
          <ul className="flex -space-x-1.5">
            {CREW.map((m, i) => (
              <Build as="li" key={m.name} c={i} delay={2 + i * 0.08} duration={0.35} className="rounded-full">
                <span title={m.name} className="grid size-6 place-items-center rounded-full text-[10px] font-semibold text-bg ring-2 ring-bg" style={{ background: m.color }}>
                  {m.name[0]}
                </span>
              </Build>
            ))}
          </ul>
          <Type text="8 cursors built this page live" c={5} delay={2.6} speed={0.02} />
        </div>
        <span className="hidden h-4 w-px bg-line-strong sm:block" />
        <ul className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3 text-sm text-muted">
          {profile.socials.map((s, i) => (
            <Build as="li" key={s.label} c={i + 3} delay={2.2 + i * 0.12} duration={0.4}>
              <a href={s.href} target="_blank" rel="noreferrer" aria-label={s.label} className="flex items-center gap-2 transition hover:text-fg">
                <Icon name={s.icon} className="text-base" />
                <span className="max-md:sr-only">{s.label}</span>
              </a>
            </Build>
          ))}
        </ul>
      </div>
    </section>
  );
}

function About() {
  return (
    <Section id="about">
      <SectionHeading index="01" label="About" title={["A little ", serif("about"), " me"]} c={0} />

      <div className="grid gap-4 md:grid-cols-6">
        <Build c={1} tag duration={0.8} className="md:col-span-4 md:row-span-2">
          <Card className="p-8 sm:p-10">
            <div className="flex h-full flex-col">
              <div className="flex items-center gap-4">
                <Build c={2} duration={0.4} className="rounded-2xl">
                  <Logo size={56} />
                </Build>
                <div>
                  <Type as="p" text={profile.name} c={3} delay={0.2} speed={0.04} className="text-lg font-medium" />
                  <Type as="p" text={`${profile.role} · from ${profile.hometown}`} c={4} delay={0.5} speed={0.015} className="text-sm text-muted" />
                </div>
              </div>
              <div className="mt-8 space-y-4 text-[17px] leading-relaxed text-muted text-pretty">
                {profile.about.map((p, i) => (
                  <Type key={p} as="p" text={p} c={i + 5} delay={0.7 + i * 0.6} speed={0.006} />
                ))}
              </div>
              <Build c={0} delay={1.8} className="mt-auto w-fit rounded-full max-md:mt-8 md:mt-10">
                <p className="inline-flex items-center gap-2 rounded-full border border-white/8 bg-white/3 px-3.5 py-1.5 text-sm text-muted">
                  <span className="font-mono text-accent">fun fact</span> {profile.funFact}
                </p>
              </Build>
            </div>
          </Card>
        </Build>

        <Build c={2} delay={0.2} duration={0.7} className="md:col-span-2">
          <Card className="p-7">
            <Label text="Based in" c={3} />
            <Type as="p" text={profile.location} c={4} delay={0.25} speed={0.03} className="mt-2 text-lg font-medium" />
            <Build c={5} delay={0.6} className="mt-6 w-fit">
              <p className="font-mono text-5xl font-medium tracking-tight tabular-nums">
                <LocalTime timeZone={profile.timeZone} />
              </p>
            </Build>
            <Type as="p" text="Local time · GMT+7" c={6} delay={0.9} speed={0.02} className="mt-1 text-sm text-subtle" />
            <Build c={7} delay={1.1} className="absolute -right-10 -bottom-10 size-40">
              <div aria-hidden className="relative size-full">
                {[0, 1, 2].map((i) => (
                  <span key={i} className="absolute rounded-full border border-white/7" style={{ inset: `${i * 18}%` }} />
                ))}
                <span className="absolute top-1/2 left-1/2 size-2 -translate-1/2 rounded-full bg-accent shadow-[0_0_16px_4px_rgb(155_140_255/0.6)]" />
              </div>
            </Build>
          </Card>
        </Build>

        <Build c={3} delay={0.4} duration={0.7} className="md:col-span-2">
          <Card className="p-7">
            <Label text="Currently" c={4} />
            <Type as="p" text={profile.companyRole} c={5} delay={0.25} speed={0.03} className="mt-2 text-lg font-medium" />
            <Type as="p" text={`at ${profile.company}`} c={6} delay={0.6} speed={0.03} className="text-muted" />
            <Type
              as="p"
              text="Shipping fullstack products with Next.js, NestJS, Go and Web3."
              c={7}
              delay={0.9}
              speed={0.01}
              className="mt-6 text-sm leading-relaxed text-subtle"
            />
          </Card>
        </Build>

        <Build c={4} delay={0.3} duration={0.7} className="md:col-span-3">
          <Card className="p-7">
            <dl className="grid grid-cols-2 gap-x-6 gap-y-7">
              {profile.stats.map((s, i) => (
                <Build key={s.label} c={i + 5} delay={i * 0.15} duration={0.45}>
                  <dt className="sr-only">{s.label}</dt>
                  <dd className="text-4xl font-semibold tracking-tight">{s.value}</dd>
                  <dd className="mt-1 text-sm text-muted">{s.label}</dd>
                </Build>
              ))}
            </dl>
          </Card>
        </Build>

        <Build c={5} delay={0.5} duration={0.7} className="md:col-span-3">
          <Card className="p-7">
            <Label text="Open source" c={6} />
            <ul className="mt-4 divide-y divide-line">
              {openSource.map((pkg, i) => (
                <Build as="li" key={pkg.name} c={i + 7} delay={0.3 + i * 0.18} duration={0.45}>
                  <a href={pkg.href} target="_blank" rel="noreferrer" className="group flex items-center justify-between gap-4 py-3">
                    <span>
                      <span className="block font-mono text-sm">{pkg.name}</span>
                      <span className="text-sm text-subtle">{pkg.note}</span>
                    </span>
                    <Icon name="arrow" className="shrink-0 text-subtle transition group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-fg" />
                  </a>
                </Build>
              ))}
            </ul>
          </Card>
        </Build>
      </div>
    </Section>
  );
}

function Work() {
  const p = featuredProject;
  return (
    <Section id="work">
      <SectionHeading
        index="02"
        label="Selected work"
        title={["Things I've ", serif("built")]}
        intro="Products and open-source libraries I've designed, built and shipped."
        c={2}
      />

      <Build c={0} tag duration={0.8} className="mb-4">
        <Card>
          <div className="grid lg:grid-cols-[1fr_1.1fr]">
            <div className="flex flex-col p-8 sm:p-10">
              <Label text="Featured · SaaS" c={1} />
              <Type as="h3" text={p.name} c={2} delay={0.2} speed={0.05} className="mt-3 text-3xl font-semibold tracking-tight" />
              <Type as="p" text={p.description} c={3} delay={0.6} speed={0.006} className="mt-4 text-[17px] leading-relaxed text-muted text-pretty" />
              <Chips items={p.tags} c={4} delay={1.1} className="mt-6" />
              <div className="mt-auto flex flex-wrap gap-3 pt-10">
                {p.live && (
                  <Build c={5} tag delay={1.5} className="rounded-full">
                    <a href={p.live} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full bg-fg px-5 py-2.5 text-sm font-medium text-bg transition hover:bg-white">
                      Visit site <Icon name="arrow" />
                    </a>
                  </Build>
                )}
                {p.repo && (
                  <Build c={6} delay={1.7} className="rounded-full">
                    <a href={p.repo} target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-full border border-white/10 px-5 py-2.5 text-sm font-medium transition hover:bg-white/5">
                      <Icon name="github" /> Source
                    </a>
                  </Build>
                )}
              </div>
            </div>
            <ReviewMock />
          </div>
        </Card>
      </Build>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {projects.map((proj, i) => (
          <Build key={proj.name} c={i + 1} delay={(i % 3) * 0.15} duration={0.65}>
            <Card>
              {proj.preview && <ProjectPreview kind={proj.preview} c={i + 2} />}
              <div className="flex flex-col p-7">
                <a href={proj.repo} target="_blank" rel="noreferrer" aria-label={`${proj.name} on GitHub`} className="absolute inset-0 rounded-3xl" />
                <div className="flex items-center justify-between">
                  <Type text={String(i + 2).padStart(2, "0")} c={i + 3} delay={0.3} speed={0.05} className="font-mono text-xs text-subtle" />
                  <Build c={i + 4} delay={0.4} duration={0.3}>
                    <Icon name="arrow" className="text-subtle transition group-hover/card:translate-x-0.5 group-hover/card:-translate-y-0.5 group-hover/card:text-fg" />
                  </Build>
                </div>
                <Type as="h3" text={proj.name} c={i + 5} delay={0.5} speed={0.04} className="mt-4 text-lg font-medium" />
                <Type as="p" text={proj.description} c={i + 6} delay={0.8} speed={0.006} className="mt-2 flex-1 text-sm leading-relaxed text-muted text-pretty" />
                <div className="mt-6 flex items-center justify-between gap-3">
                  <Type as="p" text={proj.tags.join(" · ")} c={i + 7} delay={1.2} speed={0.012} className="font-mono text-xs text-subtle" />
                  {proj.live && (
                    <Build c={i} delay={1.3} duration={0.35} className="shrink-0 rounded-full">
                      <a href={proj.live} target="_blank" rel="noreferrer" className="relative block rounded-full border border-white/10 px-2.5 py-0.5 text-xs whitespace-nowrap text-muted transition hover:text-fg">
                        npm ↗
                      </a>
                    </Build>
                  )}
                </div>
              </div>
            </Card>
          </Build>
        ))}
      </div>
    </Section>
  );
}

/** A small fake pull-request view illustrating Nexus Code's AI review. */
function ReviewMock() {
  const lines: [string, string][] = [
    [" ", "export function useCart(items) {"],
    ["-", "  const total = items.reduce(sum, 0);"],
    ["+", "  const total = useMemo("],
    ["+", "    () => items.reduce(sum, 0), [items]);"],
    [" ", "  return { items, total };"],
    [" ", "}"],
  ];
  return (
    <div aria-hidden className="relative overflow-hidden border-t border-line p-6 sm:p-8 lg:border-t-0 lg:border-l">
      <div className="absolute inset-0 bg-[radial-gradient(60%_60%_at_70%_30%,rgb(155_140_255/0.16),transparent_70%)]" />
      <Build c={7} tag delay={0.4} duration={0.6} className="rounded-2xl">
        <div className="relative rounded-2xl border border-white/10 bg-bg/80 shadow-2xl shadow-black/60 backdrop-blur">
          <div className="flex items-center gap-2 border-b border-white/8 px-4 py-3">
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="size-2.5 rounded-full bg-white/15" />
            <span className="ml-2 font-mono text-xs text-subtle">src/hooks/useCart.ts · PR #128</span>
          </div>
          <div className="py-3 font-mono text-[12.5px] leading-6">
            {lines.map(([sign, code], i) => (
              <Build key={i} c={i + 1} delay={0.1 + i * 0.12} duration={0.4}>
                <div
                  className={`flex gap-3 px-4 whitespace-pre ${sign === "+" ? "bg-emerald-400/10 text-emerald-200" : sign === "-" ? "bg-rose-400/10 text-rose-200/80" : "text-muted"}`}
                >
                  <span className="w-3 text-subtle select-none">{sign}</span>
                  {code}
                </div>
              </Build>
            ))}
          </div>
          <Build c={3} tag delay={1} duration={0.5} className="m-3 mt-0 rounded-xl">
            <div className="flex gap-3 rounded-xl border border-accent/25 bg-accent/7 p-3.5">
              <span className="grid size-7 shrink-0 place-items-center rounded-lg bg-accent text-xs font-bold text-bg">N</span>
              <div className="text-[13px] leading-relaxed">
                <p className="font-medium">
                  Nexus AI <span className="font-normal text-subtle">· reviewer</span>
                </p>
                <Type
                  as="p"
                  text="Memoizing the total avoids recalculating on every render. Matches the team's perf guidelines — approved ✓"
                  c={4}
                  delay={0.2}
                  speed={0.01}
                  className="mt-0.5 text-muted"
                />
              </div>
            </div>
          </Build>
        </div>
      </Build>
    </div>
  );
}

function Stack() {
  return (
    <Section id="stack">
      <SectionHeading
        index="03"
        label="Stack"
        title={["My everyday ", serif("toolbox")]}
        intro="The languages, frameworks and tools I reach for to take products from idea to production."
        c={4}
      />
      <ul className="border-b border-line">
        {skills.map((group, g) => (
          <li key={group.name} className="grid gap-4 border-t border-line py-7 md:grid-cols-[180px_1fr] md:gap-10">
            <Type as="p" text={group.name} c={g + 2} speed={0.04} className="pt-1.5 font-mono text-sm text-subtle" />
            <ul className="flex flex-wrap gap-2">
              {group.items.map((item, i) => (
                <Build as="li" key={item} c={g + i} delay={0.15 + i * 0.06} duration={0.4} tag={i === 0}>
                  <span className="block rounded-full border border-white/8 bg-white/3 px-3.5 py-1.5 text-sm text-muted transition-colors hover:border-white/20 hover:text-fg">
                    {item}
                  </span>
                </Build>
              ))}
            </ul>
          </li>
        ))}
      </ul>
    </Section>
  );
}

function Experience() {
  return (
    <Section id="experience">
      <SectionHeading index="04" label="Experience" title={["The ", serif("journey"), " so far"]} c={6} />
      <ol className="border-b border-line">
        {experience.map((item, i) => (
          <li key={item.title} className="grid gap-3 border-t border-line py-9 md:grid-cols-[180px_1fr] md:gap-10">
            <Type as="p" text={item.period} c={i + 1} speed={0.05} className="font-mono text-sm text-subtle" />
            <div>
              <Type as="h3" text={item.title} c={i + 2} delay={0.2} speed={0.035} className="text-xl font-medium tracking-tight" />
              <Type as="p" text={item.place} c={i + 3} delay={0.5} speed={0.025} className="mt-1 text-muted" />
              <Type as="p" text={item.description} c={i + 4} delay={0.8} speed={0.006} className="mt-4 max-w-2xl leading-relaxed text-muted text-pretty" />
              <Chips items={item.tags} c={i + 5} delay={1.2} className="mt-5" />
            </div>
          </li>
        ))}
      </ol>
    </Section>
  );
}

function Contact() {
  return (
    <Section id="contact">
      <Build c={3} tag duration={0.9}>
        <Card>
          <div className="relative overflow-hidden px-6 py-20 text-center sm:px-12 sm:py-28">
            <div aria-hidden className="bg-aurora absolute inset-0 opacity-80" />
            <div aria-hidden className="bg-dots absolute inset-0" />
            <div className="relative flex flex-col items-center">
              <Label text="05 — Contact" c={4} />
              <Type
                as="h2"
                c={0}
                delay={0.3}
                speed={0.04}
                text={["Let's build something ", serif("great"), " together."]}
                className="mx-auto mt-5 max-w-3xl text-4xl font-semibold tracking-[-0.04em] text-balance sm:text-6xl"
              />
              <Type
                as="p"
                text="Have a project, a role, or just want to talk code? My inbox is always open."
                c={5}
                delay={1.6}
                speed={0.012}
                className="mx-auto mt-6 max-w-lg text-lg text-muted text-pretty"
              />
              <Build c={1} tag delay={2.2} className="mt-10 rounded-full">
                <a
                  href={`mailto:${profile.email}`}
                  className="group inline-flex items-center gap-2.5 rounded-full bg-fg px-7 py-3.5 font-medium text-bg transition hover:bg-white"
                >
                  <Icon name="mail" /> {profile.email}
                  <Icon name="arrow" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </a>
              </Build>
              <ul className="mt-10 flex flex-wrap justify-center gap-x-7 gap-y-3 text-sm text-muted">
                {profile.socials.map((s, i) => (
                  <Build as="li" key={s.label} c={i + 2} delay={2.5 + i * 0.12} duration={0.4}>
                    <a href={s.href} target="_blank" rel="noreferrer" className="flex items-center gap-2 transition hover:text-fg">
                      <Icon name={s.icon} /> {s.label}
                    </a>
                  </Build>
                ))}
              </ul>
            </div>
          </div>
        </Card>
      </Build>
    </Section>
  );
}

function Footer() {
  return (
    <footer className="mx-auto flex max-w-6xl flex-col items-center justify-between gap-3 border-t border-line px-5 py-10 text-sm text-subtle sm:flex-row sm:px-8">
      <p>
        © {profile.displayName} · {new URL(site.url).host}
      </p>
      <p className="font-mono text-xs">Built live by a crew of 8 cursors ↖</p>
      <a href="#top" className="transition hover:text-fg">
        Back to top ↑
      </a>
    </footer>
  );
}
