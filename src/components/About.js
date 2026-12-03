import { getDictionary } from "../lib/i18n";
import TechBadge from "./TechBadge";

export default function About({ paragraphs, location, technologies, projectCount, locale }) {
  const { about } = getDictionary(locale);

  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-border">
      <div className="wrapper grid gap-10 py-20 sm:py-24 lg:grid-cols-12 lg:gap-12">


        <div className="lg:col-span-8">
          <div className="max-w-[62ch] space-y-5 text-[15px] leading-[1.8] text-muted text-pretty sm:text-base">
            {paragraphs.map((paragraph) => (
              <p key={paragraph}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
