import { Waves } from "lucide-react";

export const Footer = () => {
  return (
    <footer className="border-t border-[#1e293b] py-12 px-6 md:px-12" data-testid="footer">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-center gap-6">
          <div className="flex items-center gap-3">
            <Waves className="w-6 h-6 text-[#2dd4bf]" />
            <span className="text-xl font-semibold" style={{ fontFamily: 'Playfair Display, serif' }}>Pukur</span>
          </div>

          <div className="flex flex-wrap justify-center gap-8 text-sm text-[#94a3b8]">
            <a href="#about" className="hover:text-white transition-colors">About</a>
            <a href="#gallery" className="hover:text-white transition-colors">Gallery</a>
            <a href="#stories" className="hover:text-white transition-colors">Stories</a>
            <a href="#contact" className="hover:text-white transition-colors">Contact</a>
          </div>

          <div className="text-[#64748b] text-sm">© 2025 Pukur. All rights reserved.</div>
        </div>
      </div>
    </footer>
  );
};
