"use client";

import { motion } from "framer-motion";
import { Quote } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Sudhanshu completely revolutionized our internal meeting scheduling. The autonomous agent he built saved us hundreds of hours.",
    author: "Enterprise Client",
    role: "Director of Operations"
  },
  {
    id: 2,
    quote: "The CI/CD pipeline he architected is flawless. Zero downtime deployments are now our standard. A true cloud expert.",
    author: "MNC Engineering Lead",
    role: "VP of Engineering"
  },
  {
    id: 3,
    quote: "Edusync's infrastructure handles our massive data loads effortlessly. Sudhanshu builds systems that are truly scalable from day one.",
    author: "Startup Partner",
    role: "Co-Founder"
  }
];

export function TestimonialSection() {
  return (
    <section className="py-32 bg-[#0A0A0A] relative overflow-hidden">
      <div className="container mx-auto px-4 md:px-8 relative z-10">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-20"
        >
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-[#121212] border border-[#262626] rounded-full shadow-sm mb-6">
            <span className="w-2 h-2 rounded-full bg-tech-orange animate-pulse" />
            <span className="text-sm font-mono font-medium text-gray-400">CLIENT VERIFIED</span>
          </div>
          <h2 className="text-4xl md:text-5xl font-heading font-black text-white mb-4 tracking-tight">
            System <span className="text-tech-orange">Validation</span>
          </h2>
          <p className="text-gray-400 text-lg max-w-2xl mx-auto">
            Feedback from enterprise clients, MNC engineering leads, and startup partners.
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-6xl mx-auto">
          {TESTIMONIALS.map((testimonial, idx) => (
            <motion.div
              key={testimonial.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.2 }}
              className="bg-[#121212] border border-[#262626] p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-shadow relative"
            >
              <Quote className="absolute top-8 right-8 w-12 h-12 text-[#262626]" />
              
              <div className="flex gap-1 mb-6 text-tech-orange">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 fill-current" viewBox="0 0 24 24">
                    <path d="M12 17.27L18.18 21l-1.64-7.03L22 9.24l-7.19-.61L12 2 9.19 8.63 2 9.24l5.46 4.73L5.82 21z" />
                  </svg>
                ))}
              </div>

              <p className="text-gray-300 text-lg leading-relaxed mb-8 relative z-10 font-medium">
                "{testimonial.quote}"
              </p>

              <div className="border-t border-[#262626] pt-6 mt-auto">
                <p className="font-bold text-white">{testimonial.author}</p>
                <p className="text-sm text-gray-500 font-mono mt-1">{testimonial.role}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
