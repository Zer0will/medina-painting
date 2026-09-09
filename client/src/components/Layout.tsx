import { ReactNode, useEffect } from "react";
import { useLocation } from "wouter";
import Navbar from "./Navbar";
import Footer from "./Footer";

export default function Layout({ children }: { children: ReactNode }) {
  const [location] = useLocation();

  useEffect(() => {
    const pages: Record<string, [string, string]> = {
      "/": ["Professional Painting in Seattle & Edmonds", "Explore residential and commercial painting services from Medina Painting Inc."],
      "/about": ["About Medina Painting", "Meet the team and learn about our preparation, process, and service areas."],
      "/services": ["Painting Services", "Explore interior, exterior, cabinet, commercial, color consultation, and deck-staining services."],
      "/gallery": ["Painting Gallery & Inspiration", "Explore finishes, representative design imagery, and painting project examples."],
      "/reviews": ["Selected Client Reviews", "Read selected client feedback and contact Medina Painting about your project."],
      "/contact": ["Request a Painting Estimate", "Share your painting project details or contact Medina Painting by phone or email."],
    };
    const page = pages[location] || ["Page Not Found", "Explore Medina Painting services or return to the homepage."];
    document.title = `${page[0]} | Medina Painting Inc.`;
    document.querySelector('meta[name="description"]')?.setAttribute("content", page[1]);
    const target = document.getElementById(decodeURIComponent(window.location.hash.slice(1)));
    if (target) target.scrollIntoView({ block: "start" });
    else window.scrollTo({ top: 0, behavior: "instant" });
  }, [location]);

  return (
    <div className="min-h-screen flex flex-col">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <Navbar />
      <main id="main-content" tabIndex={-1} className="flex-1">{children}</main>
      <Footer />
    </div>
  );
}
