import { useEffect, useState } from "react";
import Hero from "@/components/Hero";
import GameDevelopment from "@/components/GameDevelopment";
import Services from "@/components/Services";
import WhyMe from "@/components/WhyMe";
import CodeVelocity from "@/components/CodeVelocity";
import Blueprints from "@/components/Blueprints";
import Projects from "@/components/Projects";
import Estimator from "@/components/Estimator";
import PricingProcess from "@/components/PricingProcess";
import AboutSpecialist from "@/components/AboutSpecialist";
import EngineeringJourney from "@/components/EngineeringJourney";
import Reviews from "@/components/Reviews";
import FAQ from "@/components/FAQ";
import ContactCTA from "@/components/ContactCTA";
import Footer from "@/components/Footer";
import FloatingDock from "@/components/FloatingDock";

const Index = () => {
  const [activeSection, setActiveSection] = useState("hero");

  useEffect(() => {
    const handleScroll = () => {
      const sections = [
        "hero",
        "projects",
        "game-development",
        "services",
        "about",
        "why-me",
        "blueprints",
        "estimator",
        "pricing",
        "experience",
        "reviews",
        "faq",
        "contact",
      ];

      for (const sectionId of sections) {
        const element = document.getElementById(sectionId);
        if (element) {
          const rect = element.getBoundingClientRect();
          if (rect.top <= 140 && rect.bottom >= 140) {
            setActiveSection(sectionId);
            break;
          }
        }
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    (window as unknown as { currentActiveSection: string }).currentActiveSection = activeSection;
    window.dispatchEvent(
      new CustomEvent("activeSectionChange", { detail: activeSection })
    );
  }, [activeSection]);

  return (
    <div className="scroll-smooth bg-transparent text-slate-100 min-h-screen relative selection:bg-cyan-500/30 selection:text-cyan-200">
      <Hero />
      <Projects />
      <GameDevelopment />
      <Services />
      <AboutSpecialist />
      <WhyMe />
      <CodeVelocity />
      <Blueprints />
      <Estimator />
      <PricingProcess />
      <EngineeringJourney />
      <Reviews />
      <FAQ />
      <ContactCTA />
      <Footer />
      <FloatingDock />
    </div>
  );
};

export default Index;
