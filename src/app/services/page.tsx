import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import {
  Heart,
  Building,
  Star,
  Camera,
  Aperture,
  Users,
  Film,
  Package,
} from "lucide-react";

export const metadata: Metadata = {
  title: "Photography & Film Services | Brifford Media \u2014 Meru & Nairobi, Kenya",
  description:
    "Explore all photography and film production services offered by Brifford Media. From weddings and corporate events to fashion, drone photography, portraits, and cinematic films across Kenya.",
  alternates: { canonical: "https://briffordmedia.co.ke/services" },
  openGraph: {
    title: "Photography Services | Brifford Media Kenya",
    description:
      "Wedding photography, corporate photography, fashion, drone, portrait, event photography, and cinematic film production \u2014 serving Meru, Nairobi, and all of Kenya.",
    url: "https://briffordmedia.co.ke/services",
    type: "website",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
};

const services = [
  {
    slug: "wedding-photography",
    title: "Wedding Photography",
    tagline: "Timeless love stories, beautifully told.",
    description:
      "From intimate ceremonies in Meru to grand Nairobi celebrations, we capture every emotion and detail of your wedding day with artistry and care.",
    icon: Heart,
    keywords: ["wedding photographer Kenya", "wedding photography Meru", "wedding photography Nairobi"],
  },
  {
    slug: "corporate-photography",
    title: "Corporate Photography",
    tagline: "Professional images that elevate your brand.",
    description:
      "Executive headshots, team photos, product launches, and corporate events — we help Kenyan businesses present their best professional face.",
    icon: Building,
    keywords: ["corporate photographer Nairobi", "corporate photography Kenya"],
  },
  {
    slug: "fashion-photography",
    title: "Fashion & Editorial",
    tagline: "Striking visuals for brands and creatives.",
    description:
      "High-fashion editorial shoots, lookbooks, and campaign imagery that makes your brand unforgettable across Kenya and East Africa.",
    icon: Star,
    keywords: ["fashion photographer Kenya", "fashion photography Nairobi"],
  },
  {
    slug: "portrait-photography",
    title: "Portrait Photography",
    tagline: "Your personality, beautifully captured.",
    description:
      "Graduation portraits, personal branding sessions, family portraits, and lifestyle shoots that reveal your authentic self.",
    icon: Camera,
    keywords: ["portrait photographer Meru", "portrait photography Kenya"],
  },
  {
    slug: "drone-photography",
    title: "Drone & Aerial Photography",
    tagline: "Stunning perspectives from above.",
    description:
      "Licensed drone photography and videography across Kenya. Aerial coverage for weddings, real estate, agriculture, and events.",
    icon: Aperture,
    keywords: ["drone photography Kenya", "aerial photographer Nairobi"],
  },
  {
    slug: "event-photography",
    title: "Event Photography",
    tagline: "Every moment documented with precision.",
    description:
      "Birthdays, conferences, cultural celebrations, galas, and product launches — we capture the energy and highlights of your event.",
    icon: Users,
    keywords: ["event photographer Kenya", "event photography Nairobi"],
  },
  {
    slug: "film-production",
    title: "Cinematic Film Production",
    tagline: "Stories that move people to tears.",
    description:
      "4K cinematic wedding films, brand documentaries, music videos, and fashion films that leave a lasting impression.",
    icon: Film,
    keywords: ["wedding videographer Kenya", "film production Nairobi"],
  },
];

const servicesSchema = {
  "@context": "https://schema.org",
  "@type": "Service",
  name: "Photography & Film Services",
  provider: {
    "@id": "https://briffordmedia.co.ke/#organization",
  },
  areaServed: [
    { "@type": "City", name: "Meru" },
    { "@type": "City", name: "Nairobi" },
    { "@type": "Country", name: "Kenya" },
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Brifford Media Services",
    itemListElement: services.map((s, i) => ({
      "@type": "ListItem",
      position: i + 1,
      item: {
        "@type": "Service",
        name: s.title,
        description: s.description,
        url: `https://briffordmedia.co.ke/services/${s.slug}`,
      },
    })),
  },
};

export default function ServicesPage() {
  return (
    <>
      <JsonLd data={servicesSchema} />
      <main className="min-h-screen bg-[#0A0A0A] pt-32 pb-24">
        {/* Hero */}
        <section className="container-custom text-center mb-20">
          <p className="label-caps mb-4">What We Do</p>
          <h1 className="heading-display text-5xl md:text-7xl mb-6">
            Our <span className="text-gold-gradient">Services</span>
          </h1>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8" />
          <p className="text-body text-lg md:text-xl max-w-2xl mx-auto">
            Premium photography and cinematic film production across Meru, Nairobi, and all of Kenya.
            Every service delivered with artistry, professionalism, and an obsession for quality.
          </p>
        </section>

        {/* Services Grid */}
        <section className="container-custom">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {services.map((service) => {
              const Icon = service.icon;
              return (
                <Link
                  key={service.slug}
                  href={`/services/${service.slug}`}
                  className="group card p-8 hover:border-gold/40 transition-all duration-300 hover:-translate-y-1"
                >
                  <div className="inline-flex items-center justify-center w-14 h-14 rounded-full bg-gold/10 border border-gold/20 mb-6 group-hover:bg-gold/20 transition-colors">
                    <Icon size={24} className="text-gold" />
                  </div>
                  <h2 className="font-heading font-semibold text-xl text-brand-text mb-2 group-hover:text-gold transition-colors">
                    {service.title}
                  </h2>
                  <p className="text-gold text-sm mb-3 italic">{service.tagline}</p>
                  <p className="text-brand-text-secondary text-sm leading-relaxed">
                    {service.description}
                  </p>
                  <div className="mt-6 flex items-center gap-2 text-gold text-sm font-medium">
                    <span>Learn more</span>
                    <span className="group-hover:translate-x-1 transition-transform">&rarr;</span>
                  </div>
                </Link>
              );
            })}
          </div>
        </section>

        {/* CTA */}
        <section className="container-custom text-center mt-24">
          <div className="max-w-2xl mx-auto">
            <h2 className="heading-display text-3xl md:text-4xl mb-6">
              Ready to create something <span className="text-gold-gradient">extraordinary?</span>
            </h2>
            <p className="text-body mb-8">
              Get in touch to discuss your project and receive a personalised quote.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/book" className="btn-primary">
                <Package size={18} />
                <span>Book a Session</span>
              </Link>
              <Link
                href="/pricing"
                className="px-6 py-3 border border-brand-border rounded-md text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300 text-sm uppercase tracking-wider"
              >
                View Pricing
              </Link>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
