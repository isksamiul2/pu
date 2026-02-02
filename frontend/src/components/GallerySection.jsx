import { motion, useInView } from "framer-motion";
import { useRef } from "react";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const GALLERY_IMAGES = [
  { url: "https://images.unsplash.com/photo-1674976177842-efbd63e3f6ed?crop=entropy&cs=srgb&fm=jpg&ixid=M3w3NTY2Nzd8MHwxfHNlYXJjaHwxfHxsb3R1cyUyMGZsb3dlciUyMHBvbmQlMjBkYXJrJTIwYWVzdGhldGljfGVufDB8fHx8MTc3MDAzNjIwMHww&ixlib=rb-4.1.0&q=85", alt: "Pink Water Lily", span: "col-span-1 row-span-1", title: "Sacred Lotus" },
  { url: "https://images.unsplash.com/photo-1711611379879-7577b2d82181?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAzMzV8MHwxfHNlYXJjaHwxfHxydXJhbCUyMGJlbmdhbCUyMGxhbmRzY2FwZSUyMHN1bnNldHxlbnwwfHx8fDE3NzAwMzYxNjl8MA&ixlib=rb-4.1.0&q=85", alt: "Rural Sunset Landscape", span: "col-span-2 row-span-2", title: "Golden Hour" },
  { url: "https://images.unsplash.com/photo-1596787474386-791461ec4bba?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjAxODF8MHwxfHNlYXJjaHwxfHxpbmRpYW4lMjB2aWxsYWdlJTIwd29tYW4lMjB3YXRlciUyMHBvdHxlbnwwfHx8fDE3NzAwMzYyMDR8MA&ixlib=rb-4.1.0&q=85", alt: "Woman with Water Pot", span: "col-span-1 row-span-2", title: "Daily Rituals" },
  { url: "https://images.unsplash.com/photo-1764606747581-fdfeb2b4613d?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1ODh8MHwxfHNlYXJjaHwyfHx2aWxsYWdlJTIwcG9uZCUyMGluZGlhJTIwc3RlcHMlMjBnaGF0fGVufDB8fHx8MTc3MDAzNjE4N3ww&ixlib=rb-4.1.0&q=85", alt: "Fishing Boats", span: "col-span-2 row-span-1", title: "Morning Catch" },
  { url: "https://images.unsplash.com/photo-1696371268924-5d1831abea74?crop=entropy&cs=srgb&fm=jpg&ixid=M3w4NjA1NzB8MHwxfHNlYXJjaHwyfHx3YXRlciUyMGxpbHklMjBwb25kJTIwZGFyayUyMG1vb2R5fGVufDB8fHx8MTc3MDAzNjE2NXww&ixlib=rb-4.1.0&q=85", alt: "Floating Leaves Texture", span: "col-span-1 row-span-1", title: "Floating Dreams" }
];

export const GallerySection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="gallery" ref={ref} className="section-spacing bg-[#0f172a]/30" data-testid="gallery-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#2dd4bf] mb-4 block">Visual Journey</span>
          <h2 className="text-4xl sm:text-5xl font-medium" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="gallery-title">
            Gallery of <span className="text-[#e07a5f]">Waters</span>
          </h2>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? "visible" : "hidden"} className="bento-grid">
          {GALLERY_IMAGES.map((image, index) => (
            <motion.div key={index} variants={fadeInUp} transition={{ duration: 0.6 }} className={`bento-item ${image.span}`} data-testid={`gallery-item-${index}`}>
              <img src={image.url} alt={image.alt} loading="lazy" />
              <div className="overlay" />
              <div className="content">
                <h4 className="text-white font-medium text-lg" style={{ fontFamily: 'Playfair Display, serif' }}>{image.title}</h4>
                <p className="text-[#94a3b8] text-sm mt-1">{image.alt}</p>
              </div>
            </motion.div>
          ))}
        </motion.div>

        <motion.div initial={{ opacity: 0 }} animate={isInView ? { opacity: 1 } : {}} transition={{ delay: 0.8 }} className="text-center mt-12">
          <button className="btn-secondary" data-testid="gallery-view-all-btn">View All Photos</button>
        </motion.div>
      </div>
    </section>
  );
};
