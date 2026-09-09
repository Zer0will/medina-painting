// Design: Pacific Northwest Architectural — Filterable masonry-style gallery
import { useState } from "react";
import { Link } from "wouter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { IMAGES, COMPANY } from "@/lib/data";
import { ArrowRight, X, ChevronLeft, ChevronRight } from "lucide-react";
import { ImageComparison } from "@/components/ui/image-comparison-slider";

function AnimatedSection({
  children,
  className = "",
  delay = 0,
}: {
  children: React.ReactNode;
  className?: string;
  delay?: number;
}) {
  const { ref, isVisible } = useScrollAnimation();
  return (
    <div
      ref={ref}
      className={`transition-all duration-700 ${className}`}
      style={{
        opacity: isVisible ? 1 : 0,
        transform: isVisible ? "translateY(0)" : "translateY(30px)",
        transitionDelay: `${delay}ms`,
      }}
    >
      {children}
    </div>
  );
}

const CATEGORIES = ["All", "Interior", "Exterior", "Cabinet", "Commercial"];

// Extended gallery with more items
const GALLERY_ITEMS = [
  ...IMAGES.gallery,
  {
    src: "https://images.unsplash.com/photo-1600585154363-67eb9e2e2099?w=800&q=80",
    title: "Dining Room Refresh",
    category: "Interior",
  },
  {
    src: "https://images.unsplash.com/photo-1600566753086-00f18fb6b3ea?w=800&q=80",
    title: "Tudor Style Exterior",
    category: "Exterior",
  },
  {
    src: "https://images.unsplash.com/photo-1600585152220-90363fe7e115?w=800&q=80",
    title: "Kitchen Cabinet Refresh",
    category: "Cabinet",
  },
  {
    src: "https://images.unsplash.com/photo-1600607688969-a5bfcd646154?w=800&q=80",
    title: "Sunlit Living Space",
    category: "Interior",
  },
];

export default function Gallery() {
  const [activeFilter, setActiveFilter] = useState("All");
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const filtered =
    activeFilter === "All"
      ? GALLERY_ITEMS
      : GALLERY_ITEMS.filter(item => item.category === activeFilter);

  const openLightbox = (index: number) => setLightboxIndex(index);
  const closeLightbox = () => setLightboxIndex(null);
  const nextImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex + 1) % filtered.length);
    }
  };
  const prevImage = () => {
    if (lightboxIndex !== null) {
      setLightboxIndex((lightboxIndex - 1 + filtered.length) % filtered.length);
    }
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMAGES.exterior}
            alt="Exterior painting project"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/85" />
        </div>
        <div className="container relative">
          <div className="max-w-2xl">
            <div className="gold-line mb-6" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-4">
              Our Gallery
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Explore painting styles and finishes. The inspiration grid uses representative imagery; contact us for examples of completed work that match your project.
            </p>
          </div>
        </div>
      </section>

      {/* Filter + Grid */}
      <section className="py-16 lg:py-24">
        <div className="container">
          {/* Filter Tabs */}
          <div className="flex flex-wrap gap-2 mb-12 justify-center">
            {CATEGORIES.map(cat => (
              <button
                key={cat}
                onClick={() => setActiveFilter(cat)}
                aria-pressed={activeFilter === cat}
                className={`px-5 py-2 rounded text-sm font-medium transition-all duration-300 ${
                  activeFilter === cat
                    ? "bg-navy text-white shadow-lg"
                    : "bg-slate-bg text-charcoal hover:bg-navy/10"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Photo Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
            {filtered.map((item, i) => (
              <AnimatedSection
                key={`${item.src}-${activeFilter}`}
                delay={(i % 4) * 80}
              >
                <button
                  onClick={() => openLightbox(i)}
                  className="group relative aspect-[4/3] rounded-lg overflow-hidden w-full"
                >
                  <img
                    src={item.src}
                    alt={item.title}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                  <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-2 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                    <span className="text-gold text-xs tracking-wider uppercase">
                      {item.category}
                    </span>
                    <h4 className="text-white font-serif text-base">
                      {item.title}
                    </h4>
                  </div>
                </button>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Lightbox */}
      {lightboxIndex !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/95 flex items-center justify-center"
          onClick={closeLightbox}
        >
          <button
            onClick={e => {
              e.stopPropagation();
              closeLightbox();
            }}
            className="absolute top-6 right-6 text-white/70 hover:text-white z-10"
            aria-label="Close lightbox"
          >
            <X className="w-8 h-8" />
          </button>
          <button
            onClick={e => {
              e.stopPropagation();
              prevImage();
            }}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-10 p-2"
            aria-label="Previous image"
          >
            <ChevronLeft className="w-8 h-8" />
          </button>
          <button
            onClick={e => {
              e.stopPropagation();
              nextImage();
            }}
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/70 hover:text-white z-10 p-2"
            aria-label="Next image"
          >
            <ChevronRight className="w-8 h-8" />
          </button>
          <div
            className="max-w-5xl max-h-[85vh] px-4"
            onClick={e => e.stopPropagation()}
          >
            <img
              src={filtered[lightboxIndex].src}
              alt={filtered[lightboxIndex].title}
              className="max-w-full max-h-[80vh] object-contain rounded-lg"
            />
            <div className="text-center mt-4">
              <span className="text-gold text-xs tracking-wider uppercase">
                {filtered[lightboxIndex].category}
              </span>
              <h4 className="text-white font-serif text-lg">
                {filtered[lightboxIndex].title}
              </h4>
              <p className="text-white/50 text-sm mt-1">
                {lightboxIndex + 1} / {filtered.length}
              </p>
            </div>
          </div>
        </div>
      )}

      {/* Before & After */}
      <section className="py-16 lg:py-24 bg-slate-bg">
        <div className="container">
          <AnimatedSection>
            <div className="text-center mb-12">
              <div className="gold-line mx-auto mb-6" />
              <h2 className="text-3xl md:text-4xl font-serif text-navy mb-4">
                Before & After
              </h2>
              <p className="text-charcoal-light max-w-xl mx-auto">
                Drag the slider to see the transformation. Every project,
                delivered with precision.
              </p>
            </div>
          </AnimatedSection>
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {[
              {
                before: "/f1-before.jpg",
                after: "/f5-before.jpg",
                label: "Kitchen Cabinet Painting",
              },
              {
                before: "/f1-after.jpg",
                after: "/f3.jpg",
                label: "Exterior House Painting",
              },
              {
                before: "/f2-after.jpg",
                after: "/f4-after.jpg",
                label: "Deck Staining",
              },
              {
                before: "/f1-after2.jpg",
                after: "/f5-after.jpg",
                label: "Commercial Interior",
              },
            ].map((pair, i) => (
              <AnimatedSection key={pair.before} delay={i * 100}>
                <div>
                  <p className="text-sm font-semibold text-navy uppercase tracking-wider mb-3">
                    {pair.label}
                  </p>
                  <ImageComparison
                    beforeImage={pair.before}
                    afterImage={pair.after}
                    altBefore={`${pair.label} — before`}
                    altAfter={`${pair.label} — after`}
                  />
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-16 lg:py-20 bg-slate-bg">
        <div className="container text-center">
          <AnimatedSection>
            <h2 className="text-3xl md:text-4xl font-serif text-navy mb-4">
              Ready to Start Your Project?
            </h2>
            <p className="text-charcoal-light text-lg max-w-xl mx-auto mb-8">
              Let's discuss your vision. Contact us for a free estimate and see
              how we can transform your space.
            </p>
            <Link
              href="/contact"
              className="inline-flex items-center gap-2 bg-gold hover:bg-gold-dark text-navy font-semibold px-8 py-4 rounded transition-all duration-300 text-base"
            >
              Get a Free Estimate
              <ArrowRight className="w-4 h-4" />
            </Link>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
