import { DinoRunner } from "./DinoRunner";
import Link from "./routing";
import data from "./portfolio.json";
import { Extra, ContactForm } from "./sections";
import { ArrowUpRight, ArrowDown, CheckCircle2, Download } from "lucide-react";
import { siteConfig } from "@/data/site";
import { FadeUp } from "@/components/ui/fade-up";
import { Stagger, StaggerItem } from "@/components/ui/reveal";

import { ProjectsGrid } from "@/components/ui/work-stack-link";
const sectionHeading =
  "font-display text-3xl font-semibold tracking-tight text-foreground md:text-4xl lg:text-5xl";
const sectionIntro =
  "max-w-xl text-base leading-relaxed text-muted-foreground md:text-lg";

function SectionEyebrow({ index, label }: { index: string; label: string }) {
  return (
    <div className="flex items-center gap-3">
      <span className="eyebrow text-accent">{index}</span>
      <span className="h-px w-8 bg-border" aria-hidden="true" />
      <span className="eyebrow text-muted-foreground">{label}</span>
    </div>
  );
}

export default function Page() {
  const featuredExperience = siteConfig.experience[0];

  return (
    <main id="main" tabIndex={-1} className="relative outline-none">
      {/* ── HERO ──────────────────────────────────────────── */}
      <section
        id="home"
        className="relative mx-auto flex min-h-svh max-w-6xl flex-col justify-center gap-6 px-6 pt-24 pb-20 lg:flex-row lg:items-center"
      >
        {/* Left column — typography */}
        <Stagger className="relative z-10 space-y-8 lg:flex-1 lg:pr-4">
          {/* Availability badge */}
          <StaggerItem>
            <span className="inline-flex items-center gap-2 border border-border/60 px-3 py-1 font-mono text-[10px] sm:text-[11px] uppercase tracking-widest sm:tracking-[0.14em] text-muted-foreground max-w-full">
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="absolute inset-0 rounded-full bg-positive/70 motion-safe:animate-ping" />
                <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-positive" />
              </span>
              <span className="truncate sm:overflow-visible">
                Open to full-stack roles
              </span>
            </span>
          </StaggerItem>

          {/* Big display heading */}
          <StaggerItem>
            <h1 className="hero-display">
              <span className="block">RASADHI</span>
              <span className="block">SANCHALA</span>
            </h1>
          </StaggerItem>

          {/* Tagline */}
          <StaggerItem className="max-w-sm">
            <p className="text-base leading-relaxed text-muted-foreground">
              {data.profile.summary}
            </p>
          </StaggerItem>

          {/* CTAs */}
          <StaggerItem className="flex flex-wrap items-center gap-4">
            <Link
              href="/projects"
              className="inline-flex items-center gap-2 border border-foreground bg-foreground px-6 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-background transition-colors duration-200 hover:bg-foreground/90"
            >
              View Work
            </Link>
            <a
              href={siteConfig.resumeUrl}
              download
              className="inline-flex items-center gap-2 border border-border bg-elevated/70 px-5 py-3 font-mono text-sm font-semibold uppercase tracking-wider text-foreground transition-colors hover:border-foreground hover:bg-muted"
            >
              <Download className="h-4 w-4" aria-hidden="true" />
              Resume
            </a>
            <a
              href="#contact"
              className="group inline-flex items-center gap-1 py-3 px-1 font-mono text-sm uppercase tracking-wider text-muted-foreground transition-colors hover:text-foreground"
            >
              Say Hi{" "}
              <span className="ml-1 transition-transform group-hover:translate-x-1">
                ›
              </span>
            </a>
          </StaggerItem>

          {/* Social links */}
          <StaggerItem>
            <span className="flex items-center gap-5 pt-1">
              {siteConfig.socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="text-muted-foreground transition-colors hover:text-foreground"
                >
                  <Icon className="h-4.25 w-4.25" />
                </a>
              ))}
            </span>
          </StaggerItem>
        </Stagger>

        <DinoRunner />

        {/* Scroll cue */}
        <a
          href="#work"
          aria-label="Scroll to work"
          className="eyebrow absolute inset-x-6 bottom-7 mx-auto flex w-fit items-center gap-2 text-subtle-foreground transition-colors hover:text-foreground"
        >
          Scroll
          <ArrowDown className="h-3.5 w-3.5 animate-float" />
        </a>
      </section>

      {/* WORK */}
      <section id="work" className="mx-auto max-w-5xl scroll-mt-24 px-6 py-28">
        <div className="space-y-12">
          <FadeUp>
            <header className="space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                <div className="space-y-2">
                  <SectionEyebrow index="01" label="Projects" />
                  <h2 className={sectionHeading}>Things I&apos;ve built.</h2>
                </div>
                <div className="font-mono text-xs uppercase tracking-widest text-muted-foreground pb-2">
                  {siteConfig.projects.length} projects
                </div>
              </div>
              <p className={sectionIntro}>
                My main project is Forever Hotel. Explore all six subsystems and
                the two I worked on.
              </p>
            </header>
          </FadeUp>

          <FadeUp delay={0.05}>
            <ProjectsGrid projects={siteConfig.projects.slice(0, 3)} />
          </FadeUp>

          <FadeUp delay={0.1}>
            <div className="flex justify-center pt-4">
              <Link
                href="/projects"
                className="group inline-flex items-center gap-2 rounded-full border border-border/80 bg-elevated/85 px-6 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-foreground transition-colors duration-200 hover:border-accent hover:bg-elevated hover:text-accent shadow-sm"
              >
                All Projects
                <ArrowUpRight className="h-4 w-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
              </Link>
            </div>
          </FadeUp>
        </div>
      </section>

      {/* EXPERIENCE */}
      <section
        id="experience"
        className="mx-auto max-w-5xl scroll-mt-24 px-6 py-28"
      >
        <FadeUp>
          <div className="space-y-12">
            <header className="space-y-3">
              <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between sm:gap-4">
                <div className="space-y-2">
                  <SectionEyebrow index="02" label="Experience" />
                  <h2 className={sectionHeading}>Where I&apos;ve been.</h2>
                </div>
                <Link
                  href="/journey"
                  className="font-mono text-xs uppercase tracking-widest text-accent hover:underline flex items-center gap-1 pb-2"
                >
                  Full timeline <ArrowUpRight className="h-3.5 w-3.5" />
                </Link>
              </div>
              <p className={sectionIntro}>
                Internship, coursework, and things I&apos;ve picked up along the
                way.
              </p>
            </header>

            {/* Recent Experience */}
            {featuredExperience && (
              <div className="rounded-3xl border border-border/80 bg-elevated/85 p-6 md:p-8 shadow-(--card-shadow)">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between border-b border-border/50 pb-4">
                  <div>
                    <span className="font-mono text-[10px] uppercase tracking-widest text-accent font-semibold">
                      RECENT INTERNSHIP
                    </span>
                    <h3 className="font-display text-2xl font-semibold text-foreground mt-1">
                      {featuredExperience.role}
                    </h3>
                    <p className="text-sm font-medium text-muted-foreground">
                      {featuredExperience.org}
                    </p>
                  </div>
                  <span className="font-mono text-xs text-subtle-foreground">
                    {featuredExperience.period}
                  </span>
                </div>

                <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
                  <div className="space-y-4">
                    <p className="leading-relaxed text-muted-foreground text-sm md:text-base">
                      {featuredExperience.description}
                    </p>
                    <Link
                      href="/journey"
                      className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                    >
                      See full timeline →
                    </Link>
                  </div>

                  {featuredExperience.actions && (
                    <div className="rounded-2xl border border-border/60 bg-muted/30 p-5 space-y-3">
                      <span className="font-mono text-[11px] uppercase tracking-wider text-accent font-semibold">
                        What I worked on
                      </span>
                      <ul className="space-y-2 text-sm text-muted-foreground">
                        {featuredExperience.actions.map((action) => (
                          <li key={action} className="flex items-start gap-2">
                            <CheckCircle2 className="h-4 w-4 text-accent shrink-0 mt-0.5" />
                            <span className="text-foreground/90">{action}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  )}
                </div>
              </div>
            )}
          </div>
        </FadeUp>
      </section>

      {/* ABOUT */}
      <section id="about" className="mx-auto max-w-4xl scroll-mt-24 px-6 py-28">
        <FadeUp>
          <div className="space-y-10">
            <header className="space-y-2">
              <SectionEyebrow index="03" label="About" />
              <h2 className={sectionHeading}>A little about me.</h2>
            </header>
            <div className="grid gap-10 md:grid-cols-[280px_1fr] md:gap-14">
              <div className="space-y-6">
                <div className="group relative overflow-hidden rounded-2xl border border-border/80 bg-elevated/80 shadow-(--card-shadow) max-w-65 sm:max-w-70 mx-auto md:max-w-none">
                  <img
                    src="./profile.webp"
                    alt="Rasadhi Sanchala"
                    width={584}
                    height={583}
                    className="block w-full h-auto object-cover"
                    loading="lazy"
                  />
                  <div className="pointer-events-none absolute inset-0 ring-1 ring-inset ring-foreground/5" />
                </div>
                <dl className="grid grid-cols-2 gap-x-4 gap-y-5 rounded-xl border border-border/60 bg-elevated/40 p-4 text-sm">
                  <div>
                    <dt className="eyebrow text-subtle-foreground">Location</dt>
                    <dd className="mt-1 font-medium text-foreground">
                      {siteConfig.location}
                    </dd>
                  </div>
                  <div>
                    <dt className="eyebrow text-subtle-foreground">Status</dt>
                    <dd className="mt-1 inline-flex items-center gap-1.5 font-medium text-positive">
                      <span className="h-1.5 w-1.5 rounded-full bg-positive" />
                      Open to work
                    </dd>
                  </div>
                  <div className="col-span-2 border-t border-border/50 pt-3">
                    <dt className="eyebrow text-subtle-foreground">Focus</dt>
                    <dd className="mt-1 text-foreground">{siteConfig.focus}</dd>
                  </div>
                </dl>
              </div>

              <div className="space-y-6">
                <div className="space-y-5 text-lg leading-relaxed text-foreground/85 font-light">
                  {siteConfig.bio.map((p, i) => (
                    <p key={i}>{p}</p>
                  ))}
                </div>
                <div className="space-y-3 rounded-2xl border border-border/60 bg-elevated/80 p-6">
                  <p className="eyebrow text-accent">Currently</p>
                  <p className="leading-relaxed text-muted-foreground text-sm md:text-base">
                    {data.profile.headline}
                  </p>
                  <p className="pt-2 text-foreground font-medium">
                    Thanks for stopping by.
                  </p>
                  <span className="sign">Rasadhi</span>
                </div>
              </div>
            </div>
          </div>
        </FadeUp>
      </section>

      <div className="mx-auto max-w-5xl px-6">
        <dl className="grid gap-6 sm:grid-cols-2 lg:grid-cols-5 border-y border-border py-8">
          {data.proof.map(([k, v]) => (
            <div key={k}>
              <dt className="eyebrow text-muted-foreground mb-3">{k}</dt>
              <dd className="text-sm leading-relaxed">{v}</dd>
            </div>
          ))}
        </dl>
        <nav aria-label="More sections" className="links">
          {Object.entries({
            education: "Education",
            "tech-stack": "Tech stack",
            capabilities: "Capabilities",
            research: "Research",
            certifications: "Certifications",
            achievements: "Leadership",
            articles: "Writing",
          }).map(([id, label]) => (
            <a className="out" key={id} href={"#" + id}>
              {label} ↓
            </a>
          ))}
        </nav>
      </div>
      <Extra />
      <section
        id="contact"
        className="mx-auto max-w-3xl scroll-mt-24 px-6 py-28"
      >
        <FadeUp>
          <div className="space-y-8">
            <header className="space-y-4">
              <SectionEyebrow index="11" label="Contact" />
              <h2 className={sectionHeading}>Say hi.</h2>
              <p className={sectionIntro}>
                Have a software engineering opportunity or a project in mind?
                I’d love to hear from you.
              </p>
              <div className="flex flex-wrap items-center gap-x-6 gap-y-3 pt-2 text-sm">
                <a
                  href={`mailto:${siteConfig.email}`}
                  className="link-underline font-mono text-sm text-foreground transition-colors hover:text-accent"
                >
                  {siteConfig.email}
                </a>
                {siteConfig.socials.map(
                  ({ icon: Icon, href, label, handle }) => (
                    <a
                      key={label}
                      href={href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={label}
                      className="flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
                    >
                      <Icon className="h-3.5 w-3.5" />
                      {handle}
                    </a>
                  ),
                )}
              </div>
            </header>

            <div className="rounded-2xl border border-border/80 bg-elevated/85 p-6 shadow-(--card-shadow) sm:p-8">
              <ContactForm />
            </div>

            <p className="text-center text-sm text-muted-foreground">
              You can also reach me on LinkedIn.
            </p>
          </div>
        </FadeUp>
      </section>

      {/* ── FOOTER — editorial ─────────────────────────────── */}
      <footer className="border-t border-border/60">
        <div className="mx-auto flex max-w-6xl flex-col sm:flex-row items-center justify-between gap-4 px-6 py-8 text-center sm:text-left">
          {/* Wordmark */}
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-foreground">
            rasadhi<span className="text-muted-foreground">.dev</span>
          </span>

          {/* Center — copyright */}
          <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-muted-foreground/60">
            © {new Date().getFullYear()} Rasadhi Sanchala · Sri Lanka
          </p>

          {/* Back to top */}
          <a
            href="#home"
            className="group font-mono text-[11px] uppercase tracking-widest text-muted-foreground transition-colors hover:text-foreground"
          >
            ↑ Top
          </a>
        </div>
      </footer>
    </main>
  );
}
