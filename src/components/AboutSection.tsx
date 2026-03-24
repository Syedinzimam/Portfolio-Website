import { motion } from "framer-motion";

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function AboutSection() {
  return (
    <section id="about" className="py-24 md:py-32 bg-ivory">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.1 }}
          className="grid md:grid-cols-5 gap-12 md:gap-16 items-start"
        >
          {/* Photo */}
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="md:col-span-2 flex justify-center">
            <div className="relative w-64 h-72 md:w-72 md:h-80 rounded-lg overflow-hidden border-2 border-forest/20 shadow-lg shadow-forest/5">
              <div className="w-full h-full bg-gradient-to-br from-moss/20 to-forest/10 flex items-center justify-center">
                <span className="font-display text-6xl text-forest/40">SIS</span>
              </div>
              {/* Botanical frame accent */}
              <div className="absolute -top-2 -left-2 w-8 h-8 border-t-2 border-l-2 border-forest/30 rounded-tl-md" />
              <div className="absolute -bottom-2 -right-2 w-8 h-8 border-b-2 border-r-2 border-forest/30 rounded-br-md" />
            </div>
          </motion.div>

          {/* Bio */}
          <motion.div variants={fadeUp} transition={{ duration: 0.6, delay: 0.15 }} className="md:col-span-3 space-y-6">
            <h2 className="font-display text-3xl md:text-4xl text-ink font-semibold text-balance leading-tight">
              About
            </h2>
            <div className="space-y-4 text-ink/85 font-body text-base leading-relaxed max-w-prose text-pretty">
              <p>
                I am a conservation biologist from Booni, Upper Chitral, Pakistan, one of the most biodiverse mountain regions on Earth. With a dual academic background in Forestry and Zoology, I bridge ecosystem-level and species-level thinking in ways few researchers can.
              </p>
              <p>
                Growing up alongside my father, a Range Wildlife Officer, I developed an intimate connection to the wildlife of the Hindu Kush-Himalaya. That connection has since evolved into rigorous scientific inquiry: from species distribution modelling and biodiversity analysis to citizen science and field documentation.
              </p>
              <p>
                My goal is to pursue an MS in wildlife conservation or ecology internationally, and return to Pakistan to build the conservation science infrastructure my homeland deserves.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
