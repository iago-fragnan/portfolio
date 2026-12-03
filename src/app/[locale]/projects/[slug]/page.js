import { notFound } from "next/navigation";
import { getProfile, getProject, getProjects } from "../../../../lib/content";
import { locales } from "../../../../lib/i18n";
import Navbar from "../../../../components/Navbar";
import ProjectDetails from "../../../../components/ProjectDetails";
import Footer from "../../../../components/Footer";

export const dynamicParams = false;

export function generateStaticParams() {
  return locales.flatMap((locale) => getProjects().map(({ slug }) => ({ locale, slug })));
}

export async function generateMetadata({ params }) {
  const { locale, slug } = await params;
  const project = getProject(slug, locale);
  if (!project) return {};

  return {
    title: `${project.name} - ${getProfile(locale).name}`,
    description: project.shortDescription || undefined,
    alternates: {
      languages: Object.fromEntries(locales.map((code) => [code, `/${code}/projects/${slug}`])),
    },
  };
}

export default async function ProjectPage({ params }) {
  const { locale, slug } = await params;
  const project = getProject(slug, locale);
  if (!project) notFound();

  const profile = getProfile(locale);

  return (
    <>
      <Navbar name={profile.name} locale={locale} />
      <main>
        <ProjectDetails project={project} locale={locale} />
      </main>
      <Footer name={profile.name} socials={profile.socials} />
    </>
  );
}
