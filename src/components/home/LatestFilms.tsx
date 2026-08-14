"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play, ArrowUpRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface Movie {
  id: string;
  title: string;
  slug: string;
  poster?: string;
  description?: string;
  duration?: string;
  resolution?: string;
  price?: number;
  genre?: string;
  rating?: number;
}

interface LatestFilmsProps {
  movies: Movie[];
  settings: Record<string, string>;
}

export default function LatestFilms({ movies, settings }: LatestFilmsProps) {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const items = movies.slice(0, 3);
  const label = settings.section_films_label || "Cinematic";
  const title = settings.section_films_title || "Latest Films";



  return (
    <section className="section section-dark" ref={ref}>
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
            href="/films"
            className="mt-4 md:mt-0 text-gold text-sm uppercase tracking-wider flex items-center gap-2 hover:gap-3 transition-all duration-300"
          >
            All Films
            <ArrowUpRight size={16} />
          </Link>
        </motion.div>

        {items.length === 0 ? (
          <div className="py-20 text-center border-t border-b border-brand-border/30">
            <h3 className="heading-display text-2xl text-brand-text mb-2">Coming Soon</h3>
            <p className="text-brand-text-muted">Our cinematic films are currently in post-production.</p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {items.map((movie, i) => (
              <motion.div
                key={movie.id}
                initial={{ opacity: 0, y: 40 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.15 }}
              >
                <Link href={`/films/${movie.slug}`} className="group block">
                  <div className="relative aspect-[2/3] rounded-lg overflow-hidden mb-4">
                    {movie.poster && (
                      <Image
                        src={movie.poster}
                        alt={movie.title}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                        unoptimized
                      />
                    )}
                    <div className="absolute inset-0 bg-black/30 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-center justify-center">
                      <div className="w-16 h-16 rounded-full border-2 border-gold flex items-center justify-center bg-black/40 backdrop-blur-sm">
                        <Play size={24} className="text-gold ml-1" fill="currentColor" />
                      </div>
                    </div>
                    {movie.genre && (
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-gold text-xs uppercase tracking-wider rounded-full border border-gold/20">
                          {movie.genre}
                        </span>
                      </div>
                    )}
                    {movie.duration && (
                      <div className="absolute bottom-4 right-4">
                        <span className="px-2 py-1 bg-black/60 backdrop-blur-sm text-white/80 text-xs rounded">
                          {movie.duration}
                        </span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-lg font-heading font-light text-brand-text group-hover:text-gold transition-colors duration-300">
                    {movie.title}
                  </h3>
                  {movie.description && (
                    <p className="text-brand-text-muted text-sm mt-1 line-clamp-2">{movie.description}</p>
                  )}
                  <div className="flex items-center gap-3 mt-3">
                    {movie.resolution && (
                      <span className="text-gold text-sm font-medium">{movie.resolution}</span>
                    )}
                    {movie.price !== undefined && (
                      <>
                        <span className="w-1 h-1 bg-brand-text-muted rounded-full" />
                        <span className="text-brand-text-muted text-sm">KES {movie.price.toLocaleString()}</span>
                      </>
                    )}
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
}
