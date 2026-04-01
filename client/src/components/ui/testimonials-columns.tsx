import React from "react";
import { motion } from "framer-motion";
import { Star } from "lucide-react";

export interface Testimonial {
  text: string;
  name: string;
  role: string;
  image: string;
  rating: number;
  source: string;
}

export function TestimonialsColumn({
  className,
  testimonials,
  duration = 10,
}: {
  className?: string;
  testimonials: Testimonial[];
  duration?: number;
}) {
  return (
    <div className={className}>
      <motion.div
        animate={{ translateY: "-50%" }}
        transition={{
          duration,
          repeat: Infinity,
          ease: "linear",
          repeatType: "loop",
        }}
        className="flex flex-col gap-6 pb-6"
      >
        {[...new Array(2)].map((_, idx) => (
          <React.Fragment key={idx}>
            {testimonials.map((t, i) => (
              <div
                key={i}
                className="p-6 rounded-2xl border border-border bg-white shadow-sm shadow-navy/5 max-w-xs w-full"
              >
                {/* Stars */}
                <div className="flex gap-0.5 mb-3">
                  {Array.from({ length: t.rating }).map((_, j) => (
                    <Star key={j} className="w-3.5 h-3.5 fill-gold text-gold" />
                  ))}
                </div>

                <p className="text-charcoal text-sm leading-relaxed">
                  "{t.text}"
                </p>

                <div className="flex items-center gap-3 mt-5 pt-4 border-t border-border">
                  <img
                    src={t.image}
                    alt={t.name}
                    width={36}
                    height={36}
                    className="w-9 h-9 rounded-full object-cover"
                  />
                  <div>
                    <div className="font-semibold text-navy text-sm leading-tight">
                      {t.name}
                    </div>
                    <div className="text-charcoal-light text-xs mt-0.5">
                      {t.role}
                    </div>
                  </div>
                  <div className="ml-auto">
                    <span className="text-[10px] font-semibold text-gold uppercase tracking-wider">
                      {t.source}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </React.Fragment>
        ))}
      </motion.div>
    </div>
  );
}
