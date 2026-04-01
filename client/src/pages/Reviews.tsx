// Design: Pacific Northwest Architectural — Elegant testimonial cards with editorial layout
import { Link } from "wouter";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { TESTIMONIALS, IMAGES, COMPANY } from "@/lib/data";
import { Star, Quote, ArrowRight, Phone } from "lucide-react";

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

// Full list of reviews including those not in the carousel
const ALL_REVIEWS = [
  ...TESTIMONIALS,
  {
    name: "Howard Putter",
    text: "Efrain and his crew just painted a desk I built as a Christmas present for my granddaughter. They worked through the issues and made the desk look perfect. All on time and on budget. These guys also painted my house several years ago. Still looks great.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Ben Squires",
    text: "Efrain and his team painted the exterior of my home. Efrain was great to work with. He was and is very knowledgeable and honest. He made a fair bid and the work was done well, on time and on budget. I was referred to Medina Painting by my son who was also pleased with his work.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Patty Smith",
    text: "Had a difficult project and was told by another company exactly how difficult it was going to be. This guy came in and said it wouldn't be a problem and did the job for far less than the other two bids. Very pleasant to work with and the job was done in less time than he told me it would be.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Betsy O'Kane",
    text: "Efrain and his team were amazing. His crew was on time and got the job done in the amount of time I was promised. When they were done his team did a final walk through to make sure I was completely satisfied. I have already referred them to 2 friends.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Annalies Klem",
    text: "Medina Painting painted my WHOLE house top to bottom before I moved in including my kitchen cabinets, fireplace, trim, stairwell and skylight area and all rooms. They did fantastic work and were timely and professional. I would recommend them highly.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Steve Burke",
    text: "A neighbor recommended Medina Painting and they did a fabulous job painting the interior of my home. My house looks fabulous! I highly recommend this hard working and very professional team.",
    rating: 5,
    source: "Google",
  },
  {
    name: "Stefany Phillips",
    text: "Clean and polite and on time. A great experience. Thanks!",
    rating: 5,
    source: "Google",
  },
  {
    name: "Mary Rodley",
    text: "Efrain and his crew did a great job painting the exterior of our townhouse. We are very pleased with the result. Efrain was very knowledgeable and experienced and was willing to explain everything his team was going to do. Would definitely recommend them.",
    rating: 5,
    source: "Google",
  },
];

export default function Reviews() {
  // Calculate stats
  const totalReviews = ALL_REVIEWS.length;
  const avgRating = (ALL_REVIEWS.reduce((sum, r) => sum + r.rating, 0) / totalReviews).toFixed(1);

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-20 lg:pt-40 lg:pb-28 overflow-hidden">
        <div className="absolute inset-0">
          <img src={IMAGES.cabinet} alt="Beautiful kitchen cabinets" className="w-full h-full object-cover" />
          <div className="absolute inset-0 bg-navy/85" />
        </div>
        <div className="container relative">
          <div className="max-w-2xl">
            <div className="gold-line mb-6" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-4">
              Customer Reviews
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Real feedback from real homeowners and businesses. Our reputation is built on the trust and satisfaction of every client we serve.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Bar */}
      <section className="bg-slate-bg border-b border-border">
        <div className="container py-10">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 text-center">
            <AnimatedSection>
              <div className="font-serif text-5xl text-navy mb-2">{avgRating}</div>
              <div className="flex gap-1 justify-center mb-2">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-gold text-gold" />
                ))}
              </div>
              <div className="text-charcoal-light text-sm">Average Rating</div>
            </AnimatedSection>
            <AnimatedSection delay={100}>
              <div className="font-serif text-5xl text-navy mb-2">{totalReviews}+</div>
              <div className="text-charcoal-light text-sm">Verified Reviews</div>
            </AnimatedSection>
            <AnimatedSection delay={200}>
              <div className="font-serif text-5xl text-navy mb-2">100%</div>
              <div className="text-charcoal-light text-sm">Would Recommend</div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Reviews Grid */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {ALL_REVIEWS.map((review, i) => (
              <AnimatedSection key={i} delay={(i % 3) * 100}>
                <div className="bg-white border border-border rounded-lg p-7 h-full flex flex-col shadow-sm hover:shadow-md transition-shadow duration-300">
                  <Quote className="w-8 h-8 text-gold/20 mb-4 shrink-0" />
                  <div className="flex gap-1 mb-4 shrink-0">
                    {Array.from({ length: review.rating }).map((_, j) => (
                      <Star key={j} className="w-4 h-4 fill-gold text-gold" />
                    ))}
                  </div>
                  <p className="text-charcoal text-sm leading-relaxed flex-1 mb-6">
                    "{review.text}"
                  </p>
                  <div className="border-t border-border pt-4 shrink-0">
                    <div className="flex items-center justify-between">
                      <div>
                        <div className="font-semibold text-navy text-sm">{review.name}</div>
                        {(review as any).title && (
                          <div className="text-charcoal-light text-xs">{(review as any).title}</div>
                        )}
                      </div>
                      <div className="flex items-center gap-1.5">
                        <div className="w-5 h-5 bg-navy/10 rounded-full flex items-center justify-center">
                          <span className="text-[10px] font-bold text-navy">G</span>
                        </div>
                        <span className="text-charcoal-light text-xs">{review.source}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 lg:py-24 bg-navy">
        <div className="container text-center">
          <AnimatedSection>
            <div className="gold-line mx-auto mb-6" />
            <h2 className="text-3xl md:text-4xl font-serif text-white leading-tight mb-4">
              Join Our Family of Satisfied Customers
            </h2>
            <p className="text-white/70 text-lg max-w-xl mx-auto mb-8">
              Experience the Medina Painting difference. Get your free, no-obligation estimate today.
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
