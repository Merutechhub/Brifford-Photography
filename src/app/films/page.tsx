"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play, Clock, Monitor, Download, Star, ArrowUpRight } from "lucide-react";
import { movies } from "@/lib/data";
import { useInView } from "@/hooks/useInView";

export default function FilmsPage() {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="label-caps mb-4"
          >
            Cinematic Storytelling
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-display text-5xl md:text-7xl"
          >
            Films
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-body text-lg mt-4 max-w-xl mx-auto"
          >
            Wedding films, documentaries, fashion films, and cinematic
            projects — crafted with passion.
          </motion.p>
        </div>
      </section>

      {/* Films Grid */}
      <section className="section" ref={ref}>
        <div className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {movies.map((movie, i) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <div className="card overflow-hidden group">
                  {/* Poster */}
                  <div className="relative aspect-[2/3] overflow-hidden">
                    <Image
                      src={movie.poster}
                      alt={movie.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />

                    {/* Play Button */}
                    <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                      <div className="w-20 h-20 rounded-full border-2 border-gold flex items-center justify-center bg-black/50 backdrop-blur-sm animate-pulse-gold">
                        <Play size={32} className="text-gold ml-1" fill="currentColor" />
                      </div>
                    </div>

                    {/* Genre Badge */}
                    <div className="absolute top-4 left-4">
                      <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-gold text-xs uppercase tracking-wider rounded-full border border-gold/20">
                        {movie.genre}
                      </span>
                    </div>

                    {/* Bottom Info */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between">
                      <div className="flex items-center gap-3 text-white/70 text-xs">
                        <span className="flex items-center gap-1">
                          <Clock size={12} />
                          {movie.duration}
                        </span>
                        <span className="flex items-center gap-1">
                          <Monitor size={12} />
                          {movie.resolution}
                        </span>
                      </div>
                      {movie.rating && (
                        <span className="flex items-center gap-1 text-gold text-xs">
                          <Star size={12} fill="currentColor" />
                          {movie.rating}
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-6">
                    <h3 className="text-lg font-heading font-medium text-brand-text group-hover:text-gold transition-colors duration-300 mb-2">
                      {movie.title}
                    </h3>
                    <p className="text-body text-sm line-clamp-2 mb-4">
                      {movie.description}
                    </p>

                    <div className="flex items-center justify-between pt-4 border-t border-brand-border">
                      <div>
                        <p className="text-brand-text-muted text-xs">Price</p>
                        <p className="text-gold text-lg font-heading font-semibold">
                          KES {movie.price.toLocaleString()}
                        </p>
                      </div>
                      <div className="flex gap-2">
                        {movie.downloadSize && (
                          <span className="flex items-center gap-1 text-brand-text-muted text-xs px-2 py-1 rounded bg-surface-elevated border border-brand-border">
                            <Download size={12} />
                            {movie.downloadSize}
                          </span>
                        )}
                      </div>
                    </div>

                    <button className="btn-primary w-full mt-4 justify-center">
                      <span>Purchase Film</span>
                    </button>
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
