"use client";

import { motion } from "framer-motion";
import { Film, Play, Clock, Bell } from "lucide-react";
import Link from "next/link";

export default function FilmsPage() {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Cinematic Background */}
      <div
        className="absolute inset-0 bg-cover bg-center"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1485846234645-a62644f84728?w=1920&q=80')",
        }}
      />
      <div className="absolute inset-0 bg-black/80" />

      {/* Animated Film Grain Overlay */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 256 256' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noise'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.85' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noise)' opacity='1'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Animated Glow Circles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            scale: [1, 1.3, 1],
            opacity: [0.08, 0.15, 0.08],
          }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="absolute top-1/4 left-1/4 w-96 h-96 rounded-full"
          style={{
            background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
        <motion.div
          animate={{
            scale: [1.2, 1, 1.2],
            opacity: [0.05, 0.12, 0.05],
          }}
          transition={{ duration: 8, repeat: Infinity, ease: "easeInOut", delay: 2 }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 rounded-full"
          style={{
            background: "radial-gradient(circle, var(--gold) 0%, transparent 70%)",
            filter: "blur(80px)",
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        {/* Film Icon */}
        <motion.div
          initial={{ opacity: 0, scale: 0.5 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, ease: "backOut" }}
          className="inline-flex items-center justify-center w-24 h-24 rounded-full border-2 border-gold/30 bg-gold/5 backdrop-blur-sm mb-8"
        >
          <Film size={40} className="text-gold" />
        </motion.div>

        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="label-caps mb-4 tracking-[0.3em]"
        >
          Cinematic Productions
        </motion.p>

        {/* Main Heading */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4, duration: 0.8 }}
          className="heading-display text-5xl md:text-7xl lg:text-8xl mb-6"
        >
          Coming Soon
        </motion.h1>

        {/* Decorative Divider */}
        <motion.div
          initial={{ scaleX: 0 }}
          animate={{ scaleX: 1 }}
          transition={{ delay: 0.6, duration: 0.8 }}
          className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8"
        />

        {/* Description */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.7 }}
          className="text-body text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed"
        >
          We&apos;re preparing something extraordinary. Our cinematic films —
          wedding stories, documentaries, fashion films, and more — will be
          available here soon.
        </motion.p>

        {/* Feature Highlights */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9 }}
          className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mb-12"
        >
          {[
            { icon: Play, label: "4K Films" },
            { icon: Clock, label: "Wedding Stories" },
            { icon: Film, label: "Documentaries" },
          ].map((item, i) => (
            <div
              key={i}
              className="flex items-center gap-2 text-brand-text-secondary"
            >
              <item.icon size={16} className="text-gold" />
              <span className="text-sm uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </motion.div>

        {/* CTA */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1 }}
          className="flex flex-col sm:flex-row items-center justify-center gap-4"
        >
          <Link href="/contact" className="btn-primary">
            <Bell size={18} />
            <span>Get Notified</span>
          </Link>
          <Link
            href="/portfolio"
            className="px-6 py-3 border border-brand-border rounded-md text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300 text-sm uppercase tracking-wider"
          >
            View Photography
          </Link>
        </motion.div>

        {/* Subtle Countdown feel */}
        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.4 }}
          className="text-brand-text-muted text-xs mt-16 uppercase tracking-[0.2em]"
        >
          Brifford Films • Est. 2024
        </motion.p>
      </div>

      {/* Bottom Gradient Fade */}
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent" />
    </section>
  );
}
