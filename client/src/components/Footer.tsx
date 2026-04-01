// Design: Pacific Northwest Architectural — Navy background, gold accents, editorial layout
import { Link } from "wouter";
import { COMPANY, SERVICE_AREAS, NAV_LINKS, SERVICES } from "@/lib/data";
import { Phone, Mail, MapPin, Shield, ExternalLink } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-navy text-white">
      {/* Main Footer */}
      <div className="container py-16 lg:py-20">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Company Info */}
          <div className="lg:col-span-1">
            <div className="flex items-center gap-3 mb-6">
              <img
                src="/logo.png"
                alt="Medina Painting logo"
                className="w-10 h-10 object-contain rounded bg-white p-0.5"
              />
              <div>
                <div className="font-serif text-xl">Medina Painting</div>
                <div className="text-[10px] tracking-[0.2em] uppercase text-gold">
                  Est. 2010
                </div>
              </div>
            </div>
            <p className="text-white/70 text-sm leading-relaxed mb-6">
              {COMPANY.description}
            </p>
            <div className="flex items-center gap-2 text-gold text-sm">
              <Shield className="w-4 h-4" />
              <span>LIC# {COMPANY.license}</span>
            </div>
            <p className="text-white/50 text-xs mt-1 ml-6">
              Licensed, Bonded & Insured
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-gold text-sm tracking-[0.15em] uppercase mb-6 font-sans font-semibold">
              Quick Links
            </h4>
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map(link => (
                <Link
                  key={link.href}
                  href={link.href}
                  className="text-white/70 hover:text-white text-sm transition-colors duration-200 hover:translate-x-1 inline-flex items-center gap-1"
                >
                  {link.label}
                </Link>
              ))}
            </div>
          </div>

          {/* Services */}
          <div>
            <h4 className="text-gold text-sm tracking-[0.15em] uppercase mb-6 font-sans font-semibold">
              Our Services
            </h4>
            <div className="flex flex-col gap-3">
              {SERVICES.map(service => (
                <Link
                  key={service.id}
                  href="/services"
                  className="text-white/70 hover:text-white text-sm transition-colors duration-200"
                >
                  {service.title}
                </Link>
              ))}
            </div>
          </div>

          {/* Contact & Service Areas */}
          <div>
            <h4 className="text-gold text-sm tracking-[0.15em] uppercase mb-6 font-sans font-semibold">
              Contact Us
            </h4>
            <div className="flex flex-col gap-4">
              <a
                href={`tel:${COMPANY.phone.replace(/[^0-9]/g, "")}`}
                className="flex items-center gap-3 text-white/80 hover:text-white text-sm transition-colors"
              >
                <Phone className="w-4 h-4 text-gold shrink-0" />
                {COMPANY.phone}
              </a>
              <a
                href={`mailto:${COMPANY.email}`}
                className="flex items-center gap-3 text-white/80 hover:text-white text-sm transition-colors"
              >
                <Mail className="w-4 h-4 text-gold shrink-0" />
                {COMPANY.email}
              </a>
              <div className="flex items-start gap-3 text-white/80 text-sm">
                <MapPin className="w-4 h-4 text-gold shrink-0 mt-0.5" />
                <div>
                  <p className="font-medium text-white/90 mb-1">
                    Service Areas
                  </p>
                  <p className="text-white/60 text-xs leading-relaxed">
                    {SERVICE_AREAS.northKing.join(", ")},{" "}
                    {SERVICE_AREAS.southSnohomish.join(", ")}
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Bar */}
      <div className="border-t border-white/10">
        <div className="container py-6 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/40 text-xs">
            &copy; {new Date().getFullYear()} {COMPANY.name} All rights
            reserved.
          </p>
          <div className="flex items-center gap-6">
            <a
              href="https://www.google.com/maps/place/Medina+Painting+Inc"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white/70 text-xs flex items-center gap-1 transition-colors"
            >
              Google <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.facebook.com/medinapaintinginc"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white/70 text-xs flex items-center gap-1 transition-colors"
            >
              Facebook <ExternalLink className="w-3 h-3" />
            </a>
            <a
              href="https://www.yelp.com/biz/medina-painting-lynnwood"
              target="_blank"
              rel="noopener noreferrer"
              className="text-white/40 hover:text-white/70 text-xs flex items-center gap-1 transition-colors"
            >
              Yelp <ExternalLink className="w-3 h-3" />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
