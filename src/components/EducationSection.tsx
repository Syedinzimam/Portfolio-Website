import { motion } from "framer-motion";
import { useState } from "react";
import { ChevronDown, ExternalLink, Eye } from "lucide-react";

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
  { name: "Ecology in R", platform: "Udemy", link: "https://www.udemy.com/certificate/UC-1555c086-9426-4876-8a77-556075630bb5" },
  { name: "R for Researchers: From Basics to Advanced Analysis", platform: "Udemy", link: "https://www.udemy.com/certificate/UC-59732c7c-b798-4ced-856a-baa57acdb25e" },
  { name: "R Programming Fundamentals", platform: "StanfordOnline/edX", link: null },
  { name: "Introduction to Statistics", platform: "Stanford/Coursera", link: "https://www.coursera.org/account/accomplishments/verify/EZB25CV6LLAO" },
  { name: "Understanding Research Methods", platform: "SOAS/Coursera", link: "https://coursera.org/verify/UAH79TF5CYOD" },
  { name: "Introduction to Microsoft Excel", platform: "Coursera", link: "https://coursera.org/verify/UWLP6SISILPM", pdf: "/certificates/excel-coursera.pdf" },
  { name: "Learn Microsoft Excel: From Zero to Hero", platform: "Udemy", link: "https://www.udemy.com/certificate/UC-61317f9f-c813-4542-b9c2-a521021c7a77" },
  { name: "Wildlife Conservation & Ecosystems", platform: "Alison", link: "https://alison.com/certification/check/07ac395d8a" },
  { name: "Introduction to Ornithology", platform: "Alison", link: "https://alison.com/certification/check/89d22fa6d9" },
  { name: "Wildlife Tracking & Monitoring", platform: "Alison", link: "https://alison.com/certification/check/e13888f9ee" },
  { name: "Introduction to Wildlife Conservation", platform: "Alison", link: "https://alison.com/certification/check/$2y$10$R8XLJSe7XQvxTBU9nGBa.Fxx2G7HQIRJYP2RuuK5HQgwDrtGeQgC" },
  { name: "Climate Champion", platform: "UN CC:Learn", link: null, pdf: "/certificates/climate-champion.pdf" },
  { name: "Migration", platform: "Open University", link: "https://www.open.edu/openlearn/profiles/zs225398/achievements" },
  { name: "Word 2019 Beginner", platform: "Kaya", link: "https://kayaconnect.org/pluginfile.php/1/tool_certificate/issues/1774339131/0267519280SA" },
  { name: "Typing Beginner Assessment", platform: "Typing.com", link: "https://www.typing.com/student/verify#375149494-170764438" },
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
                  cert.link ? (
                    <a
                      key={cert.name}
                      href={cert.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cream text-ink/75 text-xs font-body rounded-full border border-forest/8 hover:border-forest/25 hover:text-forest transition-colors"
                    >
                      {cert.name} ({cert.platform})
                      <ExternalLink size={10} />
                    </a>
                  ) : (
                    <span
                      key={cert.name}
                      className="px-3 py-1.5 bg-cream text-ink/75 text-xs font-body rounded-full border border-forest/8"
                    >
                      {cert.name} ({cert.platform})
                    </span>
                  )
                ))}
              </motion.div>
            )}
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
