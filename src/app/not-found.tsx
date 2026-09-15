import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Page Not Found | Brifford Media",
  description: "The page you\u2019re looking for doesn\u2019t exist. Explore our photography services, portfolio, or get in touch.",
  robots: { index: false, follow: true },
};

export default function NotFound() {
  return (
    <main className="min-h-screen bg-[#0A0A0A] flex items-center justify-center px-4">
      <div className="text-center max-w-lg">
        {/* 404 Display */}
        <p className="font-heading text-[120px] md:text-[160px] font-bold text-gold/20 leading-none select-none">
          404
        </p>
        <h1 className="heading-display text-3xl md:text-4xl mb-4 -mt-4">
          Page Not Found
        </h1>
        <p className="text-body text-lg mb-10">
          The page you&apos;re looking for doesn&apos;t exist or may have moved.
          Let&apos;s get you back on track.
        </p>

        {/* Quick Links */}
        <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
          <Link href="/" className="btn-primary">
            <span>Back to Home</span>
          </Link>
          <Link
            href="/portfolio"
            className="px-6 py-3 border border-brand-border rounded-md text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300 text-sm uppercase tracking-wider"
          >
            View Portfolio
          </Link>
        </div>

        {/* Helpful links */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-sm">
          {[
            { href: "/services", label: "Services" },
            { href: "/pricing", label: "Pricing" },
            { href: "/blog", label: "Blog" },
            { href: "/films", label: "Films" },
            { href: "/contact", label: "Contact" },
            { href: "/book", label: "Book a Session" },
          ].map(({ href, label }) => (
            <Link
              key={href}
              href={href}
              className="px-4 py-2 rounded-lg border border-brand-border text-brand-text-muted hover:text-gold hover:border-gold/30 transition-colors text-center"
            >
              {label}
            </Link>
          ))}
        </div>
      </div>
    </main>
  );
}
