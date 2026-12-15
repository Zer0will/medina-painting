// Design: Pacific Northwest Architectural — Sticky nav with gold accent, serif logo, clean links
import { useState, useEffect } from "react";
import { Link, useLocation } from "wouter";
import { COMPANY, NAV_LINKS } from "@/lib/data";
import { Phone, Menu, X } from "lucide-react";

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [location] = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  useEffect(() => {
    const onKey = (event: KeyboardEvent) => { if (event.key === "Escape") setMobileOpen(false); };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = mobileOpen ? "hidden" : "";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [mobileOpen]);

  return (
    <>
      {/* ── Nav bar ── */}
      <nav
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          scrolled
            ? "bg-white/95 backdrop-blur-md shadow-lg py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container flex items-center justify-between">
          {/* Logo */}
          <Link href="/" className="flex items-center gap-3 group">
            <img
              src="/logo.png"
              alt="Medina Painting logo"
              className={`w-10 h-10 object-contain rounded transition-all duration-500 ${
                scrolled ? "" : "bg-white p-0.5"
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
            {NAV_LINKS.map(link => (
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
                      : "text-white hover:text-white"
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

          {/* Phone + CTA (desktop) */}
          <div className="hidden lg:flex items-center gap-4">
            <a
              href={`tel:${COMPANY.phone.replace(/[^0-9]/g, "")}`}
              className={`flex items-center gap-2 text-sm transition-colors duration-300 ${
                scrolled ? "text-charcoal" : "text-white"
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

          {/* Hamburger — only visible when menu is closed */}
          <button
            onClick={() => setMobileOpen(true)}
            className={`lg:hidden p-2 transition-colors duration-300 ${
              scrolled ? "text-navy" : "text-white"
            }`}
            aria-label="Open menu"
            aria-expanded={mobileOpen}
            aria-controls="mobile-navigation"
          >
            <Menu className="w-6 h-6" />
          </button>
        </div>
      </nav>

      {/* ── Mobile overlay — z-[60] sits above the nav bar ── */}
      <div
        id="mobile-navigation"
        aria-hidden={!mobileOpen}
        inert={!mobileOpen}
        className={`lg:hidden fixed inset-0 bg-navy z-[60] transition-all duration-500 ${
          mobileOpen
            ? "opacity-100 pointer-events-auto translate-y-0"
            : "opacity-0 pointer-events-none -translate-y-2"
        }`}
      >
        {/* Overlay top bar — logo + close button */}
        <div className="container flex items-center justify-between py-5">
          <Link href="/" className="flex items-center gap-3">
            <img
              src="/logo.png"
              alt="Medina Painting logo"
              className="w-10 h-10 object-contain rounded bg-white p-0.5"
            />
            <div className="flex flex-col">
              <span className="font-serif text-xl leading-tight text-white">
                Medina Painting
              </span>
              <span className="text-[10px] tracking-[0.2em] uppercase text-gold-light">
                Est. 2010
              </span>
            </div>
          </Link>
          <button
            onClick={() => setMobileOpen(false)}
            className="p-2 text-white/70 hover:text-white transition-colors"
            aria-label="Close menu"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        <div className="container pt-4 pb-8">
          <div className="flex flex-col gap-1">
            {NAV_LINKS.map(link => (
              <Link
                key={link.href}
                href={link.href}
                className={`text-2xl font-serif py-3 border-b border-white/10 transition-colors ${
                  location === link.href
                    ? "text-gold"
                    : "text-white hover:text-white"
                }`}
              >
                {link.label}
              </Link>
            ))}
          </div>
          <div className="mt-8 flex flex-col gap-4">
            <a
              href={`tel:${COMPANY.phone.replace(/[^0-9]/g, "")}`}
              className="flex items-center gap-3 text-white text-lg"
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
    </>
  );
}
