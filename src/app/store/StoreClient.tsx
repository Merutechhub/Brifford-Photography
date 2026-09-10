"use client";

import { useMemo, useState } from "react";
import Image from "next/image";
import { motion } from "framer-motion";
import { ShoppingCart, Download, Package, Filter } from "lucide-react";
import { useInView } from "@/hooks/useInView";

interface Product {
  id: string;
  name: string;
  slug: string;
  price: number;
  description: string | null;
  category: string | null;
  images: string[] | null;
  is_digital: boolean | null;
  is_published: boolean | null;
  currency: string | null;
  stock: number | null;
  file_url: string | null;
}

export default function StoreClient({ products }: { products: Product[] }) {
  const { ref, isInView } = useInView({ threshold: 0.05 });

  // Derive categories from actual products
  const storeCategories = useMemo(() => {
    const cats = new Set(products.map((p) => p.category).filter(Boolean));
    return ["All", ...Array.from(cats)] as string[];
  }, [products]);

  const [activeCategory, setActiveCategory] = useState("All");

  const filteredProducts =
    activeCategory === "All"
      ? products
      : products.filter((p) => p.category === activeCategory);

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
          {storeCategories.length > 1 && (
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
          )}

          {/* Empty state */}
          {filteredProducts.length === 0 && (
            <div className="text-center py-24">
              <Package size={48} className="mx-auto text-brand-text-muted/30 mb-4" />
              <p className="text-brand-text-muted text-lg">No products available yet.</p>
              <p className="text-brand-text-muted/60 text-sm mt-1">Check back soon!</p>
            </div>
          )}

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
                    {product.images?.[0] ? (
                      <Image
                        src={product.images[0]}
                        alt={product.name}
                        fill
                        className="object-cover transition-transform duration-700 group-hover:scale-105"
                      />
                    ) : (
                      <div className="w-full h-full bg-surface-elevated flex items-center justify-center">
                        <Package size={48} className="text-brand-text-muted/30" />
                      </div>
                    )}

                    <div className="absolute top-3 right-3">
                      {product.is_digital ? (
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
                    {product.category && (
                      <p className="text-brand-text-muted text-xs uppercase tracking-wider mb-1">
                        {product.category}
                      </p>
                    )}
                    <h3 className="font-heading font-medium text-brand-text group-hover:text-gold transition-colors duration-300 mb-2">
                      {product.name}
                    </h3>
                    {product.description && (
                      <p className="text-body text-xs line-clamp-2 mb-4">
                        {product.description}
                      </p>
                    )}
                    <div className="flex items-center justify-between">
                      <p className="text-gold text-lg font-heading font-semibold">
                        {product.currency ?? "KES"} {product.price.toLocaleString()}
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
