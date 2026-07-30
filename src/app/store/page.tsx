"use client";

import { useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart, Download, Package, Filter } from "lucide-react";
import { useInView } from "@/hooks/useInView";

const storeCategories = [
  "All",
  "Prints",
  "Presets",
  "LUTs",
  "E-Books",
  "Albums",
  "Merchandise",
];

const storeProducts = [
  {
    id: "1",
    name: "Brifford Signature Lightroom Presets",
    image: "https://images.unsplash.com/photo-1558618666-fcd25c85f82e?w=600&q=80",
    price: 2500,
    category: "Presets",
    isDigital: true,
    description: "12 premium Lightroom presets for cinematic color grading",
    badge: "Best Seller",
  },
  {
    id: "2",
    name: "Golden Hour LUT Pack",
    image: "https://images.unsplash.com/photo-1469371670807-013ccf25f16a?w=600&q=80",
    price: 3500,
    category: "LUTs",
    isDigital: true,
    description: "8 cinematic LUTs for video editing (Premiere, DaVinci, FCPX)",
  },
  {
    id: "3",
    name: "Wedding Photography Guide",
    image: "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&q=80",
    price: 1500,
    category: "E-Books",
    isDigital: true,
    description: "Complete guide to wedding photography with 50+ techniques",
    badge: "New",
  },
  {
    id: "4",
    name: "Premium Fine Art Print — Sunset",
    image: "https://images.unsplash.com/photo-1473968512647-3e447244af8f?w=600&q=80",
    price: 5000,
    category: "Prints",
    isDigital: false,
    description: "Museum-quality fine art print on Hahnemühle paper (A3)",
  },
  {
    id: "5",
    name: "Brifford Film Presets Vol. 2",
    image: "https://images.unsplash.com/photo-1485846234645-a62644f84728?w=600&q=80",
    price: 3000,
    category: "Presets",
    isDigital: true,
    description: "10 film-inspired presets for that analog look",
  },
  {
    id: "6",
    name: "Custom Photo Album — Premium",
    image: "https://images.unsplash.com/photo-1522673607200-164d1b6ce486?w=600&q=80",
    price: 15000,
    category: "Albums",
    isDigital: false,
    description: "Italian leather, 40 pages, lay-flat binding",
    badge: "Premium",
  },
];

export default function StorePage() {
  const { ref, isInView } = useInView({ threshold: 0.05 });
  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? storeProducts
      : storeProducts.filter((p) => p.category === activeCategory);

  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1542744094-24638eff58bb?w=1920&q=80')",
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
            Shop
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-display text-5xl md:text-7xl"
          >
            Store
          </motion.h1>
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.6 }}
            className="text-body text-lg mt-4"
          >
            Presets, LUTs, prints, albums, and more
          </motion.p>
        </div>
      </section>

      {/* Store */}
      <section className="section" ref={ref}>
        <div className="container-custom">
          {/* Category Filter */}
          <div className="flex flex-wrap gap-2 justify-center mb-12">
            {storeCategories.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                  activeCategory === cat
                    ? "bg-gold text-[#0A0A0A]"
                    : "bg-surface border border-brand-border text-brand-text-secondary hover:border-gold/30 hover:text-gold"
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredProducts.map((product, i) => (
              <motion.div
                key={product.id}
                initial={{ opacity: 0, y: 30 }}
                animate={isInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.5, delay: i * 0.08 }}
                layout
              >
                <div className="card group">
                  {/* Image */}
                  <div className="relative aspect-square overflow-hidden">
                    <Image
                      src={product.image}
                      alt={product.name}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                    />

                    {product.badge && (
                      <div className="absolute top-3 left-3">
                        <span className="px-3 py-1 bg-gold text-[#0A0A0A] text-xs font-bold rounded-full">
                          {product.badge}
                        </span>
                      </div>
                    )}

                    <div className="absolute top-3 right-3">
                      {product.isDigital ? (
                        <span className="px-2 py-1 bg-black/60 backdrop-blur-sm text-white/80 text-xs rounded-full flex items-center gap-1">
                          <Download size={10} />
                          Digital
                        </span>
                      ) : (
                        <span className="px-2 py-1 bg-black/60 backdrop-blur-sm text-white/80 text-xs rounded-full flex items-center gap-1">
                          <Package size={10} />
                          Physical
                        </span>
                      )}
                    </div>
                  </div>

                  {/* Info */}
                  <div className="p-5">
                    <p className="text-brand-text-muted text-xs uppercase tracking-wider mb-1">
                      {product.category}
                    </p>
                    <h3 className="font-heading font-medium text-brand-text group-hover:text-gold transition-colors duration-300 mb-2">
                      {product.name}
                    </h3>
                    <p className="text-body text-xs line-clamp-2 mb-4">
                      {product.description}
                    </p>
                    <div className="flex items-center justify-between">
                      <p className="text-gold text-lg font-heading font-semibold">
                        KES {product.price.toLocaleString()}
                      </p>
                      <button className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center hover:bg-gold/20 transition-colors text-gold">
                        <ShoppingCart size={16} />
                      </button>
                    </div>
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
