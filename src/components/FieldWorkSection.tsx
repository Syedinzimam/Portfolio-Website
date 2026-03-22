import { motion } from "framer-motion";
import { ExternalLink, Bug, Bird, Globe } from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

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
          {/* Left — decorative map area */}
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="flex items-center justify-center">
            <div className="relative w-full aspect-square max-w-sm rounded-2xl bg-cream border border-forest/10 flex items-center justify-center overflow-hidden">
              {/* Stylized map illustration placeholder */}
              <svg viewBox="0 0 200 200" className="w-3/4 h-3/4 text-forest/15">
                <path d="M30 140 Q50 100 70 120 Q90 80 110 100 Q130 60 150 90 Q170 70 180 80 L180 180 L20 180 Z" fill="currentColor" />
                <circle cx="80" cy="95" r="4" fill="hsl(var(--forest))" opacity="0.6" />
                <circle cx="120" cy="75" r="3" fill="hsl(var(--gold))" opacity="0.7" />
                <circle cx="55" cy="115" r="3" fill="hsl(var(--moss))" opacity="0.6" />
                <circle cx="145" cy="82" r="3.5" fill="hsl(var(--bark))" opacity="0.5" />
              </svg>
              <div className="absolute bottom-4 left-4 right-4 text-center">
                <span className="font-accent text-sm text-stone">Upper Chitral · Gilgit-Baltistan · Hindu Kush</span>
              </div>
            </div>
          </motion.div>

          {/* Right — content */}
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
                Regional Coordinator for Gilgit-Baltistan (Aug 2023–present). Contributing to systematic butterfly documentation across one of Pakistan's most biodiverse regions.
              </p>
            </div>

            {/* Website */}
            <div className="space-y-2">
              <div className="flex items-center gap-2 text-moss">
                <Globe size={18} />
                <h3 className="font-display text-lg font-semibold text-ink">Personal Wildlife Website</h3>
              </div>
              <a
                href="https://sites.google.com/view/syedinzimam-wildlife"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 text-sm text-forest hover:text-moss transition-colors font-body"
              >
                Visit Wildlife Site <ExternalLink size={13} />
              </a>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
