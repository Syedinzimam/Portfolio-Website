import { motion } from "framer-motion";
import { PenLine, ExternalLink } from "lucide-react";

const posts = [
  {
    title: "Why Chitral Needs Its Own Biodiversity Database",
    excerpt: "I explore how the lack of centralized species data in Upper Chitral hinders conservation planning, and what we can do about it.",
    date: "Coming Soon",
  },
  {
    title: "Lessons from 226 iNaturalist Observations",
    excerpt: "What I learned documenting 156 species as a citizen scientist in one of the most remote corners of Pakistan.",
    date: "Coming Soon",
  },
  {
    title: "Camera Traps and Missing Snow Leopards",
    excerpt: "Reflecting on 2,282+ trap-nights in Chitral Gol and what zero detections since 2012 really mean for conservation.",
    date: "Coming Soon",
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function BlogSection() {
  return (
    <section id="blog" className="py-24 md:py-32 bg-cream">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-ink font-semibold text-balance">Blogs</h2>
            <p className="text-stone font-body mt-2 text-lg">Thoughts on conservation, fieldwork, and wildlife science</p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-6">
            {posts.map((post, i) => (
              <motion.article
                key={i}
                variants={fadeUp}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                className="bg-ivory border border-forest/8 rounded-lg p-6 flex flex-col hover:shadow-lg hover:shadow-forest/5 transition-shadow duration-300"
              >
                <div className="flex items-center gap-2 text-forest mb-3">
                  <PenLine size={16} />
                  <span className="font-mono-data text-xs text-moss">{post.date}</span>
                </div>
                <h3 className="font-display text-lg font-semibold text-ink mb-2 leading-snug">{post.title}</h3>
                <p className="text-sm text-ink/75 font-body leading-relaxed flex-1">{post.excerpt}</p>
              </motion.article>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
