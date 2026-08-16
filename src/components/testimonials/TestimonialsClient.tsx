"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface Testimonial {
  id: string;
  client_name: string;
  client_photo?: string;
  role?: string;
  content: string;
  rating: number;
  is_featured?: boolean;
  is_approved?: boolean;
}

interface TestimonialsClientProps {
  testimonials: Testimonial[];
  settings: Record<string, string>;
}

export default function TestimonialsClient({ testimonials, settings }: TestimonialsClientProps) {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  const heroImage = settings.testimonials_hero_image || "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1920&q=80";
  const heroLabel = settings.testimonials_hero_label || "Client Love";
  const heroTitle = settings.testimonials_hero_title || "Testimonials";

  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage: `url('${heroImage}')`,
          }}
        />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="label-caps mb-4"
          >
            {heroLabel}
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-display text-5xl md:text-7xl"
          >
            {heroTitle}
          </motion.h1>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section" ref={ref}>
        <div className="container-custom">
          {testimonials.length === 0 ? (
            <div className="text-center py-20 text-brand-text-muted">
              <p className="text-lg">No testimonials yet.</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {testimonials.map((testimonial, i) => (
                <motion.div
                  key={testimonial.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                  className="card p-8 flex flex-col"
                >
                  {/* Rating */}
                  <div className="star-rating mb-4">
                    {Array.from({ length: 5 }).map((_, j) => (
                      <Star
                        key={j}
                        size={16}
                        fill={j < testimonial.rating ? "currentColor" : "none"}
                        className={j < testimonial.rating ? "text-gold" : "text-brand-text-muted"}
                      />
                    ))}
                  </div>

                  {/* Content */}
                  <p className="text-body text-sm flex-1 mb-6 leading-relaxed">
                    &ldquo;{testimonial.content}&rdquo;
                  </p>

                  {/* Client */}
                  <div className="flex items-center gap-3 pt-4 border-t border-brand-border">
                    {testimonial.client_photo && (
                      <div className="w-10 h-10 rounded-full overflow-hidden border border-brand-border">
                        <Image
                          src={testimonial.client_photo}
                          alt={testimonial.client_name}
                          width={40}
                          height={40}
                          className="object-cover w-full h-full"
                          unoptimized
                        />
                      </div>
                    )}
                    <div>
                      <p className="text-brand-text text-sm font-medium">
                        {testimonial.client_name}
                      </p>
                      {testimonial.role && (
                        <p className="text-brand-text-muted text-xs">
                          {testimonial.role}
                        </p>
                      )}
                    </div>
                  </div>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
