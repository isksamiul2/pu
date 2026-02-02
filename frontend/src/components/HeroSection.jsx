import { motion, useScroll, useTransform } from "framer-motion";
import { ArrowDown, ChevronRight } from "lucide-react";
import { useRef } from "react";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.15 }
  }
};

const HERO_IMAGE = "https://images.unsplash.com/photo-1709751111835-9a5bf5c9f4a9?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwxfHx2aWxsYWdlJTIwcG9uZCUyMGluZGlhJTIwc3RlcHMlMjBnaGF0fGVufDB8fHx8MTc3MDAzNjE4N3ww&ixlib=rb-4.1.0&q=85";

export const HeroSection = () => {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start start", "end start"]
  });
  const y = useTransform(scrollYProgress, [0, 1], ["0%", "50%"]);
  const opacity = useTransform(scrollYProgress, [0, 0.8], [1, 0]);

  return (
    <section ref={ref} className="relative h-screen overflow-hidden" data-testid="hero-section">
      <motion.div style={{ y }} className="absolute inset-0 w-full h-[120%]">
        <img src={HERO_IMAGE} alt="Bengali Pukur at sunset" className="w-full h-full object-cover" />
        <div className="absolute inset-0 bg-gradient-to-b from-[#02040a]/30 via-[#02040a]/60 to-[#02040a]" />
      </motion.div>

      <motion.div
        style={{ opacity }}
        className="relative z-10 h-full flex flex-col justify-center items-start px-6 md:px-12 lg:px-24 max-w-7xl mx-auto"
      >
        <motion.div variants={staggerContainer} initial="hidden" animate="visible" className="max-w-3xl">
          <motion.span variants={fadeInUp} transition={{ duration: 0.6 }} className="font-mono text-xs tracking-[0.3em] uppercase text-[#2dd4bf] mb-6 block">
            Discover Bengal's Soul
          </motion.span>

          <motion.h1
            variants={fadeInUp}
            transition={{ duration: 0.8, delay: 0.1 }}
            className="text-5xl sm:text-6xl lg:text-7xl font-medium leading-tight mb-6"
            style={{ fontFamily: 'Playfair Display, serif' }}
            data-testid="hero-title"
          >
            The Pukur
            <span className="block text-[#e07a5f]">of Bengal</span>
          </motion.h1>

          <motion.p
            variants={fadeInUp}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-lg md:text-xl text-[#94a3b8] max-w-xl mb-10 leading-relaxed"
            data-testid="hero-subtitle"
          >
            Ancient waterbodies that have shaped the landscape, culture, and soul of Bengal for millennia.
          </motion.p>

          <motion.div variants={fadeInUp} transition={{ duration: 0.8, delay: 0.3 }} className="flex flex-wrap gap-4">
            <button className="btn-primary flex items-center gap-2" data-testid="hero-cta-primary">
              Explore Stories <ChevronRight className="w-5 h-5" />
            </button>
            <button className="btn-secondary" data-testid="hero-cta-secondary">View Gallery</button>
          </motion.div>
        </motion.div>
      </motion.div>

      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#64748b]"
        data-testid="scroll-indicator"
      >
        <span className="font-mono text-xs tracking-widest uppercase">Scroll</span>
        <ArrowDown className="w-5 h-5 scroll-indicator" />
      </motion.div>
    </section>
  );
};
