import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ExternalLink } from "lucide-react";

const timeline = [
  {
    year: "2025",
    title: "BS Zoology",
    institution: "Virtual University of Pakistan",
    details: "CGPA: 3.92/4.0 (HEC equivalent: 86.45%) · 102 credit hours + 34 via lateral entry · HEC-attested transcript · English medium",
  },
  {
    year: "2021",
    title: "BSc Forestry",
    institution: "Pakistan Forest Institute / University of Peshawar",
    details: "Score: 2441/3250, First Division · Foundation in ecosystem and forest ecology",
  },
  {
    year: "",
    title: "HSSC Pre-Medical",
    institution: "Pamir Public School, Chitral",
    details: "Grade A (74.8%)",
  },
  {
    year: "",
    title: "SSC Science",
    institution: "Orion School, Chitral",
    details: "Grade A+ (86.9%)",
  },
];

const certifications = [
  "Ecology in R (Udemy)",
  "R for Researchers (Udemy)",
  "Climate Champion (UN CC:Learn)",
  "Understanding Research Methods (SOAS/Coursera)",
  "Intro to Ornithology (Alison)",
  "Wildlife Conservation & Ecosystems (Alison)",
  "Wildlife Tracking & Monitoring (Alison)",
  "Introduction to Statistics (Stanford/Coursera)",
  "Migration (Open University)",
];

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function EducationSection() {
  const [certsOpen, setCertsOpen] = useState(false);

  return (
    <section id="education" className="py-24 md:py-32 bg-ivory">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.h2 variants={fadeUp} transition={{ duration: 0.6 }} className="font-display text-3xl md:text-4xl text-ink font-semibold mb-12 text-balance">
            Education & Credentials
          </motion.h2>

          {/* Timeline */}
          <div className="relative ml-4 md:ml-8 border-l-2 border-forest/20 space-y-8 mb-12">
            {timeline.map((item, i) => (
              <motion.div
                key={i}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.1 }}
                className="relative pl-8"
              >
                {/* Dot */}
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-cream border-2 border-forest" />
                {item.year && (
                  <span className="font-mono-data text-xs text-moss mb-1 block">{item.year}</span>
                )}
                <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="text-sm text-bark font-accent mb-1">{item.institution}</p>
                <p className="text-sm text-ink/70 font-body">{item.details}</p>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <button
              onClick={() => setCertsOpen(!certsOpen)}
              className="flex items-center gap-2 text-forest font-body text-sm hover:text-moss transition-colors active:scale-[0.97]"
            >
              Online Certifications
              <ChevronDown
                size={16}
                className={`transition-transform duration-300 ${certsOpen ? "rotate-180" : ""}`}
              />
            </button>
            {certsOpen && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                className="flex flex-wrap gap-2 mt-4"
              >
                {certifications.map((cert) => (
                  <span
                    key={cert}
                    className="px-3 py-1.5 bg-cream text-ink/75 text-xs font-body rounded-full border border-forest/8"
                  >
                    {cert}
                  </span>
                ))}
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
