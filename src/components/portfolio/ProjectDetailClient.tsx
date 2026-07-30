"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { MapPin, Calendar, Camera, ArrowLeft, Star, Heart } from "lucide-react";
import { useInView } from "@/hooks/useInView";

function GalleryGrid({ images }: { images: any[] }) {
  return (
    <div className="masonry-grid">
      {images.map((image, i) => (
        <motion.div
          key={image.id}
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: i * 0.08 }}
          className="img-protected-container rounded-lg overflow-hidden"
        >
          <Image
            src={image.url}
            alt={image.alt_text || "Gallery Image"}
            width={image.width || 800}
            height={image.height || 600}
            className="w-full h-auto img-protected"
            unoptimized
          />
        </motion.div>
      ))}
    </div>
  );
}

export default function ProjectDetailClient({
  project,
}: {
  project: any;
}) {
  const projectCategory = project.categories;
  // We don't have live testimonials yet, so we will omit it for now or keep mock
  const projectTestimonial = null;

  return (
    <>
      {/* Hero */}
      <section className="relative h-[70vh] min-h-[500px] overflow-hidden">
        {project.cover_image && (
          <Image
            src={project.cover_image}
            alt={project.title}
            fill
            className="object-cover"
            priority
            unoptimized
          />
        )}
        <div className="absolute inset-0 bg-gradient-to-t from-[#0A0A0A] via-black/40 to-black/30" />

        <div className="absolute bottom-0 left-0 right-0 p-8 lg:p-16 z-10">
          <div className="container-custom">
            <Link
              href="/portfolio"
              className="inline-flex items-center gap-2 text-gold text-sm mb-6 hover:gap-3 transition-all"
            >
              <ArrowLeft size={16} />
              Back to Portfolio
            </Link>
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
            >
              {projectCategory && (
                <p className="label-caps mb-3">{projectCategory.name}</p>
              )}
              <h1 className="heading-display text-3xl md:text-5xl lg:text-6xl max-w-4xl">
                {project.title}
              </h1>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Project Details */}
      <section className="section">
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
            {/* Story */}
            <div className="lg:col-span-2">
              <h2 className="heading-display text-2xl mb-6">The Story</h2>
              <div className="section-divider mb-6" />
              <p className="text-body text-lg leading-relaxed whitespace-pre-wrap">
                {project.story}
              </p>
            </div>

            {/* Metadata Sidebar */}
            <div className="space-y-6">
              <div className="card p-6 space-y-5">
                {project.location && (
                  <div className="flex items-center gap-3">
                    <MapPin size={18} className="text-gold shrink-0" />
                    <div>
                      <p className="text-brand-text-muted text-xs uppercase tracking-wider">
                        Location
                      </p>
                      <p className="text-brand-text text-sm">
                        {project.location}
                      </p>
                    </div>
                  </div>
                )}
                {project.date && (
                  <div className="flex items-center gap-3">
                    <Calendar size={18} className="text-gold shrink-0" />
                    <div>
                      <p className="text-brand-text-muted text-xs uppercase tracking-wider">
                        Date
                      </p>
                      <p className="text-brand-text text-sm">
                        {new Date(project.date).toLocaleDateString("en-KE", {
                          year: "numeric",
                          month: "long",
                          day: "numeric",
                        })}
                      </p>
                    </div>
                  </div>
                )}
                {project.bride_name && project.groom_name && (
                  <div className="flex items-center gap-3">
                    <Heart size={18} className="text-gold shrink-0" />
                    <div>
                      <p className="text-brand-text-muted text-xs uppercase tracking-wider">
                        Couple
                      </p>
                      <p className="text-brand-text text-sm">
                        {project.bride_name} & {project.groom_name}
                      </p>
                    </div>
                  </div>
                )}
                {project.equipment_used && project.equipment_used.length > 0 && (
                  <div className="flex items-start gap-3">
                    <Camera size={18} className="text-gold shrink-0 mt-0.5" />
                    <div>
                      <p className="text-brand-text-muted text-xs uppercase tracking-wider mb-1">
                        Equipment
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {project.equipment_used.map((eq: string) => (
                          <span
                            key={eq}
                            className="text-xs px-2 py-1 rounded bg-surface-elevated text-brand-text-secondary border border-brand-border"
                          >
                            {eq}
                          </span>
                        ))}
                      </div>
                    </div>
                  </div>
                )}
              </div>

              {/* CTA */}
              <Link href="/book" className="btn-primary w-full justify-center">
                <span>Book Similar Session</span>
              </Link>
            </div>
          </div>

          {/* Gallery */}
          {project.project_images && project.project_images.length > 0 && (
            <div className="mt-16">
              <h2 className="heading-display text-2xl mb-8">Gallery</h2>
              <div className="section-divider mb-8" />
              <GalleryGrid images={project.project_images} />
            </div>
          )}
        </div>
      </section>
    </>
  );
}
