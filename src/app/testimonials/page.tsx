"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Star } from "lucide-react";
import { testimonials } from "@/lib/data";
import { useInView } from "@/hooks/useInView";

export default function TestimonialsPage() {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=1920&q=80')",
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
            Client Love
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-display text-5xl md:text-7xl"
          >
            Testimonials
          </motion.h1>
        </div>
      </section>

      {/* Testimonials Grid */}
      <section className="section" ref={ref}>
        <div className="container-custom">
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
                  {testimonial.clientPhoto && (
                    <div className="w-10 h-10 rounded-full overflow-hidden border border-brand-border">
                      <Image
                        src={testimonial.clientPhoto}
                        alt={testimonial.clientName}
                        width={40}
                        height={40}
                        className="object-cover w-full h-full"
                      />
                    </div>
                  )}
                  <div>
                    <p className="text-brand-text text-sm font-medium">
                      {testimonial.clientName}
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
        </div>
      </section>
    </>
  );
}
