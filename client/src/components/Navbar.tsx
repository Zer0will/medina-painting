// Design: Pacific Northwest Architectural — Sticky nav with gold accent, serif logo, clean links
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { COMPANY, NAV_LINKS, IMAGES } from "@/lib/data";
import { Phone, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => { document.body.style.overflow = ""; };
  }, [mobileOpen]);

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled
          ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="container flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-3 group shrink-0">
          <img
            src={IMAGES.logoIcon}
            alt="Medina Painting"
            className={`h-10 w-10 object-contain transition-all duration-300 ${
              scrolled ? "" : "brightness-0 invert"
            }`}
          />
          <div className="flex flex-col">
            <span
              className={`font-serif text-xl leading-tight transition-colors duration-300 ${
                scrolled ? "text-navy" : "text-white"
              }`}
            >
              Medina Painting
            </span>
            <span
              className={`text-[10px] tracking-[0.2em] uppercase transition-colors duration-300 ${
                scrolled ? "text-gold" : "text-gold-light"
              }`}
            >
              Est. 2010
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden lg:flex items-center gap-8">
          {NAV_LINKS.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={`text-sm tracking-wide uppercase transition-all duration-300 relative group ${
                location === link.href
                  ? scrolled
                    ? "text-navy font-semibold"
                    : "text-white font-semibold"
                  : scrolled
                  ? "text-charcoal hover:text-navy"
                  : "text-white/80 hover:text-white"
              }`}
            >
              {link.label}
              <span
                className={`absolute -bottom-1 left-0 h-0.5 bg-gold transition-all duration-300 ${
                  location === link.href ? "w-full" : "w-0 group-hover:w-full"
                }`}
              />
            </Link>
          ))}
        </div>

        {/* Phone + CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href={`tel:${COMPANY.phone.replace(/[^0-9]/g, "")}`}
            className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
              scrolled ? "text-charcoal" : "text-white/90"
            }`}
          >
            <Phone className="w-4 h-4" />
            {COMPANY.phone}
          </a>
          <Link
            href="/contact"
            className="bg-gold hover:bg-gold-dark text-navy font-semibold text-sm px-5 py-2.5 rounded transition-all duration-300 hover:shadow-lg"
          >
            Free Estimate
          </Link>
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className={`lg:hidden p-2 z-50 relative transition-colors ${
            scrolled && !mobileOpen ? "text-navy" : "text-white"
          }`}
          aria-label="Toggle menu"
        >
          {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Mobile Menu */}
      <div
        className={`lg:hidden fixed inset-0 top-0 bg-navy z-40 transition-all duration-500 ${
          mobileOpen ? "opacity-100 pointer-events-auto" : "opacity-0 pointer-events-none"
        }`}
      >
        <div className="container pt-24 pb-8">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-2xl font-serif py-3 border-b border-white/10 transition-colors ${
                  location === link.href
                    ? "text-gold"
                    : "text-white/80 hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4">
            <a
              href={`tel:${COMPANY.phone.replace(/[^0-9]/g, "")}`}
              className="flex items-center gap-3 text-white/90 text-lg"
            >
              <Phone className="w-5 h-5 text-gold" />
              {COMPANY.phone}
            </a>
            <Link
              href="/contact"
              className="bg-gold text-navy font-semibold text-center py-3 rounded text-lg"
            >
              Get a Free Estimate
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
