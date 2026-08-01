import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import AboutSection from "@/components/AboutSection";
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
  getSkills,
  getProjects,
  getCertificatesEvents,
} from "@/lib/getContent";

export default function Home() {
  const settings = getSettings();
  const about = getAbout();
  const journey = getJourney();
  const skills = getSkills();
  const projects = getProjects();
  const certificatesEvents = getCertificatesEvents();

  return (
    <>
      <Navbar />
      <main className="flex-1">
        <Hero settings={settings} />
        <AboutSection about={about} />
        <JourneyTimeline entries={journey} />
        <SkillsSection skills={skills} />
        <ProjectsGrid projects={projects} />
        <CertificatesEvents entries={certificatesEvents} />
        <ContactForm location={settings.location} />
      </main>
      <Footer settings={settings} />
    </>
  );
}
