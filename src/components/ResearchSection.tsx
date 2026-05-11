"use client";

import { motion } from "framer-motion";
import { ExternalLink } from "lucide-react";

interface Project {
  badge: string;
  badgeColor: string;
  title: string;
  description: string;
  metrics: string;
  tags: string[];
  github?: string;
  live?: string;
  liveLabel?: string;
  note?: string;
}

const projects: Project[] = [
  {
    badge: "Biodiversity Analysis",
    badgeColor: "bg-moss text-primary-foreground",
    title: "National Biodiversity Hotspot Analysis: Pakistan",
    description: "I conducted a comprehensive analysis of 5,902 biodiversity records spanning 846 species, identifying 12 priority hotspots with 13 original visualizations.",
    metrics: "5,902 records · 846 species · 12 hotspots",
    tags: ["R", "iNaturalist", "Data Visualization"],
    github: "https://github.com/Syedinzimam/pakistan_biodiversity_analysis",
  },
  {
    badge: "Species Distribution Modelling",
    badgeColor: "bg-forest text-primary-foreground",
    title: "Habitat Suitability Modelling of the Himalayan Ibex",
    description: "I built a MaxEnt-based species distribution model mapping 1.6 million km² of suitable habitat across 11 countries. The most statistically rigorous SDM for this species to date.",
    metrics: "Training AUC 0.977 · Testing AUC 0.960 · CV AUC 0.966±0.010",
    tags: ["R", "MaxEnt", "29 commits", "20 maps"],
    github: "https://github.com/Syedinzimam/SDM_Himalayan_Ibex",
  },
  {
    badge: "Lepidopterology",
    badgeColor: "bg-gold text-ink",
    title: "First Systematic Butterfly Inventory of Booni, Upper Chitral",
    description: "I conducted an 18-month original field study (Apr 2020 to Oct 2021) documenting 23 butterfly species across 5 families, the first systematic lepidopteran inventory for this region.",
    metrics: "23 species · 5 families · 18 months field data",
    tags: ["Field Research", "R Markdown", "Original Data"],
    github: "https://github.com/Syedinzimam/booni_butterfly_diversity",
    live: "https://syedinzimam.github.io/booni_butterfly_diversity/reports/05_final_report.html",
  },
  {
    badge: "Ornithology",
    badgeColor: "bg-bark text-primary-foreground",
    title: "Data-Driven Bird Conservation Assessment: Gilgit-Baltistan",
    description: "I performed the first comprehensive, data-driven bird conservation analysis for Gilgit-Baltistan: 17,685 observations, 441 species, 370 priority species, and 5 priority conservation areas.",
    metrics: "17,685 observations · 441 species · 5 priority areas",
    tags: ["R", "Conservation Planning", "eBird"],
    github: "https://github.com/Syedinzimam/gb_birds_conservation",
    live: "https://syedinzimam.github.io/gb_birds_conservation/reports/analysis_report.html",
  },
  {
    badge: "Apex Predator Ecology",
    badgeColor: "bg-stone text-snow",
    title: "Historical Presence, Contemporary Absence: Snow Leopard Habitat Abandonment in Chitral Gol National Park and Tooshi-Shasha Game Reserve",
    description: "I synthesized historical records, 2,282+ camera-trap nights (2011 to 2019), and regional climate data (1981 to 2021) to investigate why snow leopards vanished from CGNP-TSGR after 2012. My analysis links their absence to a 1.2 to 1.6°C temperature rise and 12 to 15% per-decade snow cover decline, suggesting climate-driven thermal habitat compression.",
    metrics: "2,282+ trap-nights · 1.2 to 1.6°C warming · 46 years staff testimony",
    tags: ["Camera Trapping", "Climate Change", "R", "Field Interviews", "Synthesis Paper"],
    note: "Research synthesis, not peer-reviewed. Independent research initiative.",
    live: "https://drive.google.com/file/d/1TRk5A29dQmHcJuAQioljpooBU8NIASZt/view?usp=drive_link",
    liveLabel: "Read Full Paper",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function ResearchSection() {
  return (
    <section id="research" className="py-24 md:py-32 bg-cream">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.15 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-ink font-semibold text-balance">Research Portfolio</h2>
            <p className="text-stone font-body mt-2 text-lg">My data-driven conservation science from the Hindu Kush-Himalaya</p>
          </motion.div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {projects.map((p, i) => (
              <motion.article
                key={i}
                variants={fadeUp}
                transition={{ duration: 0.6, delay: i * 0.08 }}
                className="bg-ivory border border-forest/8 rounded-lg p-6 flex flex-col hover:shadow-lg hover:shadow-forest/5 transition-shadow duration-300 group"
              >
                <span className={`inline-block self-start px-3 py-1 rounded-full text-xs font-body ${p.badgeColor} mb-4`}>
                  {p.badge}
                </span>
                <h3 className="font-display text-lg font-semibold text-ink mb-2 leading-snug">{p.title}</h3>
                <p className="text-sm text-ink/75 font-body mb-3 leading-relaxed flex-1">{p.description}</p>
                <p className="font-mono-data text-xs text-forest mb-3">{p.metrics}</p>
                {p.note && <p className="text-xs font-accent text-bark mb-3">{p.note}</p>}
                <div className="flex flex-wrap gap-1.5 mb-4">
                  {p.tags.map((tag) => (
                    <span key={tag} className="px-2 py-0.5 bg-cream text-stone text-xs font-body rounded">
                      {tag}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 mt-auto">
                  {p.github && (
                    <a
                      href={p.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-forest hover:text-moss transition-colors font-body"
                    >
                      View on GitHub <ExternalLink size={12} />
                    </a>
                  )}
                  {p.live && (
                    <a
                      href={p.live}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center gap-1.5 text-xs text-bark hover:text-gold transition-colors font-body"
                    >
                      {p.liveLabel || "Live Report"} <ExternalLink size={12} />
                    </a>
                  )}
                </div>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
