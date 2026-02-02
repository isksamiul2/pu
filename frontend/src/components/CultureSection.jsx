import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const CULTURE_IMAGE = "https://images.unsplash.com/photo-1711611379879-7577b2d82181?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzV8MHwxfHNlYXJjaHwxfHxydXJhbCUyMGJlbmdhbCUyMGxhbmRzY2FwZSUyMHN1bnNldHxlbnwwfHx8fDE3NzAwMzYxNjl8MA&ixlib=rb-4.1.0&q=85";

const traditions = [
  { title: "Durga Puja", desc: "The idol immersion in pukurs marks the climax of Bengal's grandest festival" },
  { title: "Chhath Puja", desc: "Devotees gather at pond banks to offer prayers to the Sun God" },
  { title: "Daily Rituals", desc: "Morning baths and evening prayers continue age-old traditions" }
];

export const CultureSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="culture" ref={ref} className="section-spacing" data-testid="culture-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={isInView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.8 }}
            className="order-2 lg:order-1"
          >
            <div className="relative">
              <div className="aspect-video rounded-2xl overflow-hidden glow-terracotta">
                <img src={CULTURE_IMAGE} alt="Cultural celebration at pukur" className="w-full h-full object-cover" />
              </div>
              <div className="absolute -z-10 -top-4 -right-4 w-full h-full border border-[#e07a5f]/30 rounded-2xl" />
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
            className="order-1 lg:order-2"
          >
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#2dd4bf] mb-4 block">Cultural Significance</span>
            <h2 className="text-4xl sm:text-5xl font-medium mb-6 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="culture-title">
              Sacred Waters, <span className="text-[#e07a5f]">Eternal Bonds</span>
            </h2>
            <p className="text-[#94a3b8] text-lg leading-relaxed mb-10">
              In Bengali culture, water is not merely a resource — it is sacred. The pukur stands as a witness to life's most significant moments.
            </p>
            <div className="space-y-6">
              {traditions.map((tradition, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, x: 20 }}
                  animate={isInView ? { opacity: 1, x: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.15 }}
                  className="flex gap-4 items-start"
                  data-testid={`tradition-${index}`}
                >
                  <div className="w-2 h-2 rounded-full bg-[#e07a5f] mt-2.5 flex-shrink-0" />
                  <div>
                    <h4 className="text-white font-medium mb-1">{tradition.title}</h4>
                    <p className="text-[#64748b] text-sm">{tradition.desc}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
