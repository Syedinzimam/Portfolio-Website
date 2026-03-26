import { motion } from "framer-motion";
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";
import collageImg from "@/assets/gallery/collage.jpeg";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

const galleryItems: GalleryItem[] = [
  { src: collageImg, alt: "Wildlife and nature collage from fieldwork", caption: "Citizen science & volunteer fieldwork — butterflies, birds, reptiles, flora, and landscapes from national parks across Pakistan" },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function GallerySection() {
  const [viewing, setViewing] = useState<GalleryItem | null>(null);

  return (
    <section id="gallery" className="py-24 md:py-32 bg-ivory">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.2 }}
          transition={{ staggerChildren: 0.1 }}
        >
          <motion.div variants={fadeUp} transition={{ duration: 0.6 }} className="mb-12">
            <h2 className="font-display text-3xl md:text-4xl text-ink font-semibold text-balance">Gallery</h2>
            <p className="text-stone font-body mt-2 text-lg">
              Moments from national parks, fieldwork, and learning experiences
            </p>
          </motion.div>

          {galleryItems.length === 0 ? (
            <motion.p variants={fadeUp} transition={{ duration: 0.5 }} className="text-ink/60 font-body italic">
              Photos coming soon — tours, fieldwork, and events from across Pakistan.
            </motion.p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
              {galleryItems.map((item, i) => (
                <motion.button
                  key={i}
                  variants={fadeUp}
                  transition={{ duration: 0.4, delay: i * 0.05 }}
                  onClick={() => setViewing(item)}
                  className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-forest/8 hover:shadow-lg hover:shadow-forest/10 transition-shadow duration-300"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    loading="lazy"
                  />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors duration-300 flex items-center justify-center">
                    <ZoomIn size={24} className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                    <p className="text-cream text-xs font-body truncate">{item.caption}</p>
                  </div>
                </motion.button>
              ))}
            </div>
          )}
        </motion.div>
      </div>

      {/* Lightbox */}
      {viewing && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-ink/80 backdrop-blur-sm p-4" onClick={() => setViewing(null)}>
          <div className="relative max-w-4xl w-full" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setViewing(null)} className="absolute -top-10 right-0 text-cream hover:text-white transition-colors">
              <X size={24} />
            </button>
            <img src={viewing.src} alt={viewing.alt} className="w-full rounded-lg shadow-2xl" />
            <p className="text-cream/90 text-sm font-body mt-3 text-center">{viewing.caption}</p>
          </div>
        </div>
      )}
    </section>
  );
}
