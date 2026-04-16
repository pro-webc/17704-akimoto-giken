import Header from "@/components/Header";
import HeroSection from "@/components/HeroSection";
import ValueSection from "@/components/ValueSection";
import ServicesSection from "@/components/ServicesSection";
import BeforeAfterSection from "@/components/BeforeAfterSection";
import ProcessSection from "@/components/ProcessSection";
import WorksSection from "@/components/WorksSection";
import CompanySection from "@/components/CompanySection";
import ContactSection from "@/components/ContactSection";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main id="main">
        <HeroSection />
        <ValueSection />
        <ServicesSection />
        <BeforeAfterSection />
        <ProcessSection />
        <WorksSection />
        <CompanySection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
