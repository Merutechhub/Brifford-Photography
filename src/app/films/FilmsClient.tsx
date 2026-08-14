"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Play } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function FilmsClient({ films }: { films: any[] }) {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  return (
    <section className="pt-32 pb-24 min-h-screen bg-[#0A0A0A]">
      <div className="container-custom">
        <div className="text-center mb-16">
          <h1 className="heading-display text-5xl md:text-7xl mb-4">Cinematic Films</h1>
          <p className="text-brand-text-muted max-w-2xl mx-auto">
            Explore our collection of cinematic stories, wedding films, and documentaries.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8" ref={ref}>
          {films.map((movie, i) => (
            <motion.div
              key={movie.id}
              initial={{ opacity: 0, y: 40 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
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
      </div>
    </section>
  );
}
