import Header from "@/components/Header";
import ClientBehavior from "@/components/ClientBehavior";
import { HomeSection, AboutSection, DevPortfolioSection, SkillsSection, QualificationsSection, ServicesSection, MotionPortfolioSection, ProjectSection, ContactSection, Footer } from "@/components/Sections";

export default function Home() {
  return (
    <main>
      <ClientBehavior />
      <Header />
      <HomeSection />
      <AboutSection />
      <DevPortfolioSection />
      <SkillsSection />
      <QualificationsSection />
      <ServicesSection />
      <MotionPortfolioSection />
      <ProjectSection />
      <ContactSection />
      <Footer />
      <a href="" className="scrollup" id="scroll-up"><i className="uil uil-arrow-up scroll__icon project__description"></i></a>
    </main>
  );
}
