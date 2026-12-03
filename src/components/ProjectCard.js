import Image from "next/image";
import Link from "next/link";
import { formatPeriod } from "../lib/content";
import { getDictionary } from "../lib/i18n";
import TechBadge from "./TechBadge";

export default function ProjectCard({ project, locale }) {
  const { name, slug, image, shortDescription, stack, startDate, endDate } = project;
  const { details } = getDictionary(locale);

  return (
    <Link href={`/${locale}/projects/${slug}`} className="group flex h-full flex-col">
      <div className="relative aspect-[16/10] overflow-hidden rounded-lg border border-border bg-surface transition-colors duration-200 group-hover:border-border-strong">
        <Image
          src={image}
          alt=""
          fill
          unoptimized={image.endsWith(".gif")}
          sizes="(min-width: 1152px) 520px, (min-width: 768px) 46vw, 92vw"
          className="object-cover transition-transform duration-500 ease-out group-hover:scale-[1.02]"
        />
      </div>

      <div className="mt-4 flex flex-1 flex-col">
        <div className="flex items-center justify-between gap-4">
          <p className="font-mono text-xs tabular-nums text-subtle">
            {formatPeriod(startDate, endDate, locale, details.present)}
          </p>
          <span className="inline-flex shrink-0 items-center gap-1 text-xs font-medium text-subtle transition-colors group-hover:text-foreground">
            {details.viewDetails}
            <span aria-hidden="true" className="transition-transform duration-200 group-hover:translate-x-0.5">
              &rarr;
            </span>
          </span>
        </div>

        <h3 className="mt-2 text-lg font-semibold leading-snug tracking-[-0.015em] text-foreground transition-colors group-hover:text-accent">
          {name}
        </h3>

        {shortDescription && (
          <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted">{shortDescription}</p>
        )}

        <ul className="mt-auto flex flex-wrap gap-1.5 pt-4">
          {stack.map((tech) => (
            <li key={tech}>
              <TechBadge name={tech} />
            </li>
          ))}
        </ul>
      </div>
    </Link>
  );
}
