import { motion, useInView } from "framer-motion";
import { Mail, MapPin, Phone } from "lucide-react";
import { useRef } from "react";
import { Input } from "@/components/ui/input";
import { Button } from "@/components/ui/button";

const contactInfo = [
  { icon: <Mail className="w-5 h-5" />, label: "Email", value: "hello@pukur.com" },
  { icon: <MapPin className="w-5 h-5" />, label: "Location", value: "Kolkata, West Bengal" },
  { icon: <Phone className="w-5 h-5" />, label: "Phone", value: "+91 98765 43210" }
];

export const ContactSection = () => {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-100px" });

  return (
    <section id="contact" ref={ref} className="section-spacing bg-[#0f172a]/30" data-testid="contact-section">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-2 gap-16">
          <motion.div initial={{ opacity: 0, x: -30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
            <span className="font-mono text-xs tracking-[0.3em] uppercase text-[#2dd4bf] mb-4 block">Get in Touch</span>
            <h2 className="text-4xl sm:text-5xl font-medium mb-6" style={{ fontFamily: 'Playfair Display, serif' }} data-testid="contact-title">
              Let's <span className="text-[#e07a5f]">Connect</span>
            </h2>
            <p className="text-[#94a3b8] text-lg mb-10">Have a story to share about a pukur? We'd love to hear from you.</p>

            <div className="space-y-6">
              {contactInfo.map((item, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.5, delay: 0.3 + index * 0.1 }}
                  className="flex items-center gap-4"
                  data-testid={`contact-info-${index}`}
                >
                  <div className="w-12 h-12 rounded-full bg-[#1e293b] flex items-center justify-center text-[#2dd4bf]">{item.icon}</div>
                  <div>
                    <div className="text-[#64748b] text-sm">{item.label}</div>
                    <div className="text-white font-medium">{item.value}</div>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          <motion.div initial={{ opacity: 0, x: 30 }} animate={isInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }}>
            <form className="solid-card p-8" data-testid="contact-form">
              <div className="space-y-6">
                <div>
                  <label className="text-[#94a3b8] text-sm mb-2 block">Name</label>
                  <Input type="text" placeholder="Your name" className="bg-[#1e293b] border-[#1e293b] text-white placeholder:text-[#64748b] focus:border-[#2dd4bf]" data-testid="contact-name-input" />
                </div>
                <div>
                  <label className="text-[#94a3b8] text-sm mb-2 block">Email</label>
                  <Input type="email" placeholder="your@email.com" className="bg-[#1e293b] border-[#1e293b] text-white placeholder:text-[#64748b] focus:border-[#2dd4bf]" data-testid="contact-email-input" />
                </div>
                <div>
                  <label className="text-[#94a3b8] text-sm mb-2 block">Message</label>
                  <textarea rows={4} placeholder="Your message..." className="w-full rounded-lg bg-[#1e293b] border border-[#1e293b] text-white placeholder:text-[#64748b] focus:border-[#2dd4bf] focus:outline-none focus:ring-1 focus:ring-[#2dd4bf] p-3 resize-none" data-testid="contact-message-input" />
                </div>
                <Button type="submit" className="btn-primary w-full" data-testid="contact-submit-btn">Send Message</Button>
              </div>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
