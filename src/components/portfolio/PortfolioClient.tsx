"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function PortfolioClient({ categories, projects, settings = {} }: { categories: any[], projects?: any[], settings?: Record<string, string> }) {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  const heroImage = settings.portfolio_hero_image || "https://images.unsplash.com/photo-1492691527719-9d1e07e534b4?w=1920&q=80";
  const heroLabel = settings.portfolio_hero_label || "Our Work";
  const heroTitle = settings.portfolio_hero_title || "Portfolio";

  return (
    <>
      {/* Hero Banner */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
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
          <motion.div
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ delay: 0.6, duration: 0.8 }}
            className="section-divider-center mt-6"
          />
        </div>
      </section>

      {/* Category Grid */}
      <section className="section" ref={ref}>
        <div className="container-custom">
          {categories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {categories.map((category, i) => (
                <motion.div
                  key={category.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.08 }}
                >
                  <Link
                    href={`/portfolio/${category.slug}`}
                    className="group block relative aspect-[4/5] rounded-xl overflow-hidden bg-surface-elevated"
                  >
                    {category.cover_image && (
                      <Image
                        src={category.cover_image}
                        alt={category.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-110"
                        unoptimized
                      />
                    )}
                    {/* Overlay */}
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
                    <div className="absolute inset-0 bg-gold/0 group-hover:bg-gold/5 transition-colors duration-500" />

                    {/* Content */}
                    <div className="absolute bottom-0 left-0 right-0 p-6">
                      <div className="flex items-end justify-between">
                        <div>
                          <h3 className="text-2xl font-heading font-light text-white group-hover:text-gold transition-colors duration-300">
                            {category.name}
                          </h3>
                        </div>
                        <div className="w-10 h-10 rounded-full border border-white/20 flex items-center justify-center group-hover:border-gold group-hover:bg-gold/10 transition-all duration-300">
                          <ArrowUpRight
                            size={16}
                            className="text-white/60 group-hover:text-gold transition-colors"
                          />
                        </div>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          ) : (
            <div className="text-center py-20 text-brand-text-muted border-2 border-dashed border-brand-border rounded-lg">
              <p>No categories found. Add some in the Admin panel!</p>
            </div>
          )}
        </div>
      </section>

      {/* Projects Grid */}
      {projects && projects.length > 0 && (
        <section className="section bg-surface-elevated/30">
          <div className="container-custom">
            <div className="mb-12 text-center">
              <h2 className="heading-display text-3xl md:text-5xl mb-4">All Projects</h2>
              <div className="section-divider-center" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <Link
                    href={`/portfolio/${project.slug}`}
                    className="group block"
                  >
                    <div className="hover-reveal rounded-lg overflow-hidden aspect-[4/5] bg-surface-elevated">
                      {project.cover_image && (
                        <Image
                          src={project.cover_image}
                          alt={project.title}
                          fill
                          className="object-cover"
                          unoptimized
                        />
                      )}
                      <div className="reveal-content p-6">
                        <h3 className="text-xl font-heading font-light text-white">
                          {project.title}
                        </h3>
                        <p className="text-white/60 text-sm mt-2">
                          {project.location}
                        </p>
                      </div>
                    </div>
                  </Link>
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}
    </>
  );
}
