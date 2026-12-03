import ProjectCard from "./ProjectCard";
import ProjectList from "./ProjectList";
import { getDictionary } from "../lib/i18n";

const getSortKey = ({ startDate = "", endDate }) => `${endDate || "9999-12-31"}_${startDate}`;

export default function ProjectGrid({ projects, locale }) {
  const { projects: texts } = getDictionary(locale);
  const sorted = [...projects].sort((a, b) => getSortKey(b).localeCompare(getSortKey(a)));
  const items = sorted.map((project) => ({
    slug: project.slug,
    card: <ProjectCard project={project} locale={locale} />,
  }));

  return (
    <section id="projects" aria-labelledby="projects-title" className="border-t border-border">
      <div className="wrapper py-20 sm:py-24">
        <ProjectList texts={texts} items={items} />
      </div>
    </section>
  );
}
