import { useState } from "react";
import { motion } from "framer-motion";
import { X, ZoomIn, ChevronDown, ChevronUp } from "lucide-react";

interface GalleryItem {
  src: string;
  alt: string;
  caption: string;
  description: string;
}

const galleryItems: GalleryItem[] = [
  {
    src: "/gallery/photo-01.jpg",
    alt: "Group photo at Khunjerab Pass",
    caption: "B.Sc. Forestry Class Group Photo – Khunjerab Pass, Khunjerab National Park",
    description: "Captured at the iconic Khunjerab Pass during the Hill Tour as part of the B.Sc. Forestry program. This group photo represents an enriching academic journey, where we explored Khunjerab National Park's unique alpine ecosystem, observed Himalayan ibex in their natural habitat, and learned about high-altitude conservation challenges. The visit highlighted the importance of community-based conservation, transboundary ecosystem management, and the role of protected areas in safeguarding biodiversity."
  },
  {
    src: "/gallery/photo-02.jpg",
    alt: "Gradient measurement during road survey",
    caption: "Practical Training – Gradient Measurement during Road Survey, Shinkiari (Mansehra, KPK)",
    description: "Engaged in hands-on fieldwork during the Road Survey and Contouring Exercise at Shinkiari, Mansehra. Practiced the use of surveying instruments to measure gradients, a key step in road alignment and construction planning. This experience enhanced practical understanding of applied forestry and land management techniques while strengthening technical field skills in topography and infrastructure development."
  },
  {
    src: "/gallery/photo-03.jpg",
    alt: "Kalasha Valley visit",
    caption: "Visit to Kalasha Valley, Bhumboret – Chitral",
    description: "Explored the unique cultural and ecological landscape of Kalasha Bhumboret, home to the indigenous Kalash community. The visit offered exposure to traditional lifestyles, community-based resource use, and the harmonious relationship between local people and their natural environment — key themes in sustainable development and conservation."
  },
  {
    src: "/gallery/photo-04.jpg",
    alt: "Field tour photo",
    caption: "Field Tour – PFI Academic Journey",
    description: "A memorable moment captured during one of our academic field tours organized by the Pakistan Forest Institute (PFI), reflecting the spirit of learning, exploration, and camaraderie among forestry students."
  },
  {
    src: "/gallery/photo-05.jpg",
    alt: "Himalayan Ibex statue and Naran alpine pasture",
    caption: "With a Himalayan Ibex Statue – Phandar Valley, Ghizer & Group Photo at Alpine Pasture, Naran",
    description: "Captured during our academic field tour, this moment in Phandar Valley highlights the cultural and ecological significance of the Himalayan ibex, an iconic mountain ungulate of northern Pakistan. The visit provided valuable insights into the species' habitat, conservation challenges, and its role in the fragile alpine ecosystems of the region. During our B.Sc. Forestry field tour, we explored the alpine pastures of Naran to study their vegetation composition, ecological importance, and role in supporting local livelihoods. This visit enhanced our understanding of high-altitude rangeland management, biodiversity conservation, and sustainable use of natural resources in fragile ecosystems."
  },
  {
    src: "/gallery/photo-06.jpg",
    alt: "Lecture at AKRSP Office Gilgit",
    caption: "Lecture at AKRSP Office – Gilgit (Hill Tour)",
    description: "As part of the B.Sc. Forestry Hill Tour, we attended a lecture at the Aga Khan Rural Support Programme (AKRSP) office in Gilgit. The session highlighted community-based conservation initiatives, sustainable natural resource management, and participatory approaches to rural development, giving us valuable insights into how local communities contribute to long-term ecological sustainability."
  },
  {
    src: "/gallery/photo-07.jpg",
    alt: "En route to Rama Lake",
    caption: "En Route to Rama Lake – Astore (Hill Tour)",
    description: "As part of the B.Sc. Forestry Hill Tour, our class visited Rama Lake in Astore to study alpine and subalpine ecosystems. The field experience highlighted vegetation patterns, watershed importance, and the conservation value of high-altitude lakes, while also building teamwork and field learning skills."
  },
  {
    src: "/gallery/photo-08.jpg",
    alt: "Blue Lake Naltar Valley",
    caption: "Field Visit to Blue Lake – Naltar Valley",
    description: "Exploring the unique alpine ecosystem of Blue Lake, Naltar, during the B.Sc. Forestry Hill Tour — observing high-altitude biodiversity and its conservation value."
  },
  {
    src: "/gallery/photo-09.jpg",
    alt: "Contouring exercise at Shinkiari",
    caption: "Contouring Exercise at Shinkiari, Mansehra",
    description: "Engaged in practical fieldwork, preparing contouring sheets during forestry training at the PFI Field Station, Shinkiari."
  },
  {
    src: "/gallery/photo-10.jpg",
    alt: "Sheosar Lake Deosai",
    caption: "At Sheosar Lake, Deosai National Park",
    description: "Standing beside the breathtaking Sheosar Lake, experiencing the high-altitude ecosystem of Deosai National Park, renowned for its biodiversity and unique alpine landscapes."
  },
  {
    src: "/gallery/photo-11.jpg",
    alt: "Group photo at Passu Cones",
    caption: "Group Photo of B.Sc. Forestry Class at Passu Cones, Hunza",
    description: "Capturing the cohort against the iconic Passu Cones, highlighting the integration of natural landscapes with the academic journey in forestry and ecological studies."
  },
  {
    src: "/gallery/photo-12.jpg",
    alt: "Rama Meadows Astore",
    caption: "Exploring the Serene Landscapes of Rama Meadows, Astore",
    description: "Experiencing the breathtaking beauty of Rama Meadows during the Hill Tour — observing alpine vegetation, mountain ecology, and the harmony of nature in a high-altitude ecosystem."
  },
  {
    src: "/gallery/photo-13.jpg",
    alt: "Football team at PFI",
    caption: "PFI Hostel Ground – Football Team Photo",
    description: "A memorable group photo of our football team at the Pakistan Forest Institute (PFI) hostel ground. Alongside academics and field tours, sports kept us energetic and united during our time at PFI."
  },
  {
    src: "/gallery/photo-14.jpg",
    alt: "Hingol National Park visit",
    caption: "Visit to Hingol National Park – All Pakistan Tour",
    description: "During our All Pakistan Tour with Pakistan Forest Institute (PFI), we visited Hingol National Park, Balochistan, Pakistan's largest national park. The site is known for its stunning landscapes such as the Princess of Hope rock formation and Kund Malir Beach. We explored its unique wildlife, including Sindh ibex, chinkara gazelle, and migratory birds, while also learning about the conservation challenges in arid ecosystems."
  },
  {
    src: "/gallery/photo-15.jpg",
    alt: "Tree measurement at Shinkiari",
    caption: "Working Plan Tour – Tree Measurement Exercise, Shinkiari Field Station (PFI)",
    description: "During the Working Plan Tour at the Pakistan Forest Institute (PFI) Field Station, Shinkiari (KPK), we practiced the use of a tree caliper for accurate measurement of tree diameters. This hands-on training enhanced our understanding of forest inventory, growth assessment, and working plan preparation, essential skills in sustainable forest management."
  },
  {
    src: "/gallery/photo-16.jpg",
    alt: "Chitral Gol National Park",
    caption: "Visit to Chitral Gol National Park – Hill Tour",
    description: "Captured during our Hill Tour, this moment at Chitral Gol National Park offered firsthand exposure to the rich biodiversity, alpine ecosystems, and wildlife habitats of the region. The visit provided practical insights into protected area management and conservation practices in one of Pakistan's most significant national parks."
  },
  {
    src: "/gallery/photo-17.jpg",
    alt: "Degree completion group photo",
    caption: "B.Sc. Forestry – Degree Completion Group Photo",
    description: "A memorable group photo with our classmates and peers, marking the successful completion of our B.Sc. in Forestry. This moment reflects the years of field training, academic learning, and professional growth that shaped our understanding of forestry, wildlife ecology, and natural resource management."
  },
  {
    src: "/gallery/photo-18.jpg",
    alt: "Rainwater harvesting D.G. Khan",
    caption: "Rainwater Harvesting Demonstration – D.G. Khan (All Pakistan Study Tour)",
    description: "During the All Pakistan Tour, we observed a practical demonstration of rainwater harvesting techniques for plantation in arid areas. The visit showcased how harvested rainwater can be efficiently utilized for afforestation and soil conservation, addressing water scarcity and promoting sustainable land management in dry regions like D.G. Khan."
  },
  {
    src: "/gallery/photo-19.jpg",
    alt: "Cholistan Desert visit",
    caption: "Field Visit to the Cholistan Desert – All Pakistan Study Tour",
    description: "As part of the All Pakistan Tour, we visited the Cholistan Desert to study its unique arid ecosystem. The experience highlighted desert vegetation, camel-based pastoral livelihoods, and the remarkable adaptations of wildlife to extreme climatic conditions. This exposure provided valuable insights into habitat diversity and the conservation challenges of desert ecosystems."
  },
  {
    src: "/gallery/photo-20.jpg",
    alt: "Wildlife study at PFI Museum",
    caption: "Wildlife Study at PFI Museum",
    description: "Engaged in wildlife study at the Pakistan Forest Institute's Museum, located in its main building. The museum features three spacious wood-paneled halls with parquet teak flooring, showcasing key forest materials from timber species and fossilized wood to a 350-year-old deodar cross-section marking historical milestones. The wildlife section includes preserved specimens of birds and animals native to Pakistan's forests, making it a highly enriching resource for practical and visual learning."
  },
  {
    src: "/gallery/photo-21.jpg",
    alt: "Shinkiari Field Station",
    caption: "At Shinkiari Field Station, Mansehra",
    description: "Standing beside the board of Shinkiari Field Station during our academic field visit. This site served as a base for learning practical forestry, surveying, and contouring techniques as part of our coursework."
  },
  {
    src: "/gallery/photo-22.jpg",
    alt: "Rest stop en route to Naran",
    caption: "Short Rest Stop on the Way to Naran – Hill Tour",
    description: "Taking a moment with friends during our Hill Tour, sitting on the lush green grass while our coaster stopped briefly en route to Naran. A refreshing pause that reminded us of the comforts and generosity of nature amidst a long academic journey."
  },
  {
    src: "/gallery/photo-23.jpg",
    alt: "Library study at PFI",
    caption: "Library Study Session – Pakistan Forest Institute (PFI), Peshawar",
    description: "Studying wildlife literature at the Pakistan Forest Institute's Central Library, one of the largest forestry and natural resource collections in Pakistan, with over 50,000 books, journals, maps, and reports. This library provides vital academic and research resources on wildlife, forestry, ecology, and environmental sciences, supporting students and professionals across the country."
  },
  {
    src: "/gallery/photo-24.jpg",
    alt: "Surveying training at Shinkiari",
    caption: "Field Training on Surveying & Contouring – Shinkiari, Mansehra",
    description: "Group photo during practical exercises on road construction surveying and contouring techniques at Shinkiari, Mansehra. This training enhanced our applied skills in land surveying, slope management, and contour-based road alignment."
  },
  {
    src: "/gallery/photo-25.jpg",
    alt: "Tomb of Seven Sisters and Indus River",
    caption: "Field Visit to Tomb of Seven Sisters & Indus River Ecosystem",
    description: "Visited the historic Tomb of Seven Sisters site and observed the critically endangered Indus Blind Dolphin in its natural riverine habitat. Gained insights into the cultural–ecological linkages and conservation challenges of freshwater biodiversity in Sindh."
  },
  {
    src: "/gallery/photo-26.jpg",
    alt: "Field learning at Rama Lake",
    caption: "Field Learning Session at Rama Lake, Astore",
    description: "Received an on-site briefing from our program officer at Rama Lake, Astore, focusing on ecological significance, conservation value, and high-altitude ecosystem dynamics."
  },
  {
    src: "/gallery/photo-27.jpg",
    alt: "Karakoram International University visit",
    caption: "Visit to Karakoram International University – Forestry Department",
    description: "During the Hill Tour our class visited the Forestry Department at Karakoram International University, Gilgit, where we met forestry students and attended a lecture, creating an opportunity for academic exchange and learning."
  },
  {
    src: "/gallery/photo-28.jpg",
    alt: "Passu Cones with PFI officials",
    caption: "Passu Cones, Hunza with PFI Officials during Hill Tour",
    description: "Hill Tour group at Passu Cones, Hunza, along with our Director, ADG and program officer. Explored alpine landscapes and studied high-altitude ecosystems, biodiversity, and environmental features of the Karakoram region while gaining insights from forestry experts."
  },
  {
    src: "/gallery/photo-29.jpg",
    alt: "Changa Manga Forest plantation",
    caption: "Artificial Plantation Layout – Changa Manga Forest",
    description: "Observed and studied the artificial plantation layout at Changa Manga Forest, learning about plantation design, tree spacing, species selection, and sustainable forest management practices during the Orientation tour."
  },
  {
    src: "/gallery/photo-30.jpg",
    alt: "Wildlife lecture Khunjerab",
    caption: "Lecture on Wildlife Management – Khunjerab National Park",
    description: "Attended a lecture at the Wildlife Office, Khunjerab National Park, during the Hill Tour, learning about high-altitude wildlife ecology, management strategies, and conservation practices for species such as the Himalayan ibex and snow leopard."
  },
  {
    src: "/gallery/photo-31.jpg",
    alt: "Snow leopard at Naltar",
    caption: "Wildlife Observation – Naltar Wildlife Sanctuary",
    description: "Observed a snow leopard in captivity at Naltar Wildlife Sanctuary during the Hill Tour, gaining insights into big cat behavior, conservation challenges, and wildlife management practices in high-altitude ecosystems."
  },
  {
    src: "/gallery/photo-32.jpg",
    alt: "Chinkara and Blackbuck at Lal Suhanra",
    caption: "Wildlife Observation – Lal Suhanra National Park",
    description: "Observed Chinkara and Blackbuck in their natural habitats at Lal Suhanra National Park during the All-Pakistan tour, studying species behavior, ecology, and conservation practices in a protected area."
  },
  {
    src: "/gallery/photo-33.jpg",
    alt: "Derawar Fort Cholistan",
    caption: "Visit – Derawar Fort, Cholistan",
    description: "Visited Derawar Fort in Cholistan during the All-Pakistan tour, observing historical architecture, cultural heritage, and the surrounding desert ecosystem, gaining insights into human-environment interactions in arid landscapes."
  },
  {
    src: "/gallery/photo-34.jpg",
    alt: "Timber measurement at Chilas",
    caption: "Timber Volume Measurement, Chilas Depot",
    description: "Practiced timber volume measurement at Chilas Timber Depot, focusing on timber volume measurement, forest produce assessment, and hands-on application of forestry management skills."
  },
  {
    src: "/gallery/photo-35.jpg",
    alt: "En route to Rama Lake Astore",
    caption: "Hill Tour – En Route to Rama Lake, Astore",
    description: "During the Hill Tour, traveling to Rama Lake in Astore, observing alpine ecosystems, mountainous landscapes, and ecological features, gaining hands-on insights into high-altitude biodiversity and habitat management."
  },
  {
    src: "/gallery/photo-36.jpg",
    alt: "Forest nursery visit",
    caption: "Forest Nursery Visit – All Pakistan Tour",
    description: "Visited a forest nursery during the All-Pakistan tour, observing seedling propagation, plant care, and sustainable reforestation techniques to support forest conservation and ecosystem restoration."
  },
  {
    src: "/gallery/photo-37.jpg",
    alt: "Sindh Forest and Wildlife Training School",
    caption: "Visit – Sindh Forest & Wildlife Training School",
    description: "Visited the Sindh Forest & Wildlife Training School during the All-Pakistan tour, learning about forest management, wildlife conservation techniques, and training practices from forestry and wildlife professionals."
  },
  {
    src: "/gallery/photo-38.jpg",
    alt: "Waterfowl at Lungh Lake",
    caption: "Waterfowl Observation – Lungh Lake",
    description: "Observed diverse waterfowl species at Lungh Lake during the All-Pakistan tour, gaining insights into wetland biodiversity, habitat use, and conservation practices from local wildlife experts."
  },
  {
    src: "/gallery/photo-39.jpg",
    alt: "Fort Munro D.G. Khan",
    caption: "Field Visit – Fort Munro, D.G. Khan",
    description: "Visited Fort Munro during the All-Pakistan tour, studying local ecosystems, climate adaptation strategies, and environmental management practices in hilly landscapes."
  },
  {
    src: "/gallery/photo-40.jpg",
    alt: "Coconut plantation Thatta",
    caption: "Coconut Plantation Visit – Thatta, Sindh",
    description: "Visited a coconut plantation in Thatta, Sindh, during the All-Pakistan tour, observing plantation management practices, crop diversity, and sustainable agricultural techniques in coastal ecosystems."
  },
  {
    src: "/gallery/photo-41.jpg",
    alt: "Haleji Wildlife Sanctuary",
    caption: "Field Visit – Haleji Wildlife Sanctuary, Sindh",
    description: "Visited Haleji Wildlife Sanctuary during the All-Pakistan tour, observing wetland biodiversity and numerous waterfowl at Haleji Lake. Gained insights into habitat management and conservation practices from sanctuary experts."
  },
  {
    src: "/gallery/photo-42.jpg",
    alt: "Climate change lecture at University of Lasbela",
    caption: "Lecture on Climate Change – University of Lasbela",
    description: "Attending a lecture on climate change at the University of Lasbela during the All-Pakistan tour, gaining insights into environmental challenges, mitigation strategies, and the impact of climate change on ecosystems and wildlife."
  },
  {
    src: "/gallery/photo-43.jpg",
    alt: "Golden Beach Hingol National Park",
    caption: "Golden Beach Visit – Hingol National Park",
    description: "Visiting Golden Beach in Hingol National Park during the All-Pakistan tour, observing coastal ecosystems, wildlife habitats, and the natural beauty of Pakistan's protected landscapes."
  },
  {
    src: "/gallery/photo-44.jpg",
    alt: "Mangrove forest Karachi coast",
    caption: "Mangrove Forest Exploration – Karachi Coast",
    description: "Exploring the mangrove ecosystem along the Karachi Coast, studying coastal vegetation, biodiversity, and the role of mangroves in shoreline protection and habitat conservation."
  },
  {
    src: "/gallery/photo-45.jpg",
    alt: "Marsh crocodile at Hingol",
    caption: "Marsh Crocodile Observation – Hingol National Park",
    description: "Observed the marsh crocodile in its natural habitat at Hingol National Park during the All-Pakistan tour, studying behavior, ecology, and conservation practices for this vulnerable species."
  },
  {
    src: "/gallery/photo-46.jpg",
    alt: "Mohenjo-Daro exploration",
    caption: "Exploration of Mohenjo-Daro: Insights into Human-Environment Interactions",
    description: "Exploring the ancient heritage site of Mohenjo-Daro during the All-Pakistan tour, gaining insights into historical human-environment interactions and cultural landscapes."
  },
  {
    src: "/gallery/photo-47.jpg",
    alt: "Peatland ecosystem at Langar Shandur",
    caption: "Peatland Ecosystem Study at Langar, Shandur",
    description: "B.Sc. Forestry cohort at Langar near Shandoor, engaging in hands-on study of the peatland ecosystem — exploring carbon storage, wetland biodiversity, and conservation practices."
  },
  {
    src: "/gallery/photo-48.jpg",
    alt: "Tree age assessment at Shinkiari",
    caption: "Tree Age Assessment – Shinkiari Forest",
    description: "Using a tree borer during the Working Plan tour at Shinkiari Forest Field Station to assess tree health and growth, gaining practical experience in forest management techniques."
  },
  {
    src: "/gallery/photo-49.jpg",
    alt: "Group photo at Juglot Gilgit",
    caption: "B.Sc. Forestry Field Study at Juglot, Gilgit",
    description: "B.Sc. Forestry class group photo at Juglot, Gilgit-Baltistan, the only point on Earth where three of the world's greatest mountain ranges, the Himalayas, the Karakoram, and the Hindu Kush, converge. A defining moment in our field training, standing at the crossroads of geology, ecology, and conservation in one of Pakistan's most extraordinary landscapes."
  },
];

const fadeUp = {
  hidden: { opacity: 0, y: 16, filter: "blur(4px)" },
  visible: { opacity: 1, y: 0, filter: "blur(0px)" },
};

export default function GallerySection() {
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
          className="mb-16"
        >
          <h2 className="font-display text-3xl md:text-4xl text-ink font-semibold text-balance">Gallery</h2>
          <p className="text-stone font-body mt-2 text-lg">
            Moments from national parks, fieldwork, and learning experiences
          </p>
        </motion.div>

        <div className="space-y-16 md:space-y-20">
          {galleryItems.map((item, i) => (
            <motion.article
              key={i}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true, amount: 0.15 }}
              variants={fadeUp}
              transition={{ duration: 0.5 }}
              className="group"
            >
              {/* Photo number badge */}
              <div className="flex items-center gap-3 mb-4">
                <span className="inline-flex items-center justify-center w-8 h-8 rounded-full bg-forest/10 text-forest text-sm font-semibold font-body">
                  {i + 1}
                </span>
                <h3 className="font-display text-lg md:text-xl text-ink font-semibold leading-snug">
                  {item.caption}
                </h3>
              </div>

              {/* Image */}
              <button
                type="button"
                onClick={() => setViewing(item)}
                className="relative w-full rounded-xl overflow-hidden border border-forest/8 hover:shadow-xl hover:shadow-forest/10 transition-shadow duration-300 cursor-zoom-in"
              >
                <img
                  src={item.src}
                  alt={item.alt}
                  className="block w-full h-auto object-contain"
                  loading={i < 3 ? "eager" : "lazy"}
                  decoding="async"
                />
                <div className="absolute inset-0 bg-ink/0 group-hover:bg-ink/20 transition-colors duration-300 flex items-center justify-center">
                  <ZoomIn size={28} className="text-cream opacity-0 group-hover:opacity-100 transition-opacity duration-300 drop-shadow-lg" />
                </div>
              </button>

              {/* Description */}
              <p className="mt-4 text-stone font-body text-base leading-relaxed max-w-prose">
                {item.description}
              </p>
            </motion.article>
          ))}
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
