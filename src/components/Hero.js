import Image from "next/image";
import pfp from "../../public/assets/imgs/pfp.png";
import { format, getDictionary } from "../lib/i18n";
import Button from "./Button";
import SocialLinks from "./SocialLinks";

export default function Hero({ profile, locale }) {
  const { name, role, intro, location, socials } = profile;
  const { hero } = getDictionary(locale);

  return (
    <section id="top" aria-labelledby="hero-title">
      <div className="wrapper grid gap-10 pt-14 pb-16 sm:pt-20 sm:pb-24 lg:grid-cols-12 lg:items-end lg:gap-12 lg:pt-24 lg:pb-28">
        <div className="animate-fade-up lg:col-span-8">
          <p className="font-mono text-xs uppercase tracking-[0.08em] text-subtle">
            {role}
            {location?.city && (
              <>
                <span aria-hidden="true" className="mx-2 text-border-strong">
                  /
                </span>
                {location.city}, {location.stateCode}
              </>
            )}
          </p>

          <h1
            id="hero-title"
            className="mt-4 text-4xl font-semibold tracking-[-0.035em] text-foreground text-balance sm:text-5xl lg:text-[3.75rem] lg:leading-[1.04]"
          >
            {name}
          </h1>

          <p className="mt-6 max-w-xl text-base leading-[1.75] text-muted text-pretty sm:text-[17px]">{intro}</p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <Button href="#projects">{hero.viewProjects}</Button>
            <Button href="#contact" variant="secondary">
              {hero.contact}
            </Button>
          </div>

          <SocialLinks socials={socials} className="-ml-2.5 mt-7" />
        </div>

        <div className="order-first w-28 sm:w-36 lg:order-none lg:col-span-4 lg:w-64 lg:justify-self-end xl:w-72">
          <div className="rounded-lg border border-border bg-surface p-1.5">
            <Image
              src={pfp}
              alt={format(hero.photoAlt, { name })}
              priority
              sizes="(min-width: 1280px) 288px, (min-width: 1024px) 256px, (min-width: 640px) 144px, 112px"
              className="aspect-square w-full rounded-[5px] object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
