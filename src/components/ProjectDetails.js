import Link from "next/link";
import { formatPeriod } from "../lib/content";
import { getDictionary } from "../lib/i18n";
import Button from "./Button";
import ProjectCarousel from "./ProjectCarousel";
import TechBadge from "./TechBadge";

export default function ProjectDetails({ project, locale }) {
  const { name, images, short_description, description, stack, url, startDate, endDate } = project;
  const { details, carousel } = getDictionary(locale);

  return (
    <article className="wrapper py-10 sm:py-16">
      <Link
        href={`/${locale}#projects`}
        className="inline-flex min-h-11 items-center gap-2 font-mono text-xs uppercase tracking-[0.06em] text-subtle transition-colors hover:text-foreground"
      >
        <span aria-hidden="true">&larr;</span>
        {details.back}
      </Link>

      <header className="mt-6 grid gap-6 border-b border-border pb-8 animate-fade-up lg:grid-cols-12 lg:items-end lg:gap-12">
        <div className="lg:col-span-8">
          <p className="font-mono text-xs uppercase tracking-[0.08em] tabular-nums text-subtle">
            {formatPeriod(startDate, endDate, locale, details.present)}
          </p>
          <h1 className="mt-2.5 text-3xl font-semibold tracking-[-0.03em] text-foreground text-balance sm:text-4xl lg:text-5xl lg:leading-[1.08]">
            {name}
          </h1>
          {short_description && (
            <p className="mt-4 max-w-2xl text-base leading-relaxed text-muted text-pretty sm:text-lg">
              {short_description}
            </p>
          )}
        </div>

        {url && (
          <div className="lg:col-span-4 lg:justify-self-end">
            <Button href={url} external>
              {details.repository}
              <span aria-hidden="true">&#8599;</span>
            </Button>
          </div>
        )}
      </header>

      <div className="mt-10">
        <ProjectCarousel images={images} name={name} labels={carousel} />
      </div>

      <div className={`mt-12 grid gap-10 ${description ? "lg:grid-cols-12 lg:gap-12" : ""}`}>
        {description && (
          <section aria-labelledby="description-title" className="lg:col-span-8">
            <h2 id="description-title" className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">
              {details.about}
            </h2>
            <p className="mt-4 max-w-[62ch] text-[15px] leading-[1.8] text-muted text-pretty sm:text-base">
              {description}
            </p>
          </section>
        )}

        <aside
          aria-label={details.aside}
          className={
            description
              ? "h-fit border-t border-border pt-6 lg:col-span-4 lg:border-t-0 lg:border-l lg:pt-0 lg:pl-8"
              : "h-fit border-t border-border pt-6"
          }
        >
          <h2 className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">{details.technologies}</h2>
          <ul className="mt-4 flex flex-wrap gap-2">
            {stack.map((tech) => (
              <li key={tech}>
                <TechBadge name={tech} />
              </li>
            ))}
          </ul>
        </aside>
      </div>
    </article>
  );
}
