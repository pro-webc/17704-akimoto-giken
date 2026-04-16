import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import MissionSection from "@/components/MissionSection";
import ServicesSection from "@/components/ServicesSection";
import ReasonsSection from "@/components/ReasonsSection";
import ResultsSection from "@/components/ResultsSection";
import ProcessSection from "@/components/ProcessSection";
import GreetingSection from "@/components/GreetingSection";
import CompanySection from "@/components/CompanySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";
import FloatingCTA from "@/components/FloatingCTA";
import PrivacyModal from "@/components/PrivacyModal";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroSection />
        <MissionSection />
        <ServicesSection />
        <ReasonsSection />
        <ResultsSection />
        <ProcessSection />
        <GreetingSection />
        <CompanySection />
        <ContactSection />
      </main>
      <Footer />
      <FloatingCTA />
      <PrivacyModal />
    </>
  );
}
