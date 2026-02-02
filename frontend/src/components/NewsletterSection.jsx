import { motion, useInView } from "framer-motion";
import { Waves } from "lucide-react";
import { useRef, useState } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

export const NewsletterSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });
  const [email, setEmail] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();
    alert(`Thank you for subscribing with: ${email}`);
    setEmail("");
  };

  return (
    <section ref={ref} className="section-spacing" data-testid="newsletter-section">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="glass-card-strong p-10 md:p-16 text-center"
        >
          <Waves className="w-12 h-12 text-[#2dd4bf] mx-auto mb-6" />
          <h2 className="text-3xl sm:text-4xl font-medium mb-4" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="newsletter-title">
            Stay Connected to the <span className="text-[#e07a5f]">Waters</span>
          </h2>
          <p className="text-[#94a3b8] mb-10 max-w-xl mx-auto">
            Subscribe to our newsletter for stories, photographs, and updates about Bengal's pukurs.
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-4 max-w-md mx-auto">
            <Input
              type="email"
              placeholder="Enter your email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="bg-[#1e293b] border-[#1e293b] text-white placeholder:text-[#64748b] focus:border-[#2dd4bf] flex-1"
              required
              data-testid="newsletter-email-input"
            />
            <Button type="submit" className="btn-primary whitespace-nowrap" data-testid="newsletter-submit-btn">Subscribe</Button>
          </form>

          <p className="text-[#64748b] text-xs mt-6">We respect your privacy. Unsubscribe anytime.</p>
        </motion.div>
      </div>
    </section>
  );
};
