// Reusable section heading with gold line accent and optional subtitle
import { useScrollAnimation } from "@/hooks/useScrollAnimation";

interface SectionHeadingProps {
  title: string;
  subtitle?: string;
  align?: "left" | "center";
  light?: boolean;
}

export default function SectionHeading({
  title,
  subtitle,
  align = "center",
  light = false,
}: SectionHeadingProps) {
  const { ref, isVisible } = useScrollAnimation();

  return (
    <div
      ref={ref}
      className={`mb-12 lg:mb-16 transition-all duration-700 ${
        isVisible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-8"
      } ${align === "center" ? "text-center" : "text-left"}`}
    >
      <div
        className={`gold-line mb-4 ${align === "center" ? "mx-auto" : ""}`}
      />
      <h2
        className={`text-3xl md:text-4xl lg:text-5xl font-serif leading-tight mb-4 ${
          light ? "text-white" : "text-navy"
        }`}
      >
        {title}
      </h2>
      {subtitle && (
        <p
          className={`text-base md:text-lg max-w-2xl leading-relaxed ${
            align === "center" ? "mx-auto" : ""
          } ${light ? "text-white/70" : "text-charcoal-light"}`}
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
