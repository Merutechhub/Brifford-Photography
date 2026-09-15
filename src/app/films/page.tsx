import { getFilms } from "@/actions/films";
import Link from "next/link";
import Image from "next/image";
import { Play, Film, Clock, Bell } from "lucide-react";
import { motion } from "framer-motion";
import FilmsClient from "./FilmsClient";
import JsonLd from "@/components/seo/JsonLd";
import type { Metadata } from "next";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Cinematic Films — Wedding & Documentary Film Production | Brifford Media Kenya",
  description:
    "Award-winning cinematic film production in Kenya. Brifford Media creates breathtaking wedding films, documentaries, and fashion films across Meru, Nairobi, and beyond.",
  alternates: { canonical: "https://briffordmedia.co.ke/films" },
  openGraph: {
    title: "Cinematic Films | Brifford Media Kenya",
    description:
      "4K cinematic wedding films, documentaries, and fashion films by Brifford Media — Kenya’s premier film production studio.",
    url: "https://briffordmedia.co.ke/films",
    type: "website",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
};

export default async function FilmsPage() {
  const { data: films } = await getFilms({ published: true });

  if (films && films.length > 0) {
    return <FilmsClient films={films} />;
  }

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

      {/* Content */}
      <div className="relative z-10 text-center px-4 max-w-3xl mx-auto">
        <div className="inline-flex items-center justify-center w-24 h-24 rounded-full border-2 border-gold/30 bg-gold/5 backdrop-blur-sm mb-8">
          <Film size={40} className="text-gold" />
        </div>

        <p className="label-caps mb-4 tracking-[0.3em]">Cinematic Productions</p>
        <h1 className="heading-display text-5xl md:text-7xl lg:text-8xl mb-6">Coming Soon</h1>

        <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8" />

        <p className="text-body text-lg md:text-xl max-w-xl mx-auto mb-12 leading-relaxed">
          We&apos;re preparing something extraordinary. Our cinematic films — wedding stories, documentaries, fashion films, and more — will be available here soon.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-6 md:gap-10 mb-12">
          {[
            { icon: Play, label: "4K Films" },
            { icon: Clock, label: "Wedding Stories" },
            { icon: Film, label: "Documentaries" },
          ].map((item, i) => (
            <div key={i} className="flex items-center gap-2 text-brand-text-secondary">
              <item.icon size={16} className="text-gold" />
              <span className="text-sm uppercase tracking-wider">{item.label}</span>
            </div>
          ))}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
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
        </div>
      </div>
      <div className="absolute bottom-0 left-0 right-0 h-32 bg-gradient-to-t from-[#0A0A0A] to-transparent" />
    </section>
  );
}
