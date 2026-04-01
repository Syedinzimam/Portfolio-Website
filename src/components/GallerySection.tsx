import { motion } from "framer-motion";
import { useState } from "react";
import { X, ZoomIn } from "lucide-react";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
}

const galleryItems: GalleryItem[] = [
  { src: "/gallery/photo-01.jpg", alt: "Group photo at Khunjerab Pass", caption: "B.Sc. Forestry Class Group Photo – Khunjerab Pass, Khunjerab National Park" },
  { src: "/gallery/photo-02.jpg", alt: "Gradient measurement during road survey", caption: "Practical Training – Gradient Measurement during Road Survey, Shinkiari (Mansehra, KPK)" },
  { src: "/gallery/photo-03.jpg", alt: "Kalasha Valley visit", caption: "Visit to Kalasha Valley, Bhumboret – Chitral" },
  { src: "/gallery/photo-04.jpg", alt: "Field tour photo", caption: "Field Tour – PFI Academic Journey" },
  { src: "/gallery/photo-05.jpg", alt: "Himalayan Ibex statue and Naran alpine pasture", caption: "With a Himalayan Ibex Statue – Phandar Valley, Ghizer & Group Photo at Alpine Pasture, Naran" },
  { src: "/gallery/photo-06.jpg", alt: "Lecture at AKRSP Office Gilgit", caption: "Lecture at AKRSP Office – Gilgit (Hill Tour)" },
  { src: "/gallery/photo-07.jpg", alt: "En route to Rama Lake", caption: "En Route to Rama Lake – Astore (Hill Tour)" },
  { src: "/gallery/photo-08.jpg", alt: "Blue Lake Naltar Valley", caption: "Field Visit to Blue Lake – Naltar Valley" },
  { src: "/gallery/photo-09.jpg", alt: "Contouring exercise at Shinkiari", caption: "Contouring Exercise at Shinkiari, Mansehra" },
  { src: "/gallery/photo-10.jpg", alt: "Sheosar Lake Deosai", caption: "At Sheosar Lake, Deosai National Park" },
  { src: "/gallery/photo-11.jpg", alt: "Group photo at Passu Cones", caption: "Group Photo of B.Sc. Forestry Class at Passu Cones, Hunza" },
  { src: "/gallery/photo-12.jpg", alt: "Rama Meadows Astore", caption: "Exploring the Serene Landscapes of Rama Meadows, Astore" },
  { src: "/gallery/photo-13.jpg", alt: "Football team at PFI", caption: "PFI Hostel Ground – Football Team Photo" },
  { src: "/gallery/photo-14.jpg", alt: "Hingol National Park visit", caption: "Visit to Hingol National Park – All Pakistan Tour" },
  { src: "/gallery/photo-15.jpg", alt: "Tree measurement at Shinkiari", caption: "Working Plan Tour – Tree Measurement Exercise, Shinkiari Field Station (PFI)" },
  { src: "/gallery/photo-16.jpg", alt: "Chitral Gol National Park", caption: "Visit to Chitral Gol National Park – Hill Tour" },
  { src: "/gallery/photo-17.jpg", alt: "Degree completion group photo", caption: "B.Sc. Forestry – Degree Completion Group Photo" },
  { src: "/gallery/photo-18.jpg", alt: "Rainwater harvesting D.G. Khan", caption: "Rainwater Harvesting Demonstration – D.G. Khan (All Pakistan Study Tour)" },
  { src: "/gallery/photo-19.jpg", alt: "Cholistan Desert visit", caption: "Field Visit to the Cholistan Desert – All Pakistan Study Tour" },
  { src: "/gallery/photo-20.jpg", alt: "Wildlife study at PFI Museum", caption: "Wildlife Study at PFI Museum" },
  { src: "/gallery/photo-21.jpg", alt: "Shinkiari Field Station", caption: "At Shinkiari Field Station, Mansehra" },
  { src: "/gallery/photo-22.jpg", alt: "Rest stop en route to Naran", caption: "Short Rest Stop on the Way to Naran – Hill Tour" },
  { src: "/gallery/photo-23.jpg", alt: "Library study at PFI", caption: "Library Study Session – Pakistan Forest Institute (PFI), Peshawar" },
  { src: "/gallery/photo-24.jpg", alt: "Surveying training at Shinkiari", caption: "Field Training on Surveying & Contouring – Shinkiari, Mansehra" },
  { src: "/gallery/photo-25.jpg", alt: "Tomb of Seven Sisters and Indus River", caption: "Field Visit to Tomb of Seven Sisters & Indus River Ecosystem" },
  { src: "/gallery/photo-26.jpg", alt: "Field learning at Rama Lake", caption: "Field Learning Session at Rama Lake, Astore" },
  { src: "/gallery/photo-27.jpg", alt: "Karakoram International University visit", caption: "Visit to Karakoram International University – Forestry Department" },
  { src: "/gallery/photo-28.jpg", alt: "Passu Cones with PFI officials", caption: "Passu Cones, Hunza with PFI Officials during Hill Tour" },
  { src: "/gallery/photo-29.jpg", alt: "Changa Manga Forest plantation", caption: "Artificial Plantation Layout – Changa Manga Forest" },
  { src: "/gallery/photo-30.jpg", alt: "Wildlife lecture Khunjerab", caption: "Lecture on Wildlife Management – Khunjerab National Park" },
  { src: "/gallery/photo-31.jpg", alt: "Snow leopard at Naltar", caption: "Wildlife Observation – Naltar Wildlife Sanctuary" },
  { src: "/gallery/photo-32.jpg", alt: "Chinkara and Blackbuck at Lal Suhanra", caption: "Wildlife Observation – Lal Suhanra National Park" },
  { src: "/gallery/photo-33.jpg", alt: "Derawar Fort Cholistan", caption: "Visit – Derawar Fort, Cholistan" },
  { src: "/gallery/photo-34.jpg", alt: "Timber measurement at Chilas", caption: "Timber Volume Measurement, Chilas Depot" },
  { src: "/gallery/photo-35.jpg", alt: "En route to Rama Lake Astore", caption: "Hill Tour – En Route to Rama Lake, Astore" },
  { src: "/gallery/photo-36.jpg", alt: "Forest nursery visit", caption: "Forest Nursery Visit – All Pakistan Tour" },
  { src: "/gallery/photo-37.jpg", alt: "Sindh Forest and Wildlife Training School", caption: "Visit – Sindh Forest & Wildlife Training School" },
  { src: "/gallery/photo-38.jpg", alt: "Waterfowl at Lungh Lake", caption: "Waterfowl Observation – Lungh Lake" },
  { src: "/gallery/photo-39.jpg", alt: "Fort Munro D.G. Khan", caption: "Field Visit – Fort Munro, D.G. Khan" },
  { src: "/gallery/photo-40.jpg", alt: "Coconut plantation Thatta", caption: "Coconut Plantation Visit – Thatta, Sindh" },
  { src: "/gallery/photo-41.jpg", alt: "Haleji Wildlife Sanctuary", caption: "Field Visit – Haleji Wildlife Sanctuary, Sindh" },
  { src: "/gallery/photo-42.jpg", alt: "Climate change lecture at University of Lasbela", caption: "Lecture on Climate Change – University of Lasbela" },
  { src: "/gallery/photo-43.jpg", alt: "Golden Beach Hingol National Park", caption: "Golden Beach Visit – Hingol National Park" },
  { src: "/gallery/photo-44.jpg", alt: "Mangrove forest Karachi coast", caption: "Mangrove Forest Exploration – Karachi Coast" },
  { src: "/gallery/photo-45.jpg", alt: "Marsh crocodile at Hingol", caption: "Marsh Crocodile Observation – Hingol National Park" },
  { src: "/gallery/photo-46.jpg", alt: "Mohenjo-Daro exploration", caption: "Exploration of Mohenjo-Daro: Insights into Human-Environment Interactions" },
  { src: "/gallery/photo-47.jpg", alt: "Peatland ecosystem at Langar Shandur", caption: "Peatland Ecosystem Study at Langar, Shandur" },
  { src: "/gallery/photo-48.jpg", alt: "Tree age assessment at Shinkiari", caption: "Tree Age Assessment – Shinkiari Forest" },
  { src: "/gallery/photo-49.jpg", alt: "Group photo at Juglot Gilgit", caption: "B.Sc. Forestry Field Study at Juglot, Gilgit – Where Himalayas, Karakoram & Hindu Kush Converge" },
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
        <div>
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, amount: 0.1 }}
            transition={{ duration: 0.6 }}
            className="mb-12"
          >
            <h2 className="font-display text-3xl md:text-4xl text-ink font-semibold text-balance">Gallery</h2>
            <p className="text-stone font-body mt-2 text-lg">
              Moments from national parks, fieldwork, and learning experiences
            </p>
          </motion.div>

          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-3 md:gap-4">
            {galleryItems.map((item, i) => (
              <button
                key={i}
                type="button"
                onClick={() => setViewing(item)}
                className="group relative aspect-[4/3] rounded-lg overflow-hidden border border-forest/8 hover:shadow-lg hover:shadow-forest/10 transition-shadow duration-300"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="block w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading={i < 12 ? "eager" : "lazy"}
                  decoding="async"
                  fetchPriority={i < 4 ? "high" : "auto"}
                  sizes="(max-width: 768px) 50vw, (max-width: 1024px) 33vw, 25vw"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/30 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn size={24} className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
                </div>
                <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-ink/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <p className="text-cream text-xs font-body truncate">{item.caption}</p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>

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
    </section>
  );
}
