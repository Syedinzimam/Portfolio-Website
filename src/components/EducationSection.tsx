import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { ExternalLink, Eye, X, FileText, GraduationCap } from "lucide-react";

const timeline = [
  {
    year: "2025",
    title: "BS Zoology",
    institution: "Virtual University of Pakistan",
    details: "CGPA: 3.92/4.0 (HEC equivalent: 86.45%) · 102 credit hours + 34 via lateral entry · English medium",
    degree: "/education/bs-degree.pdf",
    transcript: "/education/bs-transcript.pdf",
  },
  {
    year: "2021",
    title: "BSc Forestry",
    institution: "Pakistan Forest Institute / University of Peshawar",
    details: "Score: 2441/3250, First Division · Foundation in ecosystem and forest ecology",
    degree: "/education/bsc-degree.pdf",
    transcript: "/education/bsc-transcript.pdf",
  },
  {
    year: "",
    title: "HSSC Pre-Medical",
    institution: "Pamir Public School, Chitral",
    details: "Grade A (74.8%)",
    degree: "/education/hssc-certificate.pdf",
    transcript: "/education/hssc-transcript.pdf",
  },
  {
    year: "",
    title: "SSC Science",
    institution: "Orion School, Chitral",
    details: "Grade A+ (86.9%)",
    degree: "/education/ssc-certificate.pdf",
    transcript: "/education/ssc-transcript.pdf",
  },
];

const certifications = [
  { name: "Ecology in R", platform: "Udemy", link: "https://www.udemy.com/certificate/UC-1555c086-9426-4876-8a77-556075630bb5", certImg: "/certificates/ecology-r-udemy.jpg" },
  { name: "R for Researchers: From Basics to Advanced Analysis", platform: "Udemy", link: "https://www.udemy.com/certificate/UC-59732c7c-b798-4ced-856a-baa57acdb25e", certImg: "/certificates/r-researchers-udemy.jpg" },
  { name: "R Programming Fundamentals", platform: "StanfordOnline/edX", link: null },
  { name: "Introduction to Statistics", platform: "Stanford/Coursera", link: "https://www.coursera.org/account/accomplishments/verify/EZB25CV6LLAO", certImg: "/certificates/statistics-coursera.jpg" },
  { name: "Understanding Research Methods", platform: "SOAS/Coursera", link: "https://coursera.org/verify/UAH79TF5CYOD", certImg: "/certificates/research-methods-coursera.jpg" },
  { name: "Introduction to Microsoft Excel", platform: "Coursera", link: "https://coursera.org/verify/UWLP6SISILPM", certImg: "/certificates/excel-coursera.jpg" },
  { name: "Learn Microsoft Excel: From Zero to Hero", platform: "Udemy", link: "https://www.udemy.com/certificate/UC-61317f9f-c813-4542-b9c2-a521021c7a77", certImg: "/certificates/excel-udemy.jpg" },
  { name: "Wildlife Conservation & Ecosystems", platform: "Alison", link: "https://alison.com/certification/check/07ac395d8a", certImg: "/certificates/wildlife-conservation-ecosystems.jpg" },
  { name: "Introduction to Ornithology", platform: "Alison", link: "https://alison.com/certification/check/89d22fa6d9", certImg: "/certificates/ornithology-alison.jpg" },
  { name: "Wildlife Tracking & Monitoring", platform: "Alison", link: "https://alison.com/certification/check/e13888f9ee", certImg: "/certificates/wildlife-tracking.jpg" },
  { name: "Introduction to Wildlife Conservation", platform: "Alison", link: "https://alison.com/certification/check/$2y$10$R8XLJSe7XQvxTBU9nGBa.Fxx2G7HQIRJYP2RuuK5HQgwDrtGeQgC", certImg: "/certificates/wildlife-conservation-intro.jpg" },
  { name: "Climate Champion", platform: "UN CC:Learn", link: null, certImg: "/certificates/climate-champion.jpg" },
  { name: "Migration", platform: "Open University", link: "https://www.open.edu/openlearn/profiles/zs225398/achievements", certImg: "/certificates/migration.jpg" },
  { name: "Word 2019 Beginner", platform: "Kaya", link: "https://kayaconnect.org/pluginfile.php/1/tool_certificate/issues/1774339131/0267519280SA", certImg: "/certificates/word-kaya.jpg" },
  { name: "Typing Beginner Assessment", platform: "Typing.com", link: "https://www.typing.com/student/verify#375149494-170764438", certImg: "/certificates/typing.jpg" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function EducationSection() {
  const [viewingCert, setViewingCert] = useState<string | null>(null);
  const [viewingPdf, setViewingPdf] = useState<string | null>(null);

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
                <div className="absolute -left-[9px] top-1.5 w-4 h-4 rounded-full bg-cream border-2 border-forest" />
                {item.year && (
                  <span className="font-mono-data text-xs text-moss mb-1 block">{item.year}</span>
                )}
                <h3 className="font-display text-lg font-semibold text-ink">{item.title}</h3>
                <p className="text-sm text-bark font-accent mb-1">{item.institution}</p>
                <p className="text-sm text-ink/70 font-body">{item.details}</p>
                <div className="flex gap-2 mt-2">
                  <button
                    onClick={() => setViewingPdf(item.degree)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-body rounded-full border border-forest/20 bg-cream text-forest hover:bg-forest hover:text-cream transition-colors"
                  >
                    <GraduationCap size={12} />
                    View {item.title.startsWith("BS") ? "Degree" : "Certificate"}
                  </button>
                  <button
                    onClick={() => setViewingPdf(item.transcript)}
                    className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-body rounded-full border border-forest/20 bg-cream text-forest hover:bg-forest hover:text-cream transition-colors"
                  >
                    <FileText size={12} />
                    View Transcript
                  </button>
                </div>
              </motion.div>
            ))}
          </div>

          {/* Certifications */}
          <motion.div variants={fadeUp} transition={{ duration: 0.5 }}>
            <h3 className="font-display text-lg font-semibold text-ink mb-4">Online Certifications</h3>
            <div className="flex flex-wrap gap-2">
              {certifications.map((cert) => (
                <span key={cert.name} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cream text-ink/75 text-xs font-body rounded-full border border-forest/8">
                  {cert.name} ({cert.platform})
                  {cert.link && (
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="hover:text-forest transition-colors" title="Verify">
                      <ExternalLink size={10} />
                    </a>
                  )}
                  {cert.certImg && (
                    <button onClick={() => setViewingCert(cert.certImg!)} className="hover:text-forest transition-colors" title="View Certificate">
                      <Eye size={10} />
                    </button>
                  )}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Certificate Image Modal */}
      {viewingCert && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-ink/70 backdrop-blur-sm p-4 md:p-8" onClick={() => setViewingCert(null)}>
          <div className="relative max-w-4xl w-full mx-auto my-4" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setViewingCert(null)} className="sticky top-0 float-right text-cream hover:text-white transition-colors z-10 bg-ink/50 rounded-full p-1.5">
              <X size={22} />
            </button>
            <img src={viewingCert} alt="Certificate" className="w-full rounded-lg shadow-2xl" />
          </div>
        </div>
      )}

      {/* PDF Viewer Modal */}
      <AnimatePresence>
        {viewingPdf && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4 md:p-8"
            onClick={() => setViewingPdf(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl h-[85vh] bg-cream rounded-lg shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setViewingPdf(null)}
                className="absolute top-3 right-3 z-10 text-ink/70 hover:text-ink transition-colors bg-cream/90 rounded-full p-1.5 shadow"
              >
                <X size={20} />
              </button>
              <iframe
                src={viewingPdf}
                className="w-full h-full"
                title="Document Viewer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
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
            <h3 className="font-display text-lg font-semibold text-ink mb-4">Online Certifications</h3>
            <div className="flex flex-wrap gap-2">
              {certifications.map((cert) => (
                <span key={cert.name} className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-cream text-ink/75 text-xs font-body rounded-full border border-forest/8">
                  {cert.name} ({cert.platform})
                  {cert.link && (
                    <a href={cert.link} target="_blank" rel="noopener noreferrer" className="hover:text-forest transition-colors" title="Verify">
                      <ExternalLink size={10} />
                    </a>
                  )}
                  {cert.certImg && (
                    <button onClick={() => setViewingCert(cert.certImg!)} className="hover:text-forest transition-colors" title="View Certificate">
                      <Eye size={10} />
                    </button>
                  )}
                </span>
              ))}
            </div>
          </motion.div>
        </motion.div>
      </div>

      {/* Certificate Image Modal */}
      {viewingCert && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-ink/70 backdrop-blur-sm p-4 md:p-8" onClick={() => setViewingCert(null)}>
          <div className="relative max-w-4xl w-full mx-auto my-4" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setViewingCert(null)} className="sticky top-0 float-right text-cream hover:text-white transition-colors z-10 bg-ink/50 rounded-full p-1.5">
              <X size={22} />
            </button>
            <img src={viewingCert} alt="Certificate" className="w-full rounded-lg shadow-2xl" />
          </div>
        </div>
      )}

      {/* PDF Viewer Modal */}
      <AnimatePresence>
        {viewingPdf && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4 md:p-8"
            onClick={() => setViewingPdf(null)}
          >
            <motion.div
              initial={{ scale: 0.9, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.9, opacity: 0 }}
              className="relative w-full max-w-5xl h-[85vh] bg-cream rounded-lg shadow-2xl overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setViewingPdf(null)}
                className="absolute top-3 right-3 z-10 text-ink/70 hover:text-ink transition-colors bg-cream/90 rounded-full p-1.5 shadow"
              >
                <X size={20} />
              </button>
              <iframe
                src={viewingPdf}
                className="w-full h-full"
                title="Document Viewer"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
