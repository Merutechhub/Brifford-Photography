"use client";

import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Plus, Minus } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import type { FAQ } from "@/actions/settings";
import { faqs as staticFAQs } from "@/lib/data";

interface FAQSectionProps {
  faqs: FAQ[];
  settings: Record<string, string>;
}

export default function FAQSection({ faqs, settings }: FAQSectionProps) {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [openId, setOpenId] = useState<string | null>(null);

  const items = faqs.length > 0 ? faqs : staticFAQs.map((f) => ({
    id: f.id,
    question: f.question,
    answer: f.answer,
    category: f.category,
    sort_order: f.sortOrder,
  }));

  const label = settings.section_faq_label || "FAQ";
  const title = settings.section_faq_title || "Common Questions";

  return (
    <section className="section" ref={ref}>
      <div className="container-narrow">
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

        <div className="space-y-3">
          {items.map((faq, i) => (
            <motion.div
              key={faq.id}
              initial={{ opacity: 0, y: 20 }}
              animate={isInView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: i * 0.05 }}
            >
              <button
                onClick={() => setOpenId(openId === faq.id ? null : faq.id!)}
                className="w-full flex items-center justify-between p-5 rounded-lg bg-surface border border-brand-border hover:border-gold/20 transition-all duration-300 text-left group"
              >
                <span className="font-heading font-medium text-brand-text pr-4 group-hover:text-gold transition-colors">
                  {faq.question}
                </span>
                <span className="shrink-0 w-8 h-8 rounded-full border border-brand-border flex items-center justify-center group-hover:border-gold/30 transition-colors">
                  {openId === faq.id ? (
                    <Minus size={14} className="text-gold" />
                  ) : (
                    <Plus size={14} className="text-brand-text-secondary" />
                  )}
                </span>
              </button>
              <AnimatePresence>
                {openId === faq.id && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                    className="overflow-hidden"
                  >
                    <p className="text-body px-5 py-4 text-sm leading-relaxed">{faq.answer}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
