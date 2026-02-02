import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { Waves, Menu, X } from "lucide-react";
import { Button } from "@/components/ui/button";

export const Navigation = () => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      transition={{ duration: 0.6 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${isScrolled ? "glass-card-strong py-4" : "py-6"}`}
      data-testid="main-navigation"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex items-center justify-between">
        <a href="#" className="flex items-center gap-3" data-testid="logo-link">
          <Waves className="w-8 h-8 text-[#2dd4bf]" />
          <span className="text-2xl font-semibold tracking-tight" style={{ fontFamily: 'Playfair Display, serif' }}>Pukur</span>
        </a>

        <div className="hidden md:flex items-center gap-10">
          <a href="#about" className="text-[#94a3b8] hover:text-white transition-colors link-hover" data-testid="nav-about">About</a>
          <a href="#gallery" className="text-[#94a3b8] hover:text-white transition-colors link-hover" data-testid="nav-gallery">Gallery</a>
          <a href="#stories" className="text-[#94a3b8] hover:text-white transition-colors link-hover" data-testid="nav-stories">Stories</a>
          <a href="#contact" className="text-[#94a3b8] hover:text-white transition-colors link-hover" data-testid="nav-contact">Contact</a>
          <Button className="btn-primary" data-testid="nav-explore-btn">Explore</Button>
        </div>

        <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)} data-testid="mobile-menu-toggle">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {mobileMenuOpen && (
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} className="md:hidden glass-card-strong mt-4 mx-6 p-6 rounded-xl" data-testid="mobile-menu">
          <div className="flex flex-col gap-4">
            <a href="#about" className="text-[#94a3b8] hover:text-white transition-colors py-2">About</a>
            <a href="#gallery" className="text-[#94a3b8] hover:text-white transition-colors py-2">Gallery</a>
            <a href="#stories" className="text-[#94a3b8] hover:text-white transition-colors py-2">Stories</a>
            <a href="#contact" className="text-[#94a3b8] hover:text-white transition-colors py-2">Contact</a>
            <Button className="btn-primary w-full mt-2">Explore</Button>
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};
