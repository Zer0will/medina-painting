// Design: Pacific Northwest Architectural — Alternating image/text layout, editorial feel
import { Link } from "wouter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import SectionHeading from "@/components/SectionHeading";
import { SERVICES, IMAGES, COMPANY } from "@/lib/data";
import { ArrowRight, Phone, CheckCircle } from "lucide-react";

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

const SERVICE_FEATURES: Record<string, string[]> = {
  interior: ["Walls, ceilings & trim", "Crown molding & baseboards", "Doors & window frames", "Accent walls & faux finishes", "Drywall repair & patching", "Color consultation included"],
  exterior: ["Siding, trim & fascia", "Doors, shutters & railings", "Power washing & prep", "Caulking & wood repair", "Weather-resistant coatings", "Deck & porch painting"],
  cabinet: ["Kitchen & bathroom cabinets", "Built-in shelving & bookcases", "Factory-smooth finish", "Hardware installation", "Multiple coat application", "Premium cabinet-grade paint"],
  commercial: ["Office buildings & suites", "Retail & restaurant spaces", "HOA & multi-family units", "Apartment complexes", "After-hours scheduling", "Minimal business disruption"],
  "color-consultation": ["In-home color review", "Architectural style matching", "Natural light assessment", "Coordinated palette design", "Sample testing on-site", "Trend-aware recommendations"],
  "deck-staining": ["Power washing & cleaning", "Board repair & replacement", "Transparent to solid stains", "UV-protective sealants", "Fence staining & sealing", "Annual maintenance plans"],
};

export default function Services() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.interior} alt="Interior painting" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy/85" />
        </div>
        <div className="container relative">
          <div className="max-w-2xl">
            <div className="gold-line mb-6" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-4">
              Our Services
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Comprehensive painting solutions for homes and businesses across the greater Seattle area. Every service backed by our commitment to quality and your complete satisfaction.
            </p>
          </div>
        </div>
      </section>

      {/* Service Details — Alternating Layout */}
      {SERVICES.map((service, i) => {
        const isReversed = i % 2 === 1;
        const features = SERVICE_FEATURES[service.id] || [];

        return (
          <section
            key={service.id}
            id={service.id}
            className={`py-20 lg:py-28 ${i % 2 === 0 ? "bg-white" : "bg-slate-bg"}`}
          >
            <div className="container">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
                {/* Image */}
                <AnimatedSection className={isReversed ? "lg:order-2" : ""}>
                  <div className="relative rounded-lg overflow-hidden shadow-xl">
                    <img
                      src={service.image}
                      alt={service.title}
                      className="w-full aspect-[4/3] object-cover"
                    />
                    <div className="absolute top-4 left-4 bg-gold text-navy px-4 py-1.5 rounded text-xs font-semibold uppercase tracking-wider">
                      {service.title}
                    </div>
                  </div>
                </AnimatedSection>

                {/* Content */}
                <AnimatedSection delay={200} className={isReversed ? "lg:order-1" : ""}>
                  <div>
                    <div className="gold-line mb-6" />
                    <h2 className="text-3xl md:text-4xl font-serif text-navy leading-tight mb-4">
                      {service.title}
                    </h2>
                    <p className="text-charcoal-light leading-relaxed mb-8">
                      {service.longDesc}
                    </p>
                    {features.length > 0 && (
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-8">
                        {features.map((feature) => (
                          <div key={feature} className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-gold shrink-0" />
                            <span className="text-charcoal text-sm">{feature}</span>
                          </div>
                        ))}
                      </div>
                    )}
                    <Link
                      href={`/contact?service=${service.id}`}
                      className="inline-flex items-center gap-2 bg-navy hover:bg-navy-dark text-white font-semibold px-6 py-3 rounded transition-all duration-300 text-sm"
                    >
                      Get a Free Estimate
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </AnimatedSection>
              </div>
            </div>
          </section>
        );
      })}

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-navy">
        <div className="container text-center">
          <AnimatedSection>
            <div className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight mb-4">
              Not Sure Which Service You Need?
            </h2>
            <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
              No problem. Contact us for a free consultation and we'll help you determine the best approach for your project.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy font-semibold px-8 py-4 rounded transition-all duration-300 text-base"
              >
                Schedule a Consultation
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
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
