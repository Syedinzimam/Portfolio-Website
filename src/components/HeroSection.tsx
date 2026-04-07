import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import heroMountains from "@/assets/hero-mountains.jpg";

function AnimatedCounter({ target, label, suffix = "" }: { target: number; label: string; suffix?: string }) {
  const [count, setCount] = useState(0);
  const ref = useRef<HTMLDivElement>(null);
  const started = useRef(false);

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !started.current) {
          started.current = true;
          const duration = 2000;
          const start = Date.now();
          const tick = () => {
            const elapsed = Date.now() - start;
            const progress = Math.min(elapsed / duration, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            setCount(Math.round(eased * target));
            if (progress < 1) requestAnimationFrame(tick);
          };
          requestAnimationFrame(tick);
        }
      },
      { threshold: 0.5 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, [target]);

  return (
    <div ref={ref} className="text-center">
      <div className="font-mono-data text-3xl md:text-4xl font-medium text-forest tabular-nums">
        {count.toLocaleString()}{suffix}
      </div>
      <div className="text-sm text-stone mt-1 font-body">{label}</div>
    </div>
  );
}

export default function HeroSection() {
  return (
    <section className="relative min-h-[90vh] flex flex-col items-center justify-center overflow-hidden">
      {/* Background mountain image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroMountains})` }}
      >
        <div className="absolute inset-0 bg-gradient-to-b from-cream/60 via-cream/40 to-cream" />
      </div>

      <div className="relative z-10 flex flex-col items-center text-center px-4 pt-24 pb-16 max-w-4xl mx-auto">
        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-moss uppercase tracking-[0.25em] text-xs md:text-sm font-body mb-6"
        >
          Wildlife Conservation Biologist · Researcher · Naturalist
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.35 }}
          className="font-display text-5xl sm:text-6xl md:text-7xl lg:text-8xl text-ink font-bold leading-[0.95] tracking-tight text-balance mb-6"
        >
          Syed Inzimam Ali Shah
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.55 }}
          className="font-accent text-lg md:text-xl text-bark max-w-lg mb-10"
        >
           From the mountains of Chitral to the frontiers of conservation science
        </motion.p>

        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="flex flex-wrap gap-4 justify-center mb-16"
        >
          <a
            href="#research"
            className="px-7 py-3 bg-forest text-primary-foreground font-body text-sm rounded-md hover:bg-moss transition-colors duration-200 active:scale-[0.97] transition-transform"
          >
            Explore My Research
          </a>
          <a
            href="/SyedInzimam_CV.pdf"
            download="SyedInzimam_CV.pdf"
            className="px-7 py-3 border border-ink text-ink font-body text-sm rounded-md hover:bg-ink/5 transition-colors duration-200 active:scale-[0.97] transition-transform"
          >
            Download CV
          </a>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.9 }}
          className="grid grid-cols-3 gap-8 md:gap-16"
        >
          <AnimatedCounter target={846} label="Species Documented" />
          <AnimatedCounter target={156} label="iNaturalist Records" />
          <AnimatedCounter target={5900} label="Biodiversity Observations" suffix="+" />
        </motion.div>
      </div>
    </section>
  );
}
