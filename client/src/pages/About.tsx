// Design: Pacific Northwest Architectural — Editorial storytelling, asymmetric layout
import { Link } from "wouter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { COMPANY, IMAGES, SERVICE_AREAS } from "@/lib/data";
import { ArrowRight, Phone, Shield, Users, Award, Heart, Clock, CheckCircle } from "lucide-react";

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

const VALUES = [
  {
    icon: <Heart className="w-6 h-6" />,
    title: "Care & Respect",
    description: "We treat every home as if it were our own. Our team protects your belongings, respects your space, and leaves your property cleaner than we found it.",
  },
  {
    icon: <Award className="w-6 h-6" />,
    title: "Quality Craftsmanship",
    description: "We use premium materials and proven techniques to deliver a finish that looks beautiful and lasts for years. No shortcuts, no compromises.",
  },
  {
    icon: <Users className="w-6 h-6" />,
    title: "Clear Communication",
    description: "From the first phone call to the final walkthrough, we keep you informed every step of the way. No surprises, no hidden costs.",
  },
  {
    icon: <Clock className="w-6 h-6" />,
    title: "On Time & On Budget",
    description: "We respect your time and your investment. Our detailed estimates are accurate, and we stick to the schedule we promise.",
  },
];

export default function About() {
  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.team} alt="Medina Painting team" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy/80" />
        </div>
        <div className="container relative">
          <div className="max-w-2xl">
            <div className="gold-line mb-6" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-4">
              About Us
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Meet the team behind Medina Painting Inc. — a family business built on trust, craftsmanship, and a genuine commitment to every client.
            </p>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            <AnimatedSection>
              <div className="relative">
                <img
                  src={IMAGES.team}
                  alt="Efrain Medina and team"
                  className="rounded-lg shadow-2xl w-full"
                />
                <div className="absolute -bottom-6 -left-6 bg-navy text-white px-8 py-4 rounded-lg shadow-xl hidden md:block">
                  <div className="font-serif text-3xl text-gold">15+</div>
                  <div className="text-sm text-white/70">Years of Excellence</div>
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div>
                <div className="gold-line mb-6" />
                <h2 className="text-3xl md:text-4xl font-serif text-navy leading-tight mb-6">
                  Our Story
                </h2>
                <div className="space-y-4 text-charcoal-light leading-relaxed">
                  <p>
                    Medina Painting Inc. was founded by <strong className="text-navy">Efrain Medina</strong> with a simple mission: to provide the kind of painting service he would want for his own home — meticulous, honest, and delivered with genuine care.
                  </p>
                  <p>
                    What started as a one-man operation has grown into one of the most trusted painting companies in the greater Seattle and Edmonds area. Over the past 15 years, we've painted hundreds of homes and commercial properties, earning a reputation for exceptional quality and reliability.
                  </p>
                  <p>
                    Today, our team of trained, uniformed, and background-checked painters carries forward Efrain's founding values on every project — whether it's a single room refresh or a 13-unit townhome complex. We believe that every client deserves the same level of dedication, communication, and craftsmanship.
                  </p>
                  <p>
                    We're proud to be a locally owned and operated business, deeply rooted in the Pacific Northwest community we serve. When you hire Medina Painting, you're not just getting a paint job — you're joining a family of completely satisfied customers.
                  </p>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 lg:py-28 bg-slate-bg">
        <div className="container">
          <AnimatedSection>
            <div className="text-center mb-16">
              <div className="gold-line mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-serif text-navy mb-4">Our Values</h2>
              <p className="text-charcoal-light text-lg max-w-2xl mx-auto">
                These aren't just words on a wall — they're the principles that guide every decision we make and every project we take on.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {VALUES.map((value, i) => (
              <AnimatedSection key={value.title} delay={i * 100}>
                <div className="bg-white rounded-lg p-8 border border-border shadow-sm hover:shadow-md transition-shadow duration-300 h-full">
                  <div className="w-12 h-12 bg-gold/10 rounded-lg flex items-center justify-center text-gold mb-5">
                    {value.icon}
                  </div>
                  <h3 className="text-xl font-serif text-navy mb-3">{value.title}</h3>
                  <p className="text-charcoal-light text-sm leading-relaxed">{value.description}</p>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* Why Choose Us */}
      <section className="py-20 lg:py-28">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-16 items-center">
            <AnimatedSection>
              <div>
                <div className="gold-line mb-6" />
                <h2 className="text-3xl md:text-4xl font-serif text-navy leading-tight mb-6">
                  Why Homeowners
                  <br />
                  <span className="text-gold">Choose Us</span>
                </h2>
                <div className="space-y-4">
                  {[
                    "Licensed, bonded, and fully insured (LIC# MEDINPI915MW)",
                    "Trained, uniformed, and background-checked painters",
                    "Detailed, transparent estimates with no hidden costs",
                    "Premium paints and materials for lasting results",
                    "Meticulous surface preparation for a flawless finish",
                    "Clean, respectful work — we protect your home",
                    "Clear communication from start to finish",
                    "Free color consultation available",
                    "Serving the Puget Sound area for over 15 years",
                  ].map((item) => (
                    <div key={item} className="flex items-start gap-3">
                      <CheckCircle className="w-5 h-5 text-gold shrink-0 mt-0.5" />
                      <span className="text-charcoal text-sm leading-relaxed">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={200}>
              <div className="relative">
                <img
                  src={IMAGES.interior}
                  alt="Beautiful interior painting result"
                  className="rounded-lg shadow-2xl w-full"
                />
                <div className="absolute -top-4 -right-4 bg-gold text-navy px-6 py-3 rounded-lg shadow-lg hidden md:block">
                  <div className="font-serif text-2xl">30+</div>
                  <div className="text-xs font-semibold uppercase tracking-wider">5-Star Reviews</div>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Service Area */}
      <section className="py-20 lg:py-28 bg-navy">
        <div className="container">
          <AnimatedSection>
            <div className="text-center mb-12">
              <div className="gold-line mx-auto mb-4" />
              <h2 className="text-3xl md:text-4xl font-serif text-white mb-4">Areas We Serve</h2>
              <p className="text-white/70 text-lg max-w-2xl mx-auto">
                Proudly serving homeowners and businesses across the greater Seattle metropolitan area.
              </p>
            </div>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-3xl mx-auto">
            <AnimatedSection delay={100}>
              <div className="bg-white/5 border border-white/10 rounded-lg p-8">
                <h3 className="text-lg font-serif text-gold mb-4">North King County</h3>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_AREAS.northKing.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 bg-white/10 rounded text-white/80 text-sm"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <div className="bg-white/5 border border-white/10 rounded-lg p-8">
                <h3 className="text-lg font-serif text-gold mb-4">South Snohomish County</h3>
                <div className="flex flex-wrap gap-2">
                  {SERVICE_AREAS.southSnohomish.map((area) => (
                    <span
                      key={area}
                      className="px-3 py-1.5 bg-white/10 rounded text-white/80 text-sm"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 relative overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.cabinet} alt="Professional cabinet painting" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy/85" />
        </div>
        <div className="container relative text-center">
          <AnimatedSection>
            <div className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight mb-4">
              Let's Work Together
            </h2>
            <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
              Ready to experience the Medina Painting difference? Contact us today for a free, no-obligation estimate.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link
                href="/contact"
                className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy font-semibold px-8 py-4 rounded transition-all duration-300 text-base"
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
          </AnimatedSection>
        </div>
      </section>
    </>
  );
}
