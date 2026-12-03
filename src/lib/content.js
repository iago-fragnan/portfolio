import information from "../../public/assets/content/information.json";
import projectsData from "../../public/assets/content/projects.json";
import { DEFAULT_LOCALE } from "./i18n";

const PROJECT_IMAGES_PATH = "/assets/imgs/projects/";
const PROJECT_IMAGE_FALLBACK = "notfound.webp";
const SENTENCES_PER_PARAGRAPH = 3;

export function calculateAge({ day, month, year }, today = new Date()) {
  const hadBirthday =
    today.getMonth() + 1 > month ||
    (today.getMonth() + 1 === month && today.getDate() >= day);
  return today.getFullYear() - year - (hadBirthday ? 0 : 1);
}

export function getProfile(locale = DEFAULT_LOCALE) {
  const { role, history } = information[locale];
  const [intro, ...sentences] = history
    .replace("{age}", calculateAge(information.DOB))
    .split(/(?<=\.)\s+/);

  const about = [];
  for (let i = 0; i < sentences.length; i += SENTENCES_PER_PARAGRAPH) {
    about.push(sentences.slice(i, i + SENTENCES_PER_PARAGRAPH).join(" "));
  }

  return {
    name: information.name,
    role,
    intro,
    about,
    location: information.location,
    socials: information.social_medias,
  };
}

export function slugify(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

export function getProjects(locale = DEFAULT_LOCALE) {
  return projectsData.map(({ images, ...project }) => {
    const gallery = (images?.length ? images : [PROJECT_IMAGE_FALLBACK]).map(
      (image) => PROJECT_IMAGES_PATH + image.replace(/^\/+/, ""),
    );
    const localized = project[locale] ?? {};
    const name = localized.name || project.name;
    const description = localized.description ?? project.description;
    const short_description = localized.short_description ?? project.short_description;

    return {
      ...project,
      name,
      description,
      short_description,
      slug: slugify(project.name),
      image: gallery[0],
      images: gallery,
      shortDescription: short_description || description,
      startDate: project.date.start_date,
      endDate: project.date.end_date || null,
    };
  });
}

export function getProject(slug, locale = DEFAULT_LOCALE) {
  return getProjects(locale).find((project) => project.slug === slug);
}

export function getTechnologies() {
  const counts = {};
  for (const { stack } of projectsData) {
    for (const tech of stack) counts[tech] = (counts[tech] || 0) + 1;
  }
  return Object.keys(counts).sort((a, b) => counts[b] - counts[a]);
}

function formatDate(isoDate, locale) {
  return new Date(`${isoDate}T00:00:00`).toLocaleDateString(locale, {
    month: "short",
    year: "numeric",
  });
}

export function formatPeriod(startDate, endDate, locale, presentLabel) {
  return `${formatDate(startDate, locale)} – ${endDate ? formatDate(endDate, locale) : presentLabel}`;
}
