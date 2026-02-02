import "@/App.css";
import { Navigation } from "@/components/Navigation";
import { HeroSection } from "@/components/HeroSection";
import { AboutSection } from "@/components/AboutSection";
import { GallerySection } from "@/components/GallerySection";
import { CultureSection } from "@/components/CultureSection";
import { StoriesSection } from "@/components/StoriesSection";
import { NewsletterSection } from "@/components/NewsletterSection";
import { ContactSection } from "@/components/ContactSection";
import { Footer } from "@/components/Footer";

function App() {
  return (
    <div className="min-h-screen bg-[#02040a]">
      <Navigation />
      <main>
        <HeroSection />
        <AboutSection />
        <GallerySection />
        <CultureSection />
        <StoriesSection />
        <NewsletterSection />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

export default App;
