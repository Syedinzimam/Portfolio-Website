import { useState } from "react";
import { motion } from "framer-motion";
import { Plus, X, ZoomIn } from "lucide-react";
import { Link } from "react-router-dom";
import { galleryItems, type GalleryItem } from "@/data/galleryData";

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

const previewItems = galleryItems.slice(0, 5);

export default function GalleryPreview() {
  const [viewing, setViewing] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-ivory">
      <div className="container max-w-5xl mx-auto px-4 md:px-8">
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          transition={{ duration: 0.6 }}
          className="mb-10"
        >
          <h2 className="font-display text-3xl md:text-4xl text-ink font-semibold text-balance">Gallery</h2>
          <p className="text-stone font-body mt-2 text-lg">
            Moments from national parks, fieldwork, and learning experiences
          </p>
        </motion.div>

        <div className="space-y-4">
          {previewItems.map((item, i) => (
            <motion.div
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.2 }}
              variants={fadeUp}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="group flex gap-4 items-start bg-cream rounded-xl border border-forest/8 p-3 hover:shadow-md transition-shadow"
            >
              <button
                type="button"
                onClick={() => setViewing(item)}
                className="relative w-24 h-20 md:w-32 md:h-24 flex-shrink-0 rounded-lg overflow-hidden cursor-zoom-in"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="w-full h-full object-cover"
                  loading={i < 3 ? "eager" : "lazy"}
                  decoding="async"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors flex items-center justify-center">
                  <ZoomIn size={18} className="text-cream opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
                </div>
              </button>
              <div className="min-w-0">
                <h3 className="font-display text-sm md:text-base text-ink font-semibold leading-snug line-clamp-2">
                  {item.caption}
                </h3>
                <p className="text-stone font-body text-xs md:text-sm mt-1">
                  {item.description}
                </p>
              </div>
            </motion.div>
          ))}
        </div>

        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          transition={{ duration: 0.4 }}
          className="mt-8 flex justify-center"
        >
          <Link
            to="/gallery?start=5"
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-forest text-cream font-body text-sm font-medium hover:bg-moss transition-colors"
          >
            <Plus size={18} />
            View All {galleryItems.length} Photos
          </Link>
        </motion.div>
      </div>

      {viewing && (
        <div className="fixed inset-0 z-50 overflow-y-auto bg-ink/80 backdrop-blur-sm p-4 md:p-8" onClick={() => setViewing(null)}>
          <div className="relative max-w-4xl w-full mx-auto my-4" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setViewing(null)} className="sticky top-0 float-right z-10 bg-ink/50 rounded-full p-1.5 text-cream hover:text-white transition-colors">
              <X size={22} />
            </button>
            <img src={viewing.src} alt={viewing.alt} className="w-full rounded-lg shadow-2xl" />
            <p className="text-cream/90 text-sm font-body mt-3 text-center">{viewing.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
