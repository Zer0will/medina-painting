// Design: Pacific Northwest Architectural — Clean form with editorial layout, map embed
import { useState } from "react";
import { useScrollAnimation } from "@/hooks/useScrollAnimation";
import { COMPANY, SERVICE_AREAS, IMAGES } from "@/lib/data";
import {
  Phone,
  Mail,
  MapPin,
  Clock,
  Shield,
  CheckCircle,
  Send,
} from "lucide-react";
import { useSearch } from "wouter";
import { sendEstimate } from "@/lib/inquiry";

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

export default function Contact() {
  const query = useSearch();
  const requestedService = new URLSearchParams(query).get("service") || "";
  const serviceAliases: Record<string, string> = { "color-consultation": "color", "deck-staining": "deck" };
  const service = serviceAliases[requestedService] || requestedService;
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim() || "";
  const [error, setError] = useState("");
  const [draftOpened, setDraftOpened] = useState(false);
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    projectType: ["interior", "exterior", "cabinet", "commercial", "deck", "color", "other"].includes(service) ? service : "",
    address: "",
    timeline: "",
    message: "",
  });
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (submitting) return;
    setError("");
    if (!endpoint) {
      const body = Object.entries(formData).map(([key, value]) => `${key}: ${value}`).join("\n");
      window.location.href = `mailto:${COMPANY.email}?subject=${encodeURIComponent("Painting estimate request")}&body=${encodeURIComponent(body)}`;
      setDraftOpened(true);
      return;
    }
    setSubmitting(true);
    try {
      await sendEstimate(endpoint, formData);
      setSubmitted(true);
    } catch {
      setError("Your request could not be sent. Please try again or use the email and phone links below. Your details are still here.");
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <>
      {/* Hero */}
      <section className="relative pt-28 pb-12 lg:pt-36 lg:pb-16 overflow-hidden">
        <div className="absolute inset-0">
          <img
            src={IMAGES.hero}
            alt="Beautiful painted home"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-navy/85" />
        </div>
        <div className="container relative">
          <div className="max-w-2xl">
            <div className="gold-line mb-6" />
            <h1 className="text-4xl md:text-5xl lg:text-6xl font-serif text-white leading-tight mb-4">
              Get a Free Estimate
            </h1>
            <p className="text-white/70 text-lg leading-relaxed">
              Ready to transform your space? Fill out the form below or give us
              a call to discuss your project.
            </p>
          </div>
        </div>
      </section>

      {/* Form + Contact Info */}
      <section className="py-16 lg:py-24">
        <div className="container">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12 lg:gap-16">
            {/* Form */}
            <div className="lg:col-span-3">
              <AnimatedSection>
                <div className="bg-white border border-border rounded-lg p-5 sm:p-8 lg:p-10 shadow-sm">
                  <h2 className="text-2xl font-serif text-navy mb-2">
                    Request Your Free Estimate
                  </h2>
                  <p className="text-charcoal-light text-sm mb-8">
                    {endpoint ? "Tell us about your project to request an estimate." : "Fill in your project details, then open an email draft. You send the request from your email app."}
                  </p>

                  {submitted ? (
                    <div role="status" className="text-center py-12">
                      <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                        <CheckCircle className="w-8 h-8 text-green-600" />
                      </div>
                      <h3 className="text-xl font-serif text-navy mb-2">
                        Thank You!
                      </h3>
                      <p className="text-charcoal-light">
                        Your request was sent successfully. Medina Painting can follow up using your contact details.
                      </p>
                    </div>
                  ) : (
                    <form onSubmit={handleSubmit} aria-busy={submitting} className="space-y-5">
                      {error && <p role="alert" className="text-red-700 text-sm">{error}</p>}
                      {draftOpened && <p role="status" className="text-navy text-sm">Your email app should open with a draft. Press Send there to deliver it. If it did not open, email {COMPANY.email} or call {COMPANY.phone}.</p>}
                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="estimate-name" className="block text-sm font-medium text-navy mb-1.5">
                            Full Name *
                          </label>
                          <input
                            type="text"
                            id="estimate-name"
                            name="name"
                            autoComplete="name"
                            required
                            value={formData.name}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-border rounded bg-slate-bg text-charcoal text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold outline-none transition-all"
                            placeholder="Your name"
                          />
                        </div>
                        <div>
                          <label htmlFor="estimate-phone" className="block text-sm font-medium text-navy mb-1.5">
                            Phone Number *
                          </label>
                          <input
                            type="tel"
                            id="estimate-phone"
                            name="phone"
                            autoComplete="tel"
                            required
                            value={formData.phone}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-border rounded bg-slate-bg text-charcoal text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold outline-none transition-all"
                            placeholder="(206) 555-0123"
                          />
                        </div>
                      </div>

                      <div>
                        <label htmlFor="estimate-email" className="block text-sm font-medium text-navy mb-1.5">
                            Email Address *
                        </label>
                        <input
                          type="email"
                          id="estimate-email"
                            name="email"
                            autoComplete="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-border rounded bg-slate-bg text-charcoal text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold outline-none transition-all"
                          placeholder="your@email.com"
                        />
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        <div>
                          <label htmlFor="estimate-projectType" className="block text-sm font-medium text-navy mb-1.5">
                            Project Type
                          </label>
                          <select
                            id="estimate-projectType"
                            name="projectType"
                            value={formData.projectType}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-border rounded bg-slate-bg text-charcoal text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold outline-none transition-all"
                          >
                            <option value="">Select a service</option>
                            <option value="interior">Interior Painting</option>
                            <option value="exterior">Exterior Painting</option>
                            <option value="cabinet">Cabinet Painting</option>
                            <option value="commercial">
                              Commercial Painting
                            </option>
                            <option value="deck">Deck & Fence Staining</option>
                            <option value="color">Color Consultation</option>
                            <option value="other">Other</option>
                          </select>
                        </div>
                        <div>
                          <label htmlFor="estimate-timeline" className="block text-sm font-medium text-navy mb-1.5">
                            Preferred Timeline
                          </label>
                          <select
                            id="estimate-timeline"
                            name="timeline"
                            value={formData.timeline}
                            onChange={handleChange}
                            className="w-full px-4 py-3 border border-border rounded bg-slate-bg text-charcoal text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold outline-none transition-all"
                          >
                            <option value="">Select timeline</option>
                            <option value="asap">As soon as possible</option>
                            <option value="1-2weeks">1-2 weeks</option>
                            <option value="1month">Within a month</option>
                            <option value="flexible">Flexible</option>
                          </select>
                        </div>
                      </div>

                      <div>
                        <label htmlFor="estimate-address" className="block text-sm font-medium text-navy mb-1.5">
                            Property Address
                        </label>
                        <input
                          type="text"
                          id="estimate-address"
                            name="address"
                            autoComplete="street-address"
                          value={formData.address}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-border rounded bg-slate-bg text-charcoal text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold outline-none transition-all"
                          placeholder="Street address, city, state"
                        />
                      </div>

                      <div>
                        <label htmlFor="estimate-message" className="block text-sm font-medium text-navy mb-1.5">
                            Project Details
                        </label>
                        <textarea
                          id="estimate-message"
                            name="message"
                          rows={4}
                          value={formData.message}
                          onChange={handleChange}
                          className="w-full px-4 py-3 border border-border rounded bg-slate-bg text-charcoal text-sm focus:ring-2 focus:ring-gold/50 focus:border-gold outline-none transition-all resize-none"
                          placeholder="Tell us about your project — rooms, surfaces, special requirements..."
                        />
                      </div>

                      <button
                        type="submit"
                        disabled={submitting}
                        className="w-full bg-gold hover:bg-gold-dark text-navy font-semibold py-4 rounded transition-all duration-300 flex items-center justify-center gap-2 text-base disabled:opacity-60"
                      >
                        {submitting ? (
                          "Sending..."
                        ) : (
                          <>
                            {endpoint ? "Send request" : "Open email draft"}
                            <Send className="w-4 h-4" />
                          </>
                        )}
                      </button>
                    </form>
                  )}
                </div>
              </AnimatedSection>
            </div>

            {/* Contact Info Sidebar */}
            <div className="lg:col-span-2">
              <AnimatedSection delay={200}>
                <div className="space-y-8">
                  {/* Direct Contact */}
                  <div>
                    <h3 className="text-lg font-serif text-navy mb-4">
                      Contact Us Directly
                    </h3>
                    <div className="space-y-4">
                      <a
                        href={`tel:${COMPANY.phone.replace(/[^0-9]/g, "")}`}
                        className="flex items-center gap-4 p-4 bg-slate-bg rounded-lg hover:bg-navy/5 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                          <Phone className="w-5 h-5 text-gold" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-navy">
                            {COMPANY.phone}
                          </div>
                          <div className="text-xs text-charcoal-light">
                            Call or text anytime
                          </div>
                        </div>
                      </a>
                      <a
                        href={`mailto:${COMPANY.email}`}
                        className="flex items-center gap-4 p-4 bg-slate-bg rounded-lg hover:bg-navy/5 transition-colors group"
                      >
                        <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                          <Mail className="w-5 h-5 text-gold" />
                        </div>
                        <div>
                          <div className="text-sm font-medium text-navy">
                            {COMPANY.email}
                          </div>
                          <div className="text-xs text-charcoal-light">
                            Email your project details
                          </div>
                        </div>
                      </a>
                    </div>
                  </div>

                  {/* Business Hours */}
                  <div>
                    <h3 className="text-lg font-serif text-navy mb-4">
                      Business Hours
                    </h3>
                    <div className="flex items-start gap-4 p-4 bg-slate-bg rounded-lg">
                      <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                        <Clock className="w-5 h-5 text-gold" />
                      </div>
                      <div className="text-sm">
                        <div className="flex justify-between gap-6 mb-1">
                          <span className="text-charcoal">Mon – Fri</span>
                          <span className="text-navy font-medium">
                            7:00 AM – 6:00 PM
                          </span>
                        </div>
                        <div className="flex justify-between gap-6 mb-1">
                          <span className="text-charcoal">Saturday</span>
                          <span className="text-navy font-medium">
                            8:00 AM – 4:00 PM
                          </span>
                        </div>
                        <div className="flex justify-between gap-6">
                          <span className="text-charcoal">Sunday</span>
                          <span className="text-charcoal-light">Closed</span>
                        </div>
                      </div>
                    </div>
                  </div>

                  {/* Service Areas */}
                  <div>
                    <h3 className="text-lg font-serif text-navy mb-4">
                      Service Areas
                    </h3>
                    <div className="flex items-start gap-4 p-4 bg-slate-bg rounded-lg">
                      <div className="w-10 h-10 bg-gold/10 rounded-full flex items-center justify-center shrink-0">
                        <MapPin className="w-5 h-5 text-gold" />
                      </div>
                      <div className="text-sm">
                        <p className="font-medium text-navy mb-1">
                          North King County
                        </p>
                        <p className="text-charcoal-light text-xs mb-3">
                          {SERVICE_AREAS.northKing.join(", ")}
                        </p>
                        <p className="font-medium text-navy mb-1">
                          South Snohomish County
                        </p>
                        <p className="text-charcoal-light text-xs">
                          {SERVICE_AREAS.southSnohomish.join(", ")}
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Trust */}
                  <div className="flex items-center gap-3 p-4 bg-navy/5 rounded-lg">
                    <Shield className="w-5 h-5 text-gold shrink-0" />
                    <div className="text-sm">
                      <span className="font-medium text-navy">
                        Licensed, Bonded & Insured
                      </span>
                      <span className="text-charcoal-light">
                        {" "}
                        — LIC# {COMPANY.license}
                      </span>
                    </div>
                  </div>
                </div>
              </AnimatedSection>
            </div>
          </div>
        </div>
      </section>

      {/* Map */}
      <section className="h-[400px] lg:h-[500px] relative">
        <iframe
          title="Medina Painting Inc. service area"
          src="https://maps.google.com/maps?q=Edmonds+WA&output=embed"
          width="100%"
          height="100%"
          style={{ border: 0 }}
          allowFullScreen
          loading="lazy"
          referrerPolicy="no-referrer-when-downgrade"
          className="w-full h-full"
        />
      </section>
    </>
  );
}
