"use client";

import { motion } from "framer-motion";
import { Award as AwardIcon } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import type { Award } from "@/actions/settings";
import { awards as staticAwards } from "@/lib/data";

interface AwardsSectionProps {
  awards: Award[];
  settings: Record<string, string>;
}

export default function AwardsSection({ awards, settings }: AwardsSectionProps) {
  const { ref, isInView } = useInView({ threshold: 0.1 });

  const items = awards.length > 0 ? awards : staticAwards;
  const label = settings.section_awards_label || "Recognition";
  const title = settings.section_awards_title || "Awards & Achievements";

  return (
    <section className="section section-dark" ref={ref}>
      <div className="container-custom">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={isInView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <p className="label-caps mb-3">{label}</p>
          <h2 className="heading-display text-3xl md:text-5xl">{title}</h2>
          <div className="section-divider-center mt-4" />
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 max-w-5xl mx-auto">
          {items.map((award, i) => (
            <motion.div
              key={award.id}
              initial={{ opacity: 0, y: 30 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: i * 0.1 }}
              className="text-center p-8 rounded-xl border border-brand-border bg-surface hover:border-gold/30 transition-all duration-500 group"
            >
              <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center group-hover:bg-gold/20 transition-colors duration-300">
                <AwardIcon size={24} className="text-gold" />
              </div>
              <h3 className="font-heading font-medium text-brand-text mb-1">{award.title}</h3>
              <p className="text-brand-text-secondary text-sm">{award.organization}</p>
              <p className="text-gold text-sm mt-2 font-medium">{award.year}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
