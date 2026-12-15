// Design: Pacific Northwest Architectural
// Hero with asymmetric split, services grid, process timeline, portfolio, testimonials, about, trust bar, CTA
import { Link } from "wouter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeading from "@/components/SectionHeading";
import { COMPANY, IMAGES, SERVICES, PROCESS_STEPS, TESTIMONIALS, TRUST_ITEMS } from "@/lib/data";
import {
  Home as HomeIcon,
  Building2,
  LayoutGrid,
  Briefcase,
  Palette,
  Fence,
  Shield,
  CheckCircle,
  Star,
  Clock,
  ArrowRight,
  Quote,
  ChevronLeft,
  ChevronRight,
  Phone,
} from "lucide-react";
import { useState, useEffect, useCallback } from "react";

const SERVICE_ICONS: Record<string, React.ReactNode> = {
  home: <HomeIcon className="w-6 h-6" />,
  building: <Building2 className="w-6 h-6" />,
  layout: <LayoutGrid className="w-6 h-6" />,
  briefcase: <Briefcase className="w-6 h-6" />,
  palette: <Palette className="w-6 h-6" />,
  fence: <Fence className="w-6 h-6" />,
};

const TRUST_ICONS: Record<string, React.ReactNode> = {
  shield: <Shield className="w-7 h-7" />,
  "check-circle": <CheckCircle className="w-7 h-7" />,
  star: <Star className="w-7 h-7" />,
  clock: <Clock className="w-7 h-7" />,
};

function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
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

// ─── HERO ───
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={IMAGES.hero}
          alt="Blue Craftsman-style house surrounded by trees at sunset"
          fetchPriority="high"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-navy/90 via-navy/70 to-navy/30" />
      </div>

      {/* Content */}
      <div className="container relative z-10 pt-32 pb-20 lg:pt-0 lg:pb-0">
        <div className="max-w-2xl">
          <div className="gold-line mb-6 opacity-0 animate-[fadeSlideUp_0.6s_0.3s_forwards]" />
          <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-serif text-white leading-[1.1] mb-6 opacity-0 animate-[fadeSlideUp_0.6s_0.5s_forwards]">
            Painting Results
            <br />
            <span className="text-gold">You'll Love</span>
          </h1>
          <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-8 max-w-lg opacity-0 animate-[fadeSlideUp_0.6s_0.7s_forwards]">
            Premium residential and commercial painting services in Seattle, Edmonds, and the greater Puget Sound area. Licensed, bonded, and insured.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 opacity-0 animate-[fadeSlideUp_0.6s_0.9s_forwards]">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy font-semibold px-8 py-4 rounded transition-all duration-300 hover:shadow-xl hover:shadow-gold/20 text-base"
            >
              Get a Free Estimate
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${COMPANY.phone.replace(/[^0-9]/g, "")}`}
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white/60 text-white px-8 py-4 rounded transition-all duration-300 text-base"
            >
              <Phone className="w-4 h-4" />
              {COMPANY.phone}
            </a>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 opacity-0 animate-[fadeSlideUp_0.6s_1.2s_forwards]">
        <div className="w-6 h-10 border-2 border-white/30 rounded-full flex items-start justify-center p-1.5">
          <div className="w-1.5 h-3 bg-gold rounded-full animate-bounce" />
        </div>
      </div>

      <style>{`
        @keyframes fadeSlideUp {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
      `}</style>
    </section>
  );
}

// ─── TRUST BAR ───
function TrustBar() {
  return (
    <section className="bg-slate-bg border-y border-border">
      <div className="container py-8 lg:py-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          {TRUST_ITEMS.map((item, i) => (
            <AnimatedSection key={item.label} delay={i * 100}>
              <div className="flex items-center gap-4">
                <div className="text-gold shrink-0">{TRUST_ICONS[item.icon]}</div>
                <div>
                  <div className="font-semibold text-navy text-sm lg:text-base">{item.label}</div>
                  <div className="text-charcoal-light text-xs lg:text-sm">{item.sublabel}</div>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── SERVICES ───
function ServicesSection() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="section-number">02</div>
      <div className="container relative">
        <SectionHeading
          title="Our Services"
          subtitle="From interior walls to exterior siding, cabinets to commercial spaces — we deliver exceptional results on every project."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
          {SERVICES.map((service, i) => (
            <AnimatedSection key={service.id} delay={i * 100}>
              <Link href={`/services#${service.id}`} className="block group">
                <div className="bg-white border border-border rounded-lg overflow-hidden hover:shadow-xl transition-all duration-500 hover:-translate-y-1 h-full">
                  <div className="aspect-[4/3] overflow-hidden">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    />
                  </div>
                  <div className="p-6">
                    <div className="flex items-center gap-3 mb-3">
                      <div className="text-gold">{SERVICE_ICONS[service.icon]}</div>
                      <h3 className="text-lg font-serif text-navy">{service.title}</h3>
                    </div>
                    <p className="text-charcoal-light text-sm leading-relaxed">
                      {service.shortDesc}
                    </p>
                    <div className="mt-4 flex items-center gap-2 text-gold text-sm font-medium group-hover:gap-3 transition-all duration-300">
                      Learn More <ArrowRight className="w-4 h-4" />
                    </div>
                  </div>
                </div>
              </Link>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PROCESS ───
function ProcessSection() {
  return (
    <section className="py-20 lg:py-28 bg-navy relative overflow-hidden">
      <div className="section-number !text-white/[0.03]">03</div>
      <div className="container relative">
        <SectionHeading
          title="Our Process"
          subtitle="A simple, stress-free experience from start to finish. We handle the details so you can enjoy the results."
          light
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-6">
          {PROCESS_STEPS.map((step, i) => (
            <AnimatedSection key={step.step} delay={i * 150}>
              <div className="relative">
                {/* Connector line */}
                {i < PROCESS_STEPS.length - 1 && (
                  <div className="hidden lg:block absolute top-8 left-[calc(50%+2rem)] w-[calc(100%-2rem)] h-px bg-gold/30" />
                )}
                <div className="text-center">
                  <div className="w-16 h-16 rounded-full bg-gold/10 border-2 border-gold flex items-center justify-center mx-auto mb-6">
                    <span className="text-gold font-serif text-2xl">{step.step}</span>
                  </div>
                  <h3 className="text-xl font-serif text-white mb-3">{step.title}</h3>
                  <p className="text-white/60 text-sm leading-relaxed">{step.description}</p>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
}

// ─── PORTFOLIO ───
function PortfolioSection() {
  const featured = IMAGES.gallery.slice(0, 6);
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="section-number">04</div>
      <div className="container relative">
        <SectionHeading
          title="Our Work"
          subtitle="Browse our portfolio of completed residential and commercial painting projects across the Puget Sound region."
        />
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 lg:gap-6">
          {featured.map((item, i) => (
            <AnimatedSection key={i} delay={i * 100}>
              <div className="group relative aspect-[4/3] rounded-lg overflow-hidden">
                <img
                  src={item.src}
                  alt={item.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-navy/80 via-navy/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500" />
                <div className="absolute bottom-0 left-0 right-0 p-5 translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
                  <span className="text-gold text-xs tracking-wider uppercase">{item.category}</span>
                  <h4 className="text-white font-serif text-lg">{item.title}</h4>
                </div>
              </div>
            </AnimatedSection>
          ))}
        </div>
        <div className="text-center mt-12">
          <Link
            href="/gallery"
            className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold px-8 py-3 rounded transition-all duration-300 text-sm"
          >
            View Full Gallery
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── TESTIMONIALS ───
function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const visibleCount = 3;
  const maxIndex = TESTIMONIALS.length - visibleCount;

  const next = useCallback(() => {
    setCurrent((c) => (c >= maxIndex ? 0 : c + 1));
  }, [maxIndex]);

  const prev = () => {
    setCurrent((c) => (c <= 0 ? maxIndex : c - 1));
  };

  useEffect(() => {
    const timer = setInterval(next, 5000);
    return () => clearInterval(timer);
  }, [next]);

  return (
    <section className="py-20 lg:py-28 bg-slate-bg relative overflow-hidden">
      <div className="section-number">05</div>
      <div className="container relative">
        <SectionHeading
          title="What Our Clients Say"
          subtitle="Don't just take our word for it — hear from homeowners and businesses across the Puget Sound who trust us with their properties."
        />

        {/* Desktop carousel */}
        <div className="hidden md:block relative">
          <div className="overflow-hidden">
            <div
              className="flex transition-transform duration-500 ease-in-out"
              style={{ transform: `translateX(-${current * (100 / visibleCount)}%)` }}
            >
              {TESTIMONIALS.map((t, i) => (
                <div key={i} className="w-1/3 shrink-0 px-3">
                  <div className="bg-white rounded-lg p-8 h-full border border-border shadow-sm">
                    <Quote className="w-8 h-8 text-gold/30 mb-4" />
                    <div className="flex gap-1 mb-4">
                      {Array.from({ length: t.rating }).map((_, j) => (
                        <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                      ))}
                    </div>
                    <p className="text-charcoal text-sm leading-relaxed mb-6 line-clamp-5">
                      "{t.text}"
                    </p>
                    <div className="border-t border-border pt-4">
                      <div className="font-semibold text-navy text-sm">{t.name}</div>
                      {(t as any).title && (
                        <div className="text-charcoal-light text-xs">{(t as any).title}</div>
                      )}
                      <div className="text-gold text-xs mt-1">via {t.source}</div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
          <div className="flex justify-center gap-3 mt-8">
            <button
              onClick={prev}
              className="w-10 h-10 rounded-full border border-navy/20 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-all duration-300"
              aria-label="Previous testimonial"
            >
              <ChevronLeft className="w-5 h-5" />
            </button>
            <button
              onClick={next}
              className="w-10 h-10 rounded-full border border-navy/20 flex items-center justify-center text-navy hover:bg-navy hover:text-white transition-all duration-300"
              aria-label="Next testimonial"
            >
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Mobile stack */}
        <div className="md:hidden flex flex-col gap-4">
          {TESTIMONIALS.slice(0, 4).map((t, i) => (
            <div key={i} className="bg-white rounded-lg p-6 border border-border shadow-sm">
              <div className="flex gap-1 mb-3">
                {Array.from({ length: t.rating }).map((_, j) => (
                  <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                ))}
              </div>
              <p className="text-charcoal text-sm leading-relaxed mb-4">"{t.text}"</p>
              <div className="font-semibold text-navy text-sm">{t.name}</div>
              <div className="text-gold text-xs mt-1">via {t.source}</div>
            </div>
          ))}
        </div>

        <div className="text-center mt-10">
          <Link
            href="/reviews"
            className="inline-flex items-center gap-2 text-navy font-semibold text-sm hover:text-gold transition-colors duration-300"
          >
            Read All Reviews
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ─── ABOUT PREVIEW ───
function AboutPreview() {
  return (
    <section className="py-20 lg:py-28 relative overflow-hidden">
      <div className="section-number">06</div>
      <div className="container relative">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
          <AnimatedSection>
            <div className="relative">
              <img
                src={IMAGES.team}
                alt="Medina Painting team"
                className="rounded-lg shadow-2xl w-full"
              />
              <div className="absolute -bottom-4 -right-4 bg-gold text-navy px-6 py-3 rounded shadow-lg">
                <div className="font-serif text-2xl">15+</div>
                <div className="text-xs font-semibold uppercase tracking-wider">Years Experience</div>
              </div>
            </div>
          </AnimatedSection>
          <AnimatedSection delay={200}>
            <div>
              <div className="gold-line mb-6" />
              <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-navy leading-tight mb-6">
                A Family Business
                <br />
                <span className="text-gold">Built on Trust</span>
              </h2>
              <p className="text-charcoal-light leading-relaxed mb-6">
                Founded by Efrain Medina, Medina Painting Inc. has grown from a one-man operation into one of the most trusted painting companies in the greater Seattle area. We believe that every home and business deserves a paint job done with care, precision, and respect.
              </p>
              <p className="text-charcoal-light leading-relaxed mb-8">
                Our team of trained, uniformed, and background-checked painters treats every project — whether a single room or a 13-unit townhome complex — with the same level of dedication and attention to detail.
              </p>
              <Link
                href="/about"
                className="inline-flex items-center gap-2 border-2 border-navy text-navy hover:bg-navy hover:text-white font-semibold px-8 py-3 rounded transition-all duration-300 text-sm"
              >
                Our Story
                <ArrowRight className="w-4 h-4" />
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
}

// ─── CTA BANNER ───
function CTABanner() {
  return (
    <section className="relative py-20 lg:py-24 overflow-hidden">
      <div className="absolute inset-0">
        <img
          src={IMAGES.exterior}
          alt="Professional painting in progress"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-navy/85" />
      </div>
      <div className="container relative text-center">
        <AnimatedSection>
          <div className="gold-line mx-auto mb-6" />
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-serif text-white leading-tight mb-6">
            Ready to Transform Your Space?
          </h2>
          <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
            Get a free, no-obligation estimate for your painting project. We'll visit your property, listen to your vision, and provide a detailed quote.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link
              href="/contact"
              className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy font-semibold px-8 py-4 rounded transition-all duration-300 hover:shadow-xl text-base"
            >
              Get a Free Estimate
              <ArrowRight className="w-4 h-4" />
            </Link>
            <a
              href={`tel:${COMPANY.phone.replace(/[^0-9]/g, "")}`}
              className="inline-flex items-center justify-center gap-2 border-2 border-white/30 hover:border-white/60 text-white px-8 py-4 rounded transition-all duration-300 text-base"
            >
              <Phone className="w-4 h-4" />
              Call {COMPANY.phone}
            </a>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
}

// ─── PAGE ───
export default function Home() {
  return (
    <>
      <Hero />
      <TrustBar />
      <ServicesSection />
      <ProcessSection />
      <PortfolioSection />
      <TestimonialsSection />
      <AboutPreview />
      <CTABanner />
    </>
  );
}
