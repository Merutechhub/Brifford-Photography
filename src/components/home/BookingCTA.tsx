"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { Camera, ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface BookingCTAProps {
  settings: Record<string, string>;
}

export default function BookingCTA({ settings }: BookingCTAProps) {
  const { ref, isInView } = useInView({ threshold: 0.2 });

  const label = settings.cta_label || "Ready to Create Something Beautiful?";
  const headline = settings.cta_headline || "Let's Capture Your Story";
  const body =
    settings.cta_body ||
    "Whether it's your wedding day, a corporate event, or a personal shoot — we're here to create timeless memories that you'll cherish forever.";
  const primaryText = settings.cta_primary_text || "Book Your Session";
  const primaryHref = settings.cta_primary_href || "/book";
  const secondaryText = settings.cta_secondary_text || "Explore Portfolio";
  const secondaryHref = settings.cta_secondary_href || "/portfolio";
  const bgImage =
    settings.cta_bg_image ||
    "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=1920&q=80";

  // Split headline at highlighted word if it contains a known keyword
  const highlightWord = "Story";
  const headlineParts = headline.includes(highlightWord)
    ? headline.split(highlightWord)
    : null;

  return (
    <section className="relative py-32 overflow-hidden" ref={ref}>
      <div
        className="absolute inset-0 bg-cover bg-center bg-fixed"
        style={{ backgroundImage: `url('${bgImage}')` }}
      />
      <div className="absolute inset-0 bg-black/70" />
      <div className="absolute inset-0 bg-gradient-to-r from-[#C8944A]/10 to-transparent" />

      <div className="relative z-10 container-custom text-center">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 1 }}
        >
          <div className="w-16 h-16 mx-auto mb-8 rounded-full border border-gold/30 flex items-center justify-center">
            <Camera size={28} className="text-gold" />
          </div>

          <p className="label-caps mb-4">{label}</p>

          <h2 className="heading-display text-4xl md:text-6xl lg:text-7xl mb-6 max-w-4xl mx-auto">
            {headlineParts ? (
              <>
                {headlineParts[0]}
                <span className="text-gold-gradient">{highlightWord}</span>
                {headlineParts[1]}
              </>
            ) : (
              headline
            )}
          </h2>

          <p className="text-body text-lg max-w-2xl mx-auto mb-10">{body}</p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link href={primaryHref} className="btn-primary text-lg px-8 py-4">
              <span className="flex items-center gap-2">
                {primaryText}
                <ArrowRight size={18} />
              </span>
            </Link>
            <Link href={secondaryHref} className="btn-outline text-lg px-8 py-4">
              {secondaryText}
            </Link>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
