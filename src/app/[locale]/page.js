import { getProfile, getProjects, getTechnologies } from "../../lib/content";
import Navbar from "../../components/Navbar";
import Hero from "../../components/Hero";
import About from "../../components/About";
import ProjectGrid from "../../components/ProjectGrid";
import ContactSection from "../../components/ContactSection";
import Footer from "../../components/Footer";

export default async function Home({ params }) {
  const { locale } = await params;
  const profile = getProfile(locale);
  const projects = getProjects(locale);

  return (
    <>
      <Navbar name={profile.name} locale={locale} />
      <main>
        <Hero profile={profile} locale={locale} />
        <About
          paragraphs={profile.about}
          location={profile.location}
          technologies={getTechnologies()}
          projectCount={projects.length}
          locale={locale}
        />
        <ProjectGrid projects={projects} locale={locale} />
        <ContactSection socials={profile.socials} location={profile.location} locale={locale} />
      </main>
      <Footer name={profile.name} socials={profile.socials} />
    </>
  );
}
