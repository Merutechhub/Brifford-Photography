"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface Project {
  id: string;
  title: string;
  slug: string;
  cover_image?: string;
  location?: string;
}

interface FeaturedShootsProps {
  projects: Project[];
  settings: Record<string, string>;
}

export default function FeaturedShoots({ projects, settings }: FeaturedShootsProps) {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const label = settings.section_featured_label || "Portfolio";
  const title = settings.section_featured_title || "Featured Shoots";

  return (
    <section className="section" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="flex flex-col md:flex-row md:items-end md:justify-between mb-12"
        >
          <div>
            <p className="label-caps mb-3">{label}</p>
            <h2 className="heading-display text-3xl md:text-5xl">{title}</h2>
            <div className="section-divider mt-4" />
          </div>
          <Link
            href="/portfolio"
            className="mt-4 md:mt-0 text-gold text-sm uppercase tracking-wider flex items-center gap-2 hover:gap-3 transition-all duration-300"
          >
            View All Work
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>

        <div className="flex gap-6 overflow-x-auto pb-4 snap-x snap-mandatory scrollbar-hide lg:grid lg:grid-cols-3 lg:overflow-visible lg:pb-0">
          {projects.map((project, i) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="min-w-[320px] lg:min-w-0 snap-center"
            >
              <Link href={`/portfolio/${project.slug}`} className="group block">
                <div className="hover-reveal rounded-lg overflow-hidden aspect-[3/4] lg:aspect-[4/5] bg-surface-elevated">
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
                    <p className="label-caps mb-2">{project.location}</p>
                    <h3 className="text-xl font-heading font-light text-white">{project.title}</h3>
                    <div className="mt-4 flex items-center gap-2 text-gold text-sm">
                      View Project
                      <ArrowUpRight size={14} />
                    </div>
                  </div>
                </div>
                <div className="mt-4 lg:hidden">
                  <p className="text-brand-text-muted text-xs uppercase tracking-wider">{project.location}</p>
                  <h3 className="text-lg font-heading font-light text-brand-text mt-1">{project.title}</h3>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
