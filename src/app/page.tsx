import Header from "@/components/landing/Header";
import HeroSection from "@/components/landing/HeroSection";
import SocialProofStrip from "@/components/landing/SocialProofStrip";
import AboutSection from "@/components/landing/AboutSection";
import ServicesSection from "@/components/landing/ServicesSection";
import ProductSection from "@/components/landing/ProductSection";
import ProcessSection from "@/components/landing/ProcessSection";
import FAQSection from "@/components/landing/FAQSection";
import ContactSection from "@/components/landing/ContactSection";
import Footer from "@/components/landing/Footer";

export default function Home() {

  return (
    <main className="min-h-screen bg-flowey-bg text-flowey-text">
      <Header />

      <HeroSection />

      <SocialProofStrip />

      <AboutSection />

      <ServicesSection />

      <ProductSection />

      <ProcessSection />

      <FAQSection />

      <ContactSection />

      <Footer />
    </main>
  );
}
