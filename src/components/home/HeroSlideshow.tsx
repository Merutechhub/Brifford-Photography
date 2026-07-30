"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";
import type { HeroSlide } from "@/actions/settings";
import { heroSlides as staticSlides } from "@/lib/data";

interface HeroSlideshowProps {
  slides: HeroSlide[];
  settings: Record<string, string>;
}

// Map DB rows to display shape
function toDisplaySlide(slide: HeroSlide) {
  return {
    id: slide.id ?? "",
    image: slide.image_url,
    title: slide.title,
    subtitle: slide.subtitle ?? "",
  };
}

// Fallback static slides
const fallback = staticSlides;

export default function HeroSlideshow({ slides, settings }: HeroSlideshowProps) {
  const displaySlides = slides.length > 0 ? slides.filter((s) => s.is_active).map(toDisplaySlide) : fallback;
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);

  const goToSlide = useCallback(
    (index: number) => {
      if (isTransitioning) return;
      setIsTransitioning(true);
      setCurrent(index);
      setTimeout(() => setIsTransitioning(false), 1200);
    },
    [isTransitioning]
  );

  const nextSlide = useCallback(() => {
    goToSlide((current + 1) % displaySlides.length);
  }, [current, goToSlide, displaySlides.length]);

  const prevSlide = useCallback(() => {
    goToSlide((current - 1 + displaySlides.length) % displaySlides.length);
  }, [current, goToSlide, displaySlides.length]);

  useEffect(() => {
    const timer = setInterval(nextSlide, 6000);
    return () => clearInterval(timer);
  }, [nextSlide]);

  if (displaySlides.length === 0) return null;

  const slide = displaySlides[current];
  const primaryText = settings.hero_cta_primary_text || "View Portfolio";
  const primaryHref = settings.hero_cta_primary_href || "/portfolio";
  const secondaryText = settings.hero_cta_secondary_text || "Book Session";
  const secondaryHref = settings.hero_cta_secondary_href || "/book";

  return (
    <section className="relative h-screen w-full overflow-hidden">
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, scale: 1.1 }}
          animate={{ opacity: 1, scale: 1 }}
          exit={{ opacity: 0, scale: 1.05 }}
          transition={{ duration: 1.2, ease: [0.16, 1, 0.3, 1] }}
          className="absolute inset-0"
        >
          <Image
            src={slide.image}
            alt={slide.title || "Brifford Photography"}
            fill
            className="object-cover"
            priority={current === 0}
            sizes="100vw"
            unoptimized
          />
          <motion.div
            className="absolute inset-0"
            animate={{ scale: [1, 1.05] }}
            transition={{ duration: 6, ease: "linear" }}
          />
        </motion.div>
      </AnimatePresence>

      <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/20 to-black/70 z-10" />
      <div className="absolute inset-0 bg-gradient-to-r from-black/40 to-transparent z-10" />

      <div className="relative z-20 h-full flex flex-col items-center justify-center text-center px-4">
        <AnimatePresence mode="wait">
          <motion.p
            key={`sub-${current}`}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="label-caps mb-6"
          >
            {slide.subtitle}
          </motion.p>
        </AnimatePresence>

        <AnimatePresence mode="wait">
          <motion.h1
            key={`title-${current}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            transition={{ duration: 0.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="heading-display text-4xl md:text-6xl lg:text-7xl xl:text-8xl max-w-5xl"
          >
            {slide.title}
          </motion.h1>
        </AnimatePresence>

        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ duration: 1, delay: 0.6 }}
          className="w-16 h-[1px] bg-gold my-8"
        />

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.8 }}
          className="flex flex-col sm:flex-row gap-4"
        >
          <Link href={primaryHref} className="btn-primary">
            <span>{primaryText}</span>
          </Link>
          <Link href={secondaryHref} className="btn-outline">
            {secondaryText}
          </Link>
        </motion.div>
      </div>

      {/* Arrows */}
      <div className="absolute bottom-1/2 left-4 md:left-8 z-20 translate-y-1/2">
        <button onClick={prevSlide} className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:text-gold hover:border-gold/50 transition-all duration-300 backdrop-blur-sm" aria-label="Previous slide">
          <ChevronLeft size={20} />
        </button>
      </div>
      <div className="absolute bottom-1/2 right-4 md:right-8 z-20 translate-y-1/2">
        <button onClick={nextSlide} className="w-12 h-12 flex items-center justify-center rounded-full border border-white/20 text-white/60 hover:text-gold hover:border-gold/50 transition-all duration-300 backdrop-blur-sm" aria-label="Next slide">
          <ChevronRight size={20} />
        </button>
      </div>

      {/* Indicators */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex gap-3">
        {displaySlides.map((_, i) => (
          <button key={i} onClick={() => goToSlide(i)} className="group relative" aria-label={`Go to slide ${i + 1}`}>
            <div className={`h-[2px] transition-all duration-500 ${i === current ? "w-12 bg-gold" : "w-6 bg-white/30 group-hover:bg-white/50"}`} />
          </button>
        ))}
      </div>

      <motion.div
        className="absolute bottom-16 left-1/2 -translate-x-1/2 z-20 hidden md:flex flex-col items-center gap-2"
        animate={{ y: [0, 8, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        <span className="text-[10px] uppercase tracking-[0.2em] text-white/40">Scroll</span>
        <div className="w-[1px] h-6 bg-gradient-to-b from-white/40 to-transparent" />
      </motion.div>
    </section>
  );
}
