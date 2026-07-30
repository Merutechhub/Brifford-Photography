"use client";

import { useState } from "react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";
import { Star, ChevronLeft, ChevronRight, Quote } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface Testimonial {
  id: string;
  client_name: string;
  client_photo?: string;
  role?: string;
  content: string;
  rating: number;
  is_featured?: boolean;
}

interface TestimonialsSectionProps {
  testimonials: Testimonial[];
  settings: Record<string, string>;
}

export default function TestimonialsSection({ testimonials, settings }: TestimonialsSectionProps) {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [current, setCurrent] = useState(0);

  const featured = testimonials.filter((t) => t.is_featured);
  if (featured.length === 0) return null;

  const next = () => setCurrent((c) => (c + 1) % featured.length);
  const prev = () => setCurrent((c) => (c - 1 + featured.length) % featured.length);

  const label = settings.section_testimonials_label || "Testimonials";
  const title = settings.section_testimonials_title || "What Our Clients Say";

  return (
    <section className="section" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="label-caps mb-3">{label}</p>
          <h2 className="heading-display text-3xl md:text-5xl">{title}</h2>
          <div className="section-divider-center mt-4" />
        </motion.div>

        <div className="max-w-4xl mx-auto relative">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              transition={{ duration: 0.5 }}
              className="text-center"
            >
              <Quote size={48} className="text-gold/20 mx-auto mb-8" />
              <p className="text-xl md:text-2xl lg:text-3xl font-heading font-light leading-relaxed text-brand-text mb-8">
                &ldquo;{featured[current].content}&rdquo;
              </p>
              <div className="star-rating justify-center mb-6">
                {Array.from({ length: 5 }).map((_, i) => (
                  <Star
                    key={i}
                    size={18}
                    fill={i < featured[current].rating ? "currentColor" : "none"}
                    className={i < featured[current].rating ? "text-gold" : "text-brand-text-muted"}
                  />
                ))}
              </div>
              <div className="flex items-center justify-center gap-4">
                {featured[current].client_photo && (
                  <div className="w-12 h-12 rounded-full overflow-hidden border-2 border-gold/30">
                    <Image
                      src={featured[current].client_photo!}
                      alt={featured[current].client_name}
                      width={48}
                      height={48}
                      className="object-cover w-full h-full"
                      unoptimized
                    />
                  </div>
                )}
                <div className="text-left">
                  <p className="text-brand-text font-medium">{featured[current].client_name}</p>
                  {featured[current].role && (
                    <p className="text-brand-text-muted text-sm">{featured[current].role}</p>
                  )}
                </div>
              </div>
            </motion.div>
          </AnimatePresence>

          <div className="flex items-center justify-center gap-4 mt-12">
            <button onClick={prev} className="w-10 h-10 flex items-center justify-center rounded-full border border-brand-border text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300" aria-label="Previous testimonial">
              <ChevronLeft size={18} />
            </button>
            <div className="flex gap-2">
              {featured.map((_, i) => (
                <button
                  key={i}
                  onClick={() => setCurrent(i)}
                  className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "bg-gold w-6" : "bg-brand-text-muted/30"}`}
                  aria-label={`Go to testimonial ${i + 1}`}
                />
              ))}
            </div>
            <button onClick={next} className="w-10 h-10 flex items-center justify-center rounded-full border border-brand-border text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300" aria-label="Next testimonial">
              <ChevronRight size={18} />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
