import { motion, useInView } from "framer-motion";
import { Droplets, Fish, Leaf, Waves } from "lucide-react";
import { useRef } from "react";

const ABOUT_IMAGE = "https://images.unsplash.com/photo-1596787474386-791461ec4bba?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB2aWxsYWdlJTIwd29tYW4lMjB3YXRlciUyMHBvdHxlbnwwfHx8fDE3NzAwMzYyMDR8MA&ixlib=rb-4.1.0&q=85";

const features = [
  { icon: <Droplets className="w-6 h-6" />, title: "Life Source", desc: "Sustaining communities for centuries" },
  { icon: <Fish className="w-6 h-6" />, title: "Biodiversity", desc: "Home to diverse aquatic ecosystems" },
  { icon: <Leaf className="w-6 h-6" />, title: "Ecology", desc: "Natural water purification systems" },
  { icon: <Waves className="w-6 h-6" />, title: "Heritage", desc: "Cultural and spiritual significance" }
];

export const AboutSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="about" ref={ref} className="section-spacing" data-testid="about-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8 }}
          >
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#2dd4bf] mb-4 block">About Pukur</span>
            <h2 className="text-4xl sm:text-5xl font-medium mb-6 leading-tight" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="about-title">
              Where Water Meets <span className="text-[#e07a5f]">Culture</span>
            </h2>
            <p className="text-[#94a3b8] text-lg leading-relaxed mb-6">
              <strong className="text-white">Pukur</strong> — the Bengali word for pond — represents far more than bodies of water. They are the beating hearts of villages, the gathering places for communities, and sanctuaries of biodiversity.
            </p>
            <p className="text-[#94a3b8] leading-relaxed mb-10">
              From the grand temple tanks of ancient cities to the humble village ponds where children play, each pukur carries stories of generations.
            </p>
            <div className="grid grid-cols-2 gap-6">
              {features.map((feature, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="solid-card p-5"
                  data-testid={`about-feature-${index}`}
                >
                  <div className="text-[#2dd4bf] mb-3">{feature.icon}</div>
                  <h4 className="text-white font-medium mb-1">{feature.title}</h4>
                  <p className="text-[#64748b] text-sm">{feature.desc}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={isInView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="relative"
          >
            <div className="aspect-[4/5] rounded-2xl overflow-hidden glow-teal">
              <img src={ABOUT_IMAGE} alt="Life by the pukur" className="w-full h-full object-cover" />
            </div>
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={isInView ? { opacity: 1, scale: 1 } : {}}
              transition={{ duration: 0.6, delay: 0.6 }}
              className="absolute -bottom-8 -left-8 glass-card-strong p-6 animate-float"
              data-testid="about-stats-card"
            >
              <div className="text-4xl font-bold text-[#e07a5f] mb-1">10,000+</div>
              <div className="text-[#94a3b8] text-sm">Pukurs across Bengal</div>
            </motion.div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
