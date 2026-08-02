import Navbar from "@/components/Navbar";
import FeaturedCarousel from "@/components/FeaturedCarousel";
import HeroAbout from "@/components/HeroAbout";
import JourneyTimeline from "@/components/JourneyTimeline";
import SkillsSection from "@/components/SkillsSection";
import ProjectsGrid from "@/components/ProjectsGrid";
import CertificatesEvents from "@/components/CertificatesEvents";
import ContactForm from "@/components/ContactForm";
import Footer from "@/components/Footer";
import {
  getSettings,
  getAbout,
  getJourney,
  getCategories,
  getSkills,
  getProjects,
  getCertificatesEvents,
  getFeaturedItems,
} from "@/lib/getContent";

export default function Home() {
  const settings = getSettings();
  const about = getAbout();
  const journey = getJourney();
  const categories = getCategories();
  const skills = getSkills();
  const projects = getProjects();
  const certificatesEvents = getCertificatesEvents();
  const featuredItems = getFeaturedItems();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <FeaturedCarousel items={featuredItems} />
        <HeroAbout settings={settings} about={about} />
        <JourneyTimeline entries={journey} />
        <SkillsSection skills={skills} categories={categories} />
        <ProjectsGrid projects={projects} categories={categories} />
        <CertificatesEvents entries={certificatesEvents} categories={categories} />
        <ContactForm location={settings.location} categories={settings.contactCategories} />
      </main>
      <Footer settings={settings} />
    </>
  );
}
