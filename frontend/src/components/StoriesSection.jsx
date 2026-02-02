import { motion, useInView } from "framer-motion";
import { ChevronRight } from "lucide-react";
import { useRef } from "react";

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0 }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const STORIES = [
  { id: 1, title: "The Sacred Waters of Kalighat", excerpt: "Exploring the spiritual significance of temple ponds in Bengali culture and their role in daily rituals.", category: "Heritage", readTime: "5 min read", image: "https://images.unsplash.com/photo-1674976177842-efbd63e3f6ed?crop=entropy&cs=srgb&fm=jpg&q=85&w=400" },
  { id: 2, title: "Monsoon Melodies", excerpt: "How the arrival of monsoon transforms Bengal's pukurs into symphonies of life and renewal.", category: "Nature", readTime: "4 min read", image: "https://images.unsplash.com/photo-1711611379879-7577b2d82181?crop=entropy&cs=srgb&fm=jpg&q=85&w=400" },
  { id: 3, title: "Fisherfolk Tales", excerpt: "Stories from the communities whose lives are intertwined with Bengal's ponds for generations.", category: "Community", readTime: "6 min read", image: "https://images.unsplash.com/photo-1596787474386-791461ec4bba?crop=entropy&cs=srgb&fm=jpg&q=85&w=400" }
];

export const StoriesSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="stories" ref={ref} className="section-spacing bg-[#0f172a]/30" data-testid="stories-section">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex flex-col md:flex-row md:items-end justify-between mb-12"
        >
          <div>
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#2dd4bf] mb-4 block">Featured Stories</span>
            <h2 className="text-4xl sm:text-5xl font-medium" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="stories-title">
              Tales from the <span className="text-[#e07a5f]">Waters</span>
            </h2>
          </div>
          <button className="btn-secondary mt-6 md:mt-0" data-testid="stories-view-all-btn">All Stories</button>
        </motion.div>

        <motion.div variants={staggerContainer} initial="hidden" animate={isInView ? "visible" : "hidden"} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {STORIES.map((story, index) => (
            <motion.article key={story.id} variants={fadeInUp} transition={{ duration: 0.6 }} className="group solid-card overflow-hidden cursor-pointer" data-testid={`story-card-${index}`}>
              <div className="aspect-[16/10] overflow-hidden">
                <img src={story.image} alt={story.title} className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105" />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-3 mb-4">
                  <span className="font-mono text-xs tracking-wider uppercase text-[#2dd4bf]">{story.category}</span>
                  <span className="w-1 h-1 rounded-full bg-[#64748b]" />
                  <span className="text-[#64748b] text-sm">{story.readTime}</span>
                </div>
                <h3 className="text-xl font-medium mb-3 text-white group-hover:text-[#e07a5f] transition-colors" style={{ fontFamily: 'Playfair Display, serif' }}>{story.title}</h3>
                <p className="text-[#94a3b8] text-sm leading-relaxed">{story.excerpt}</p>
                <div className="mt-4 flex items-center text-[#e07a5f] text-sm font-medium">
                  Read More <ChevronRight className="w-4 h-4 ml-1 transition-transform group-hover:translate-x-1" />
                </div>
              </div>
            </motion.article>
          ))}
        </motion.div>
      </div>
    </section>
  );
};
