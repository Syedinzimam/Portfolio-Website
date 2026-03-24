const navLinks = ["About", "Research", "Field Work", "Skills", "Education", "Blog", "Contact"];

export default function Footer() {
  return (
    <footer className="border-t border-bark/15 bg-cream py-8">
      <div className="container max-w-6xl mx-auto px-4 md:px-8">
        {/* Mountain silhouette decoration */}
        <svg viewBox="0 0 1200 60" className="w-full h-8 text-forest/8 mb-6" preserveAspectRatio="none">
          <path d="M0 60 L100 30 L200 45 L350 15 L500 35 L600 10 L750 25 L850 8 L950 30 L1050 20 L1200 40 L1200 60 Z" fill="currentColor" />
        </svg>

        <div className="flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-display text-sm text-ink">S. I. Shah</p>
          <div className="flex flex-wrap gap-4 justify-center">
            {navLinks.map((link) => (
              <a
                key={link}
                href={`#${link.toLowerCase().replace(" ", "")}`}
                className="text-xs text-stone hover:text-forest transition-colors font-body"
              >
                {link}
              </a>
            ))}
          </div>
        </div>
        <p className="text-center text-xs text-stone mt-6 font-body">
          © 2026 Syed Inzimam Ali Shah · Conservation Biologist · Chitral, Pakistan
        </p>
      </div>
    </footer>
  );
}
