"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function CategoryDetailClient({
  category,
  projects,
}: {
  category: any;
  projects: any[];
}) {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-end overflow-hidden">
        {category.cover_image && (
          <Image
            src={category.cover_image}
            alt={category.name}
            fill
            className="object-cover"
            priority
            unoptimized
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/40 to-black/30" />
        <div className="relative z-10 p-8 lg:p-16 w-full">
          <div className="container-custom">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-gold text-sm mb-4 hover:gap-3 transition-all"
            >
              <ArrowLeft size={16} />
              All Categories
            </Link>
            <h1 className="heading-display text-4xl md:text-6xl">
              {category.name}
            </h1>
            <p className="text-body text-lg mt-3 max-w-xl">
              {category.description}
            </p>
          </div>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="section" ref={ref}>
        <div className="container-custom">
          {projects.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {projects.map((project, i) => (
                <motion.div
                  key={project.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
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
          ) : (
            <div className="text-center py-20">
              <p className="text-brand-text-secondary text-lg mb-4">
                Projects coming soon
              </p>
              <Link href="/portfolio" className="text-gold hover:underline">
                Back to Portfolio
              </Link>
            </div>
          )}
        </div>
      </section>
    </>
  );
}
