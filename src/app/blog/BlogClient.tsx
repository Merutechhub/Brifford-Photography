"use client";

import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { Calendar, Clock, ArrowRight } from "lucide-react";
import { useInView } from "@/hooks/useInView";

export default function BlogClient({ posts }: { posts: any[] }) {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1486312338219-ce68d2c6f44d?w=1920&q=80')",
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
            Insights & Stories
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-display text-5xl md:text-7xl"
          >
            Blog
          </motion.h1>
        </div>
      </section>

      {/* Blog Grid */}
      <section className="section" ref={ref}>
        <div className="container-custom">
          {posts.length === 0 ? (
             <div className="text-center py-20">
               <p className="text-brand-text-muted">No blog posts found.</p>
             </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {posts.map((post, i) => (
                <motion.article
                  key={post.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={isInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.1 }}
                >
                  <Link href={`/blog/${post.slug}`} className="group block">
                    {/* Cover Image */}
                    <div className="relative aspect-[16/10] rounded-xl overflow-hidden mb-5 bg-surface-elevated">
                      {post.cover_image && (
                        <Image
                          src={post.cover_image}
                          alt={post.title}
                          fill
                          className="object-cover transition-transform duration-700 group-hover:scale-105"
                          unoptimized
                        />
                      )}
                      <div className="absolute top-4 left-4">
                        <span className="px-3 py-1 bg-black/60 backdrop-blur-sm text-gold text-xs uppercase tracking-wider rounded-full border border-gold/20">
                          {post.category || "Uncategorized"}
                        </span>
                      </div>
                    </div>

                    {/* Meta */}
                    <div className="flex items-center gap-4 text-brand-text-muted text-xs mb-3">
                      <span className="flex items-center gap-1">
                        <Calendar size={12} />
                        {new Date(post.created_at).toLocaleDateString("en-KE", {
                          month: "short",
                          day: "numeric",
                          year: "numeric",
                        })}
                      </span>
                    </div>

                    {/* Title */}
                    <h2 className="text-xl font-heading font-medium text-brand-text group-hover:text-gold transition-colors duration-300 mb-2">
                      {post.title}
                    </h2>

                    {/* Excerpt */}
                    <p className="text-body text-sm line-clamp-3">
                      {post.excerpt}
                    </p>

                    {/* Read More */}
                    <span className="inline-flex items-center gap-2 text-gold text-sm mt-4 group-hover:gap-3 transition-all duration-300">
                      Read More
                      <ArrowRight size={14} />
                    </span>
                  </Link>
                </motion.article>
              ))}
            </div>
          )}
        </div>
      </section>
    </>
  );
}
