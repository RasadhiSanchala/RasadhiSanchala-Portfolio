import d from "./portfolio.json";
import cases from "./cases.json";
import { siteConfig as site } from "./data/site";
import { FadeUp } from "./components/ui/fade-up";
import { ProjectsGrid } from "./components/ui/work-stack-link";
import { Artwork } from "./art";
import { useState } from "react";
import { ArrowUpRight, ArrowRight } from "lucide-react";
const e = d.experience,
  r = d.research;
function Out({ href, children }) {
  return (
    <a className="out" href={href} target="_blank" rel="noopener noreferrer">
      {children}
      <ArrowUpRight size={15} />
    </a>
  );
}
function Tags({ items }) {
  return (
    <div className="tags">
      {items.map((t) => (
        <span key={t}>{t}</span>
      ))}
    </div>
  );
}
function Rows({ items }) {
  return (
    <div>
      {items.map(([name, meta, info, detail]) => (
        <article className="entry" key={name}>
          <div>
            <h3>{name}</h3>
            {info && <p>{info}</p>}
            {detail && <p>{detail}</p>}
          </div>
          <small>{meta}</small>
        </article>
      ))}
    </div>
  );
}
function List({ items }) {
  return (
    <ul className="list">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}
function Section({ id, n, label, title, children }) {
  return (
    <section id={id} className="extra">
      <FadeUp>
        <div className="eyebrow flex gap-3 items-center">
          {n}
          <i className="w-8 h-px bg-border" />
          <span className="text-muted-foreground">{label}</span>
        </div>
        <h2>{title}</h2>
        {children}
      </FadeUp>
    </section>
  );
}
function Journey() {
  return (
    <>
      <Section id="education" n="04" label="Education" title="Where I studied.">
        <Rows items={d.education} />
        <div className="links">
          <Out href={e.website}>Atlato</Out>
          <Out href={e.letter}>Internship letter</Out>
        </div>
      </Section>
    </>
  );
}
function Stack() {
  return (
    <>
      <Section
        n="05"
        id="tech-stack"
        label="Tech stack"
        title="Tools I work with."
      >
        <Tags items={d.coreStack} />
        <div className="pair">
          {d.techGroups.map(([name, tools, desc]) => (
            <article key={name} className="panel">
              <h3>{name}</h3>
              <p>{desc}</p>
              <Tags items={tools} />
            </article>
          ))}
        </div>
      </Section>
      <Section
        n="06"
        id="capabilities"
        label="Capabilities"
        title="How I build software."
      >
        <List items={d.capabilities} />
      </Section>
    </>
  );
}
function Milestones() {
  return (
    <>
      <Section
        n="08"
        id="certifications"
        label="Certifications"
        title="Credentials."
      >
        <Rows items={d.credentials} />
      </Section>
      <Section
        n="09"
        id="achievements"
        label="Achievements & leadership"
        title="Beyond coursework."
      >
        <Rows items={d.achievements} />
        <h3 className="mt-12 mb-5">Leadership &amp; volunteering</h3>
        <Rows items={d.leadership} />
      </Section>
    </>
  );
}
export function Extra() {
  return (
    <>
      <Journey />
      <Stack />
      <Section
        n="07"
        id="research"
        label="Undergraduate research"
        title="Knowledge graph completion."
      >
        <article className="panel">
          <h3>{r.title}</h3>
          <p>{r.summary}</p>
          <div className="flow">
            {r.flow.map((t, i) => (
              <span key={t}>
                {i > 0 && <ArrowRight size={14} />}
                {t}
              </span>
            ))}
          </div>
          <Tags items={r.stack} />
          <Out href={r.github}>Research repository</Out>
        </article>
      </Section>
      <Milestones />
      <Section n="10" id="articles" label="Writing" title="Notes on software.">
        <Rows items={d.articles} />
        <Out href={d.profile.medium}>Read on Medium</Out>
      </Section>
    </>
  );
}
export function ContactForm() {
  const [status, set] = useState("");
  const message = (f) => {
    const data = new FormData(f);
    return (
      data.get("message") + "\n\n" + data.get("name") + "\n" + data.get("email")
    );
  };
  return (
    <form
      onSubmit={(ev) => {
        ev.preventDefault();
        const f = ev.currentTarget;
        location.href =
          "mailto:" +
          site.email +
          "?subject=" +
          encodeURIComponent(
            "Portfolio enquiry from " + f.elements.namedItem("name").value,
          ) +
          "&body=" +
          encodeURIComponent(message(f));
        set(
          "Send the draft in your email app. If it didn’t open, copy the message and email me directly.",
        );
      }}
    >
      <div className="grid sm:grid-cols-2 gap-5">
        <label>
          Name
          <input
            required
            name="name"
            autoComplete="name"
            placeholder="Your name"
            maxLength={80}
          />
        </label>
        <label>
          Email
          <input
            required
            name="email"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
          />
        </label>
      </div>
      <label>
        Message
        <textarea
          required
          rows={5}
          maxLength={1500}
          name="message"
          placeholder="What would you like to discuss?"
        />
      </label>
      <div className="links">
        <button className="primary">Open email draft ↗</button>
        <button
          type="button"
          onClick={async (ev) => {
            const f = ev.currentTarget.form;
            try {
              await navigator.clipboard.writeText(message(f));
              set("Message copied.");
            } catch {
              f.elements.message.select();
              set("Message selected. Use Copy to save it.");
            }
          }}
        >
          Copy message
        </button>
      </div>
      <p className="text-sm text-muted-foreground mt-4" role="status">
        {status}
      </p>
    </form>
  );
}
function Directory() {
  const [filter, select] = useState("All"),
    [q, query] = useState("");
  const list = site.projects.filter(
    (p) =>
      (filter === "All" ||
        (filter === "Mobile"
          ? p.category.startsWith("Mobile")
          : filter === "UI/UX"
            ? p.figma
            : !p.figma && !p.category.startsWith("Mobile"))) &&
      [p.title, p.summary, ...p.tech]
        .join(" ")
        .toLowerCase()
        .includes(q.trim().toLowerCase()),
  );
  return (
    <>
      <div className="links filters">
        {["All", "Web", "Mobile", "UI/UX"].map((f) => (
          <button key={f} aria-pressed={filter === f} onClick={() => select(f)}>
            {f}
          </button>
        ))}
        <input
          type="search"
          aria-label="Search projects"
          value={q}
          onChange={(ev) => query(ev.target.value)}
          placeholder="Search projects or tools"
        />
      </div>
      <p className="eyebrow my-8" aria-live="polite">
        {list.length} {list.length === 1 ? "project" : "projects"}
      </p>
      {list.length ? (
        <ProjectsGrid projects={list} clampDescription={false} animate />
      ) : (
        <button
          className="out"
          onClick={() => {
            select("All");
            query("");
          }}
        >
          Clear search and filters
        </button>
      )}
    </>
  );
}
function Story({ p }) {
  const c = cases[p.slug];
  const next =
    site.projects[(site.projects.indexOf(p) + 1) % site.projects.length];
  return (
    <div className="story">
      <p>{p.summary}</p>
      <Tags items={p.tech} />
      <div className="links">
        <Out href={p.href}>
          {p.figma ? "View Figma design" : p.githubLabel || "GitHub"}
        </Out>
        {p.demo && <Out href={p.demo}>Live demo</Out>}
      </div>
      <Artwork slug={p.slug} detail />
      {c && (
        <>
          <Rows items={[[c.role, c.status, c.scope]]} />
          <h2>The problem</h2>
          <p>{c.problem}</p>
          <h2>Architecture</h2>
          <div className="flow">
            {c.architecture.map((s, i) => (
              <span key={s}>
                {i > 0 && <ArrowRight size={16} />}
                {s}
              </span>
            ))}
          </div>
          <List items={c.focus} />
          {c.subsystems ? (
            <h2>Six integrated subsystems</h2>
          ) : (
            <>
              <h2>Key features</h2>
              <Rows
                items={c.features.map(([title, body]) => [title, null, body])}
              />
            </>
          )}
          {c.subsystems?.map((sub) => (
            <article
              className={
                sub.contribution
                  ? "panel mt-5 border-2 border-foreground/60"
                  : "panel mt-5"
              }
              key={sub.name}
            >
              {sub.contribution && (
                <span className="eyebrow text-accent">My contribution</span>
              )}
              <h3>{sub.name}</h3>
              <p>{sub.description}</p>
              {sub.details && (
                <details>
                  <summary className="cursor-pointer my-4">
                    What I built
                  </summary>
                  <List items={sub.details.contributions} />
                  <Rows
                    items={sub.details.features.map(([k, v]) => [k, null, v])}
                  />
                </details>
              )}
              <div className="links">
                <Out href={sub.github}>{sub.name} on GitHub</Out>
                {sub.github.endsWith("/front-desk") && (
                  <Out href="https://forever-hotel-frontdesk.duckdns.org/">
                    Front Desk demo
                  </Out>
                )}
              </div>
            </article>
          ))}
          <h2>My contributions</h2>
          <List items={c.contributions} />
          <h2>{c.subsystems ? "Testing & delivery" : "Test scenarios"}</h2>
          <p>{c.quality}</p>
          <h2>Outcome</h2>
          <p>{c.outcome}</p>
        </>
      )}
      <div className="links justify-between border-t border-border pt-8">
        <a href="#/projects">← All projects</a>
        <a href={"#/projects/" + next.slug}>{next.title} →</a>
      </div>
    </div>
  );
}
export function Subpage({ path }) {
  const resolvedPath = [
    "/projects/front-desk",
    "/projects/kitchen-management",
  ].includes(path)
    ? "/projects/forever-hotel"
    : path;
  const p = site.projects.find((x) => resolvedPath === "/projects/" + x.slug);
  const title =
    p?.title ||
    {
      "/projects": "All projects.",
      "/journey": "My journey.",
      "/stack": "My stack.",
      "/contact": "Say hi.",
    }[path] ||
    "Page not found.";
  return (
    <main id="main" tabIndex={-1} className="sub">
      <a className="out" href={p ? "#/projects" : "#/"}>
        ← {p ? "Projects" : "Overview"}
      </a>
      <div className="eyebrow mt-14 mb-4 text-muted-foreground">
        {p
          ? [p.category, p.ownership].filter(Boolean).join(" · ")
          : "Rasadhi Sanchala"}
      </div>
      <h1>{title}</h1>
      {p ? (
        <Story p={p} />
      ) : path === "/projects" ? (
        <Directory />
      ) : path === "/stack" ? (
        <Stack />
      ) : path === "/journey" ? (
        <>
          <article className="panel">
            <span className="eyebrow">{e.period}</span>
            <h3>{e.title}</h3>
            <p>{e.summary}</p>
            <Tags items={e.stack} />
            <List items={e.highlights} />
          </article>
          <Journey />
          <Milestones />
        </>
      ) : path === "/contact" ? (
        <div className="max-w-2xl">
          <a href={"mailto:" + site.email}>{site.email}</a>
          <div className="links">
            {site.socials.map((s) => (
              <Out key={s.label} href={s.href}>
                {s.label}
              </Out>
            ))}
          </div>
          <div className="panel">
            <ContactForm />
          </div>
        </div>
      ) : null}
    </main>
  );
}
