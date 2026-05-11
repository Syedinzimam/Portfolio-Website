"use client";

import { motion } from "framer-motion";
import { Mail, Phone, Linkedin, Github, Leaf } from "lucide-react";

const contacts = [
  { icon: Mail, label: "inzimamsyed12@gmail.com", href: "mailto:inzimamsyed12@gmail.com" },
  { icon: Phone, label: "+92 348 984 4061", href: "tel:+923489844061" },
  { icon: Linkedin, label: "LinkedIn", href: "https://linkedin.com/in/syed-inzimam" },
  { icon: Github, label: "GitHub", href: "https://github.com/Syedinzimam" },
  { icon: Leaf, label: "iNaturalist", href: "https://inaturalist.org/people/syed_inzimam" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function ContactSection() {
  return (
    <section id="contact" className="py-24 md:py-32 bg-cream">
      <div className="container max-w-3xl mx-auto px-4 md:px-8 text-center">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="font-display text-3xl md:text-4xl text-ink font-semibold text-balance mb-4">
            Let's Build Conservation Science Together
          </motion.h2>
          <motion.p variants={fadeUp} transition={{ duration: 0.6 }} className="text-stone font-body max-w-lg mx-auto mb-12 text-pretty">
            I am currently seeking MS/graduate program opportunities in wildlife conservation, wildlife ecology, and conservation biology. I am also open to relevant positions in conservation research, field ecology, and biodiversity science. I welcome collaborations, research partnerships, and academic opportunities.
          </motion.p>

          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="flex flex-wrap justify-center gap-4">
            {contacts.map((c) => (
              <a
                key={c.label}
                href={c.href}
                target={c.href.startsWith("http") ? "_blank" : undefined}
                rel={c.href.startsWith("http") ? "noopener noreferrer" : undefined}
                className="flex items-center gap-2 px-5 py-3 bg-ivory rounded-lg border border-forest/10 text-sm text-ink/80 font-body hover:border-forest/25 hover:shadow-md hover:shadow-forest/5 transition-all duration-200 active:scale-[0.97]"
              >
                <c.icon size={16} className="text-forest" />
                {c.label}
              </a>
            ))}
          </motion.div>

          <motion.p variants={fadeUp} transition={{ duration: 0.6, delay: 0.3 }} className="text-xs text-stone mt-12 font-body">
            Based in Booni, Upper Chitral, Pakistan · Aspiring to serve global conservation science
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
}
