import { Link } from "wouter";
import { ArrowRight, Home } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen flex items-center justify-center pt-20">
      <div className="container text-center py-20">
        <div className="gold-line mx-auto mb-6" />
        <h1 className="text-8xl md:text-9xl font-serif text-navy/10 leading-none mb-4">404</h1>
        <h2 className="text-2xl md:text-3xl font-serif text-navy mb-4">Page Not Found</h2>
        <p className="text-charcoal-light text-lg max-w-md mx-auto mb-8">
          Sorry, the page you're looking for doesn't exist or has been moved.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Link
            href="/"
            className="inline-flex items-center justify-center gap-2 bg-navy hover:bg-navy-dark text-white font-semibold px-6 py-3 rounded transition-all duration-300 text-sm"
          >
            <Home className="w-4 h-4" />
            Back to Home
          </Link>
          <Link
            href="/contact"
            className="inline-flex items-center justify-center gap-2 bg-gold hover:bg-gold-dark text-navy font-semibold px-6 py-3 rounded transition-all duration-300 text-sm"
          >
            Contact Us
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>
      </div>
    </div>
  );
}
