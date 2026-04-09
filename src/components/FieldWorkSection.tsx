import { motion } from "framer-motion";
import { ExternalLink, Bug, Bird } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const speciesPhotos = [
  { src: "/fieldwork/species-01.jpg", alt: "Bird of prey – field observation", label: "Raptor" },
  { src: "/fieldwork/species-02.jpg", alt: "Hottentotta alticola scorpion", label: "Hottentotta alticola" },
  { src: "/fieldwork/species-03.jpg", alt: "Chitral inky skipper butterfly", label: "Chitral Inky Skipper" },
  { src: "/fieldwork/species-04.jpg", alt: "Small mammal field observation", label: "Small Mammal" },
  { src: "/fieldwork/species-05.jpg", alt: "Chitral gecko on rock", label: "Chitral Gecko" },
  { src: "/fieldwork/species-06.jpg", alt: "Alpine plant species among rocks", label: "Alpine Flora" },
];

export default function FieldWorkSection() {
  return (
    <section id="fieldwork" className="py-24 md:py-32 bg-ivory">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.12 }}
          className="grid md:grid-cols-2 gap-12 md:gap-16"
        >
          {/* Left – 2×3 species photo grid */}
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="flex items-center justify-center">
            <div className="grid grid-cols-2 gap-2 w-full max-w-sm">
              {speciesPhotos.map((photo, i) => (
                <motion.div
                  key={i}
                  variants={fadeUp}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                  className="group relative aspect-square rounded-lg overflow-hidden border border-forest/10"
                >
                  <img
                    src={photo.src}
                    alt={photo.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-ink/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  <span className="absolute bottom-1.5 left-2 right-2 text-[10px] font-mono-data text-ivory opacity-0 group-hover:opacity-100 transition-opacity duration-300 truncate">
                    {photo.label}
                  </span>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Right content */}
          <motion.div variants={fadeUp} transition={{ duration: 0.6, delay: 0.1 }} className="space-y-8">
            <div>
              <h2 className="font-display text-3xl md:text-4xl text-ink font-semibold text-balance mb-2">
                Field Documentation & Citizen Science
              </h2>
            </div>

            {/* iNaturalist */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-forest">
                <Bug size={18} />
                <h3 className="font-display text-lg font-semibold text-ink">iNaturalist Profile</h3>
              </div>
              <p className="text-sm text-ink/80 font-body">
                Username: <span className="font-mono-data text-forest">syed_inzimam</span>
              </p>
              <p className="font-mono-data text-xs text-moss">226 observations · 156 species</p>
              <p className="text-sm text-ink/75 font-body">
                Notable firsts: <span className="font-accent text-bark">Hottentotta alticola</span> scorpion, Chitral gecko, Chitral inky skipper butterfly
              </p>

              <a
                href="https://www.inaturalist.org/people/syed_inzimam"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-forest hover:text-moss transition-colors font-body"
              >
                View iNaturalist Profile <ExternalLink size={13} />
              </a>
            </div>

            {/* Pakistan Butterfly Society */}
            <div className="space-y-3">
              <div className="flex items-center gap-2 text-gold">
                <Bird size={18} />
                <h3 className="font-display text-lg font-semibold text-ink">Pakistan Butterfly Society</h3>
              </div>
              <p className="text-sm text-ink/80 font-body">
                I serve as Regional Coordinator for Gilgit-Baltistan (Aug 2023 to present), contributing to systematic butterfly documentation across one of Pakistan's most biodiverse regions.
              </p>
              <a
                href="https://pakbutterflysociety.com"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-forest hover:text-moss transition-colors font-body"
              >
                Visit Pakistan Butterfly Society <ExternalLink size={13} />
              </a>
            </div>

          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
