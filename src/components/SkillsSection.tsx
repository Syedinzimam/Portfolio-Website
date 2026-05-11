"use client";

import { motion } from "framer-motion";

const skillGroups = [
  {
    label: "Programming & Data",
    skills: ["R Programming", "R Markdown", "ggplot2", "MaxEnt", "Statistical Analysis", "Data Visualization", "GitHub"],
  },
  {
    label: "Field Skills",
    skills: ["Wildlife Identification", "Biodiversity Surveys", "Species Monitoring", "Field Documentation", "Camera Trapping", "Butterfly Surveys"],
  },
  {
    label: "Research Methods",
    skills: ["Scientific Writing", "Research Methodology", "Literature Review", "SDM Modelling", "Conservation Planning"],
  },
  {
    label: "Software",
    skills: ["RStudio", "MS Office", "Excel", "iNaturalist", "GIS (basic)"],
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function SkillsSection() {
  return (
    <section id="skills" className="py-24 md:py-32 bg-cream">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="font-display text-3xl md:text-4xl text-ink font-semibold mb-12 text-balance">
            Skills & Tools
          </motion.h2>

          <div className="grid md:grid-cols-2 gap-8">
            {skillGroups.map((group, gi) => (
              <motion.div key={group.label} variants={fadeUp} transition={{ duration: 0.5, delay: gi * 0.08 }}>
                <h3 className="font-accent text-base text-bark mb-4">{group.label}</h3>
                <div className="flex flex-wrap gap-2">
                  {group.skills.map((skill) => (
                    <span
                      key={skill}
                      className="px-3 py-1.5 bg-ivory text-ink/80 text-sm font-body rounded-full border border-forest/10 hover:border-forest/25 hover:bg-forest/5 transition-all duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
