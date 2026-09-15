/**
 * ServicePageTemplate — Shared layout for all service landing pages.
 * Each service page imports this and passes its unique data.
 */
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import type { LucideIcon } from "lucide-react";
import { Check, ArrowRight } from "lucide-react";

export interface ServiceFAQ {
  q: string;
  a: string;
}

export interface ServicePageData {
  slug: string;
  title: string;
  subtitle: string;
  heroTagline: string;
  description: string;
  longDescription: string;
  icon: LucideIcon;
  features: string[];
  faqs: ServiceFAQ[];
  keywords: string[];
  ogImage?: string;
}

interface ServicePageTemplateProps {
  service: ServicePageData;
}

export default function ServicePageTemplate({ service }: ServicePageTemplateProps) {
  const Icon = service.icon;
  const baseUrl = "https://briffordmedia.co.ke";

  const serviceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    name: service.title,
    description: service.description,
    url: `${baseUrl}/services/${service.slug}`,
    provider: {
      "@id": `${baseUrl}/#organization`,
    },
    areaServed: [
      { "@type": "City", name: "Meru" },
      { "@type": "City", name: "Nairobi" },
      { "@type": "Country", name: "Kenya" },
    ],
    offers: {
      "@type": "Offer",
      availability: "https://schema.org/InStock",
      priceCurrency: "KES",
      seller: { "@id": `${baseUrl}/#organization` },
    },
  };

  const faqSchema = service.faqs.length > 0
    ? {
        "@context": "https://schema.org",
        "@type": "FAQPage",
        mainEntity: service.faqs.map((faq) => ({
          "@type": "Question",
          name: faq.q,
          acceptedAnswer: {
            "@type": "Answer",
            text: faq.a,
          },
        })),
      }
    : null;

  return (
    <>
      <JsonLd data={faqSchema ? [serviceSchema, faqSchema] : serviceSchema} />

      <main className="min-h-screen bg-[#0A0A0A]">
        {/* Hero Section */}
        <section className="relative pt-32 pb-20 overflow-hidden">
          <div className="absolute inset-0 bg-gradient-to-b from-gold/5 via-transparent to-transparent" />
          <div className="relative z-10 container-custom">
            <Breadcrumbs
              className="mb-8"
              items={[
                { label: "Home", href: "/" },
                { label: "Services", href: "/services" },
                { label: service.title, href: `/services/${service.slug}` },
              ]}
            />

            <div className="max-w-4xl">
              <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gold/10 border border-gold/20 mb-6">
                <Icon size={28} className="text-gold" />
              </div>
              <p className="label-caps mb-4">{service.subtitle}</p>
              <h1 className="heading-display text-5xl md:text-7xl mb-6">
                {service.title}
              </h1>
              <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mb-8" />
              <p className="text-body text-xl max-w-2xl leading-relaxed">
                {service.heroTagline}
              </p>
            </div>
          </div>
        </section>

        {/* About Service */}
        <section className="container-custom py-16 border-t border-brand-border">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="heading-display text-3xl md:text-4xl mb-6">
                What We <span className="text-gold-gradient">Offer</span>
              </h2>
              <p className="text-body text-lg leading-relaxed mb-8">
                {service.longDescription}
              </p>
              <Link href="/book" className="btn-primary">
                <span>Book This Service</span>
                <ArrowRight size={18} />
              </Link>
            </div>

            {/* Features list */}
            <div className="card p-8">
              <h3 className="font-heading font-semibold text-lg text-brand-text mb-6">
                What&apos;s Included
              </h3>
              <ul className="space-y-4">
                {service.features.map((feature) => (
                  <li key={feature} className="flex items-start gap-3">
                    <div className="w-5 h-5 rounded-full bg-gold/10 border border-gold/30 flex items-center justify-center shrink-0 mt-0.5">
                      <Check size={12} className="text-gold" />
                    </div>
                    <span className="text-brand-text-secondary text-sm leading-relaxed">
                      {feature}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        {/* FAQs */}
        {service.faqs.length > 0 && (
          <section className="container-custom py-16 border-t border-brand-border">
            <h2 className="heading-display text-3xl md:text-4xl mb-12 text-center">
              Frequently Asked <span className="text-gold-gradient">Questions</span>
            </h2>
            <div className="max-w-3xl mx-auto space-y-6">
              {service.faqs.map((faq, index) => (
                <details
                  key={index}
                  className="card p-6 group cursor-pointer"
                >
                  <summary className="font-heading font-medium text-brand-text text-lg list-none flex items-center justify-between">
                    {faq.q}
                    <span className="text-gold ml-4 text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
                  </summary>
                  <p className="text-brand-text-secondary leading-relaxed mt-4 text-sm">
                    {faq.a}
                  </p>
                </details>
              ))}
            </div>
          </section>
        )}

        {/* CTA */}
        <section className="container-custom py-16 border-t border-brand-border text-center">
          <h2 className="heading-display text-3xl md:text-4xl mb-6">
            Ready to get started?
          </h2>
          <p className="text-body mb-8 max-w-xl mx-auto">
            Book your {service.title.toLowerCase()} session today or get in touch to discuss your project.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/book" className="btn-primary">
              <span>Book Now</span>
            </Link>
            <Link href="/portfolio" className="px-6 py-3 border border-brand-border rounded-md text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300 text-sm uppercase tracking-wider">
              View Portfolio
            </Link>
          </div>
        </section>
      </main>
    </>
  );
}
