import Icon from "./Icon";
import { getSocialLinks } from "./SocialLinks";
import { getDictionary } from "../lib/i18n";

export default function ContactSection({ socials, location, locale }) {
  const { contact } = getDictionary(locale);
  const profiles = getSocialLinks(socials).filter(({ external }) => external);

  return (
    <section id="contact" aria-labelledby="contact-title" className="border-t border-border">
      <div className="wrapper grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:gap-12">
        <div className="lg:col-span-5">
          <h2 id="contact-title" className="text-2xl font-semibold tracking-[-0.025em] text-foreground sm:text-3xl">
            {contact.title}
          </h2>
          {location?.city && (
            <p className="mt-3 text-sm text-muted">
              {location.city}, {location.state} &ndash; {location.country}
            </p>
          )}

          {socials.email && (
            <a
              href={`mailto:${socials.email}`}
              className="mt-8 inline-block break-all text-xl font-semibold tracking-[-0.02em] text-foreground underline decoration-border-strong underline-offset-[6px] transition-colors hover:text-accent hover:decoration-accent sm:text-2xl"
            >
              {socials.email}
            </a>
          )}
        </div>

        <ul className="divide-y divide-border border-y border-border lg:col-span-7">
          {profiles.map(({ key, name, href, icon, label }) => (
            <li key={key}>
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                className="group -mx-2 flex min-h-14 items-center justify-between gap-4 rounded-md px-2 py-3.5 transition-colors hover:bg-surface-subtle"
              >
                <span className="flex shrink-0 items-center gap-3">
                  <Icon src={icon} className="h-[18px] w-[18px] text-subtle transition-colors group-hover:text-foreground" />
                  <span className="text-sm font-medium text-foreground">{name}</span>
                </span>

                <span className="flex min-w-0 items-center gap-3">
                  <span className="truncate font-mono text-xs text-subtle">{label}</span>
                  <span
                    aria-hidden="true"
                    className="text-subtle transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-accent"
                  >
                    &#8599;
                  </span>
                </span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
