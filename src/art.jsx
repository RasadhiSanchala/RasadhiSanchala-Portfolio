import data from "./portfolio.json";

const alias = { "mytasko-design": "mytasko" };

export function Artwork({ slug, detail = false }) {
  const title = data.projects.find((p) => p.slug === slug)?.title ?? slug;
  const file = alias[slug] ?? slug;
  const src = `./projects/${file}.webp`;
  const alt =
    slug === "budget-buddy"
      ? "Budget Buddy sign-in screen"
      : `${title} preview`;

  if (!detail) {
    return (
      <div className="absolute inset-0 overflow-hidden bg-muted">
        <div
          aria-hidden="true"
          className="absolute -inset-8 bg-cover bg-center opacity-40 blur-xl"
          style={{ backgroundImage: `url("${src}")` }}
        />
        <img
          src={src}
          alt={alt}
          loading="lazy"
          decoding="async"
          className="relative h-full w-full object-contain"
        />
      </div>
    );
  }

  const views = [{ src, alt }];
  if (slug === "budget-buddy") {
    views.push({
      src: "./projects/budget-buddy-signup.webp",
      alt: "Budget Buddy registration screen",
    });
  }
  return (
    <div className="my-8 grid gap-5">
      {views.map((view) => (
        <a
          key={view.src}
          href={view.src}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Open full-size image: ${view.alt}`}
          className="block cursor-zoom-in overflow-hidden rounded-2xl border border-border bg-muted/40"
        >
          <img
            src={view.src}
            alt={view.alt}
            className="mx-auto block max-h-[75vh] w-auto max-w-full object-contain"
          />
        </a>
      ))}
    </div>
  );
}
