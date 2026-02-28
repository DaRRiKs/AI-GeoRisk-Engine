import { Navbar } from "./components/Navbar";
import { HeroSection } from "./components/HeroSection";
import { AboutSection } from "./components/AboutSection";
import { FeaturesSection } from "./components/FeaturesSection";
import { PortfolioSection } from "./components/PortfolioSection";
import { ContactSection } from "./components/ContactSection";
import { Footer } from "./components/Footer";

export default function App() {
  return (
    <div className="min-h-screen bg-[#f8f9fa] font-[Inter,sans-serif]">
      <Navbar />
      <HeroSection />
      <AboutSection />
      <FeaturesSection />
      <PortfolioSection />
      <ContactSection />
      <Footer />
    </div>
  );
}
