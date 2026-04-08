import { motion } from "framer-motion";
import profilePhoto from "@/assets/profile-photo.png";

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
                I am a conservation biologist from Chitral, Pakistan, one of the most biodiverse yet least-studied region. With a dual academic background in Forestry and Zoology, I bring both ecosystem-level and species-level understanding to conservation science.
              </p>
              <p>
                Growing up alongside my father, a Range Wildlife Officer, I developed an intimate connection to the wildlife of the Hindu Kush-Himalaya. That connection has since evolved into rigorous scientific work: biodiversity hotspot analysis, species distribution modelling, citizen science, and original field documentation in regions where baseline data barely exists.
              </p>
              <p>
                I actively seek opportunities in research, graduate programs, fellowships, and conservation projects where rigorous science meets real-world impact in regions like the Hindu Kush-Himalaya.
              </p>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
