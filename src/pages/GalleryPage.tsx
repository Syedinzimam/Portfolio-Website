import { useState, useEffect, useRef } from "react";
import { motion } from "framer-motion";
import { X, ZoomIn, ArrowLeft } from "lucide-react";
import { Link, useSearchParams } from "react-router-dom";
import { galleryItems, type GalleryItem } from "@/data/galleryData";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function GalleryPage() {
  const [viewing, setViewing] = useState<GalleryItem | null>(null);
  const [searchParams] = useSearchParams();
  const itemRefs = useRef<(HTMLDivElement | null)[]>([]);

  useEffect(() => {
    document.title = "Field Gallery | Syed Inzimam Ali Shah - Wildlife Photography Chitral";
    const desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute("content", `Field photography gallery from Chitral and the Hindu Kush-Himalaya: ${galleryItems.length} images documenting biodiversity, wildlife, and conservation work by Syed Inzimam Ali Shah.`);
    const canonical = document.querySelector('link[rel="canonical"]');
    if (canonical) canonical.setAttribute("href", "https://syedinzimam.com/gallery");
  }, []);

  useEffect(() => {
    const startIndex = parseInt(searchParams.get("start") || "1", 10) - 1;
    if (startIndex > 0 && itemRefs.current[startIndex]) {
      setTimeout(() => {
        itemRefs.current[startIndex]?.scrollIntoView({ behavior: "instant", block: "start" });
      }, 100);
    } else {
      window.scrollTo(0, 0);
    }
  }, [searchParams]);

  return (
    <div className="min-h-screen bg-cream">
      <Navigation />
      <section className="pt-28 pb-24 md:pt-36 md:pb-32 bg-ivory">
        <div className="container max-w-5xl mx-auto px-4 md:px-8">
          <div className="flex items-center gap-3 mb-8">
            <Link to="/#gallery" className="text-forest hover:text-moss transition-colors">
              <ArrowLeft size={20} />
            </Link>
            <h1 className="font-display text-3xl md:text-4xl text-ink font-semibold">
              Full Gallery ({galleryItems.length} Photos)
            </h1>
          </div>
          <p className="text-stone font-body text-lg mb-12">
            Moments from national parks, fieldwork, and learning experiences
          </p>

          <div className="space-y-5">
            {galleryItems.map((item, i) => (
              <motion.div
                key={i}
                ref={(el) => { itemRefs.current[i] = el; }}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.1 }}
                variants={fadeUp}
                transition={{ duration: 0.4 }}
                className="group flex gap-4 md:gap-6 items-start bg-cream rounded-xl border border-forest/8 p-3 md:p-4 hover:shadow-md transition-shadow"
              >
                <button
                  type="button"
                  onClick={() => setViewing(item)}
                  className="relative w-28 h-22 md:w-40 md:h-32 flex-shrink-0 rounded-lg overflow-hidden cursor-zoom-in"
                >
                  <img
                    src={item.src}
                    alt={item.alt}
                    className="w-full h-full object-cover"
                    loading={i < 8 ? "eager" : "lazy"}
                    decoding="async"
                  />
                  <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors flex items-center justify-center">
                    <ZoomIn size={20} className="text-cream opacity-0 group-hover:opacity-100 transition-opacity drop-shadow-lg" />
                  </div>
                </button>
                <div className="min-w-0 py-1">
                  <div className="flex items-center gap-2 mb-1">
                    <span className="inline-flex items-center justify-center w-6 h-6 rounded-full bg-forest/10 text-forest text-xs font-semibold font-body flex-shrink-0">
                      {i + 1}
                    </span>
                    <h3 className="font-display text-sm md:text-base text-ink font-semibold leading-snug">
                      {item.caption}
                    </h3>
                  </div>
                  <p className="text-stone font-body text-xs md:text-sm mt-1 leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>
      <Footer />

      {/* Lightbox */}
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
    </div>
  );
}
