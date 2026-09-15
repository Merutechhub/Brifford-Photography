import type { Metadata } from "next";
import Link from "next/link";
import JsonLd from "@/components/seo/JsonLd";
import { Check, ArrowRight, Phone, Mail } from "lucide-react";

export const metadata: Metadata = {
  title: "Photography Pricing & Packages in Kenya | Brifford Media \u2014 Meru & Nairobi",
  description:
    "Transparent photography and film pricing for Kenya. Wedding photography packages, corporate photography rates, portrait sessions, drone photography, and film production costs. Serving Meru and Nairobi.",
  alternates: { canonical: "https://briffordmedia.co.ke/pricing" },
  openGraph: {
    title: "Photography Pricing Kenya | Brifford Media",
    description:
      "View our photography packages and pricing. Wedding photography, corporate, portrait, drone, and film production rates for Kenya.",
    url: "https://briffordmedia.co.ke/pricing",
    type: "website",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  keywords: [
    "photography prices Kenya",
    "wedding photographer cost Kenya",
    "photography packages Nairobi",
    "affordable photographer Kenya",
    "photography packages Meru",
  ],
};

const packages = [
  {
    id: "essential",
    name: "Essential",
    tagline: "Perfect for intimate occasions",
    price: 25000,
    duration: "4 hours",
    category: "Photography",
    features: [
      "4-hour photography coverage",
      "1 professional photographer",
      "150+ edited digital images",
      "Private online gallery",
      "Commercial usage rights",
      "2-week delivery",
    ],
    popular: false,
  },
  {
    id: "premium",
    name: "Premium",
    tagline: "Our most popular package",
    price: 55000,
    duration: "8 hours",
    category: "Photography",
    features: [
      "Full-day coverage (8 hours)",
      "1 lead photographer",
      "300+ edited digital images",
      "Private online gallery with downloads",
      "1 complimentary reprint",
      "Pre-shoot consultation",
      "Social media-sized exports",
      "3-week delivery",
    ],
    popular: true,
  },
  {
    id: "luxury",
    name: "Luxury",
    tagline: "The complete visual experience",
    price: 120000,
    duration: "Full day + film",
    category: "Photography + Film",
    features: [
      "Full-day photography (10+ hours)",
      "Lead photographer + second shooter",
      "500+ edited digital images",
      "Cinematic highlight film (4–5 min)",
      "Drone photography included",
      "Engagement session included",
      "Premium photo album (40 pages)",
      "USB drive with all files",
      "1-on-1 planning consultation",
      "Priority 4-week delivery",
    ],
    popular: false,
  },
];

const serviceRates = [
  { service: "Corporate Headshots (per person)", from: 5000 },
  { service: "Half-Day Corporate Session (up to 4hrs)", from: 25000 },
  { service: "Full-Day Corporate Event", from: 45000 },
  { service: "Graduation Portrait Session", from: 8000 },
  { service: "Family Portrait Session (2hrs)", from: 12000 },
  { service: "Fashion Editorial (4hrs)", from: 30000 },
  { service: "Drone Photography Add-on", from: 15000 },
  { service: "Wedding Highlight Film", from: 40000 },
  { service: "Corporate Documentary Film", from: 80000 },
];

const pricingSchema = {
  "@context": "https://schema.org",
  "@type": "PriceSpecification",
  name: "Photography Packages \u2014 Brifford Media",
  priceCurrency: "KES",
  eligibleRegion: [
    { "@type": "City", name: "Meru" },
    { "@type": "City", name: "Nairobi" },
    { "@type": "Country", name: "Kenya" },
  ],
};

const faqSchema = {
  "@context": "https://schema.org",
  "@type": "FAQPage",
  mainEntity: [
    {
      "@type": "Question",
      name: "How much does a wedding photographer cost in Kenya?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Wedding photography packages at Brifford Media start from KES 25,000 for half-day coverage. Full-day wedding photography packages range from KES 55,000 to KES 120,000+ depending on coverage duration, number of photographers, and inclusions like drone footage and films.",
      },
    },
    {
      "@type": "Question",
      name: "Do you require a deposit to book?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Yes. We require a 30% booking deposit to secure your date. The balance is due 7 days before your event. We accept M-Pesa, bank transfer, and cash.",
      },
    },
    {
      "@type": "Question",
      name: "Can I get a custom photography package?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Absolutely. Every project is different. Contact us to discuss your specific requirements and we will create a tailored package and quote just for you.",
      },
    },
    {
      "@type": "Question",
      name: "Do you charge travel fees?",
      acceptedAnswer: {
        "@type": "Answer",
        text: "Travel within 50km of Meru is included. For Nairobi and beyond, a travel fee applies based on distance. We will always include travel costs in your quote upfront.",
      },
    },
  ],
};

export default function PricingPage() {
  return (
    <>
      <JsonLd data={[pricingSchema, faqSchema]} />
      <main className="min-h-screen bg-[#0A0A0A] pt-32 pb-24">
        {/* Hero */}
        <section className="container-custom text-center mb-20">
          <p className="label-caps mb-4">Transparent Pricing</p>
          <h1 className="heading-display text-5xl md:text-7xl mb-6">
            Photography <span className="text-gold-gradient">Packages</span>
          </h1>
          <div className="w-24 h-[2px] bg-gradient-to-r from-transparent via-gold to-transparent mx-auto mb-8" />
          <p className="text-body text-lg max-w-2xl mx-auto">
            Clear, honest pricing for every photography and film service. All packages include professional editing
            and commercial usage rights. Custom quotes available for unique projects.
          </p>
        </section>

        {/* Main Packages */}
        <section className="container-custom mb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
            {packages.map((pkg) => (
              <div
                key={pkg.id}
                className={`card p-8 relative flex flex-col ${
                  pkg.popular ? "border-gold/60 bg-gold/5" : ""
                }`}
              >
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2 px-4 py-1 bg-gold text-[#0A0A0A] text-xs font-bold rounded-full uppercase tracking-wider">
                    Most Popular
                  </div>
                )}
                <div className="mb-6">
                  <p className="label-caps mb-1 text-gold">{pkg.category}</p>
                  <h2 className="font-heading font-bold text-2xl text-brand-text mb-1">
                    {pkg.name}
                  </h2>
                  <p className="text-brand-text-muted text-sm">{pkg.tagline}</p>
                </div>

                <div className="mb-6">
                  <p className="text-brand-text-muted text-sm mb-1">Starting from</p>
                  <p className="font-heading text-4xl font-bold text-gold">
                    KES {pkg.price.toLocaleString()}
                  </p>
                  <p className="text-brand-text-muted text-sm mt-1">{pkg.duration}</p>
                </div>

                <ul className="space-y-3 mb-8 flex-1">
                  {pkg.features.map((feature) => (
                    <li key={feature} className="flex items-start gap-3">
                      <Check size={16} className="text-gold shrink-0 mt-0.5" />
                      <span className="text-brand-text-secondary text-sm">{feature}</span>
                    </li>
                  ))}
                </ul>

                <Link
                  href="/book"
                  className={`flex items-center justify-center gap-2 px-6 py-3 rounded-md text-sm font-semibold transition-all duration-300 ${
                    pkg.popular
                      ? "bg-gold text-[#0A0A0A] hover:bg-gold-light"
                      : "border border-brand-border text-brand-text-secondary hover:border-gold/50 hover:text-gold"
                  }`}
                >
                  <span>Book This Package</span>
                  <ArrowRight size={16} />
                </Link>
              </div>
            ))}
          </div>
        </section>

        {/* A La Carte Rates */}
        <section className="container-custom mb-24">
          <div className="max-w-3xl mx-auto">
            <h2 className="heading-display text-3xl md:text-4xl mb-4 text-center">
              Individual Service Rates
            </h2>
            <p className="text-body text-center mb-12">
              Need a specific service? Below are our starting rates. All prices are in KES and exclude travel beyond 50km from Meru.
            </p>

            <div className="card overflow-hidden">
              <table className="w-full">
                <thead>
                  <tr className="border-b border-brand-border">
                    <th className="text-left p-4 text-brand-text-muted text-xs uppercase tracking-wider">
                      Service
                    </th>
                    <th className="text-right p-4 text-brand-text-muted text-xs uppercase tracking-wider">
                      Starting From
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {serviceRates.map((rate, i) => (
                    <tr
                      key={rate.service}
                      className={`border-b border-brand-border/50 ${
                        i === serviceRates.length - 1 ? "border-0" : ""
                      }`}
                    >
                      <td className="p-4 text-brand-text text-sm">{rate.service}</td>
                      <td className="p-4 text-right text-gold font-semibold text-sm">
                        KES {rate.from.toLocaleString()}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="text-brand-text-muted text-xs text-center mt-4">
              All prices are starting rates. Final pricing depends on scope, location, and specific requirements.
            </p>
          </div>
        </section>

        {/* FAQs */}
        <section className="container-custom mb-24">
          <h2 className="heading-display text-3xl md:text-4xl mb-12 text-center">
            Pricing <span className="text-gold-gradient">FAQs</span>
          </h2>
          <div className="max-w-3xl mx-auto space-y-6">
            {faqSchema.mainEntity.map((faq, index) => (
              <details key={index} className="card p-6 group cursor-pointer">
                <summary className="font-heading font-medium text-brand-text text-lg list-none flex items-center justify-between">
                  {faq.name}
                  <span className="text-gold ml-4 text-xl shrink-0 group-open:rotate-45 transition-transform">+</span>
                </summary>
                <p className="text-brand-text-secondary leading-relaxed mt-4 text-sm">
                  {faq.acceptedAnswer.text}
                </p>
              </details>
            ))}
          </div>
        </section>

        {/* CTA */}
        <section className="container-custom text-center">
          <div className="max-w-2xl mx-auto card p-12">
            <h2 className="heading-display text-3xl md:text-4xl mb-4">
              Need a custom quote?
            </h2>
            <p className="text-body mb-8">
              Every project is unique. Get in touch and we\u2019ll create a package tailored to your exact needs and budget.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <Link href="/contact" className="btn-primary">
                <Mail size={18} />
                <span>Request a Quote</span>
              </Link>
              <a
                href="tel:+254700000000"
                className="flex items-center gap-2 px-6 py-3 border border-brand-border rounded-md text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300 text-sm"
              >
                <Phone size={16} />
                <span>Call Us Directly</span>
              </a>
            </div>
          </div>
        </section>
      </main>
    </>
  );
}
