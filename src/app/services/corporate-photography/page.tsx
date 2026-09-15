import type { Metadata } from "next";
import { Building } from "lucide-react";
import ServicePageTemplate from "@/components/seo/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Corporate Photography in Nairobi & Meru Kenya | Brifford Media",
  description:
    "Professional corporate photography for Kenyan businesses. Executive headshots, team photos, product launches, and corporate event coverage in Nairobi and Meru.",
  alternates: { canonical: "https://briffordmedia.co.ke/services/corporate-photography" },
  openGraph: {
    title: "Corporate Photography Kenya | Brifford Media",
    description:
      "Elevate your brand with professional corporate photography. Executive headshots, team photos, events, and product imagery across Kenya.",
    url: "https://briffordmedia.co.ke/services/corporate-photography",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  keywords: [
    "corporate photographer Nairobi",
    "corporate photography Kenya",
    "executive headshots Nairobi",
    "business photography Kenya",
    "corporate event photographer Kenya",
  ],
};

export default function CorporatePhotographyPage() {
  return (
    <ServicePageTemplate
      service={{
        slug: "corporate-photography",
        title: "Corporate Photography",
        subtitle: "Professional Brand Imagery",
        heroTagline:
          "First impressions matter. Professional photography communicates trust, credibility, and brand excellence — before a single word is read.",
        description:
          "Corporate photography services for Kenyan businesses, NGOs, startups, and enterprises. From executive headshots to full-team shoots and event coverage.",
        longDescription:
          "Brifford Media works with Kenyan corporations, SMEs, NGOs, and startups to create professional imagery that strengthens their brand identity. Whether it's a CEO headshot for LinkedIn, team photographs for your website, product launch coverage, or annual conference documentation, we deliver images that communicate authority and trust. We operate across Nairobi's CBD, Westlands, Upperhill, and in Meru's growing business district.",
        icon: Building,
        features: [
          "Executive portrait and headshot sessions",
          "Company team photography",
          "Corporate event documentation",
          "Product and brand photography",
          "Office and workspace photography",
          "Annual report imagery",
          "Conference and seminar coverage",
          "Same-day turnaround available for urgent projects",
          "Social media-ready image formatting",
          "Commercial licensing included",
        ],
        faqs: [
          {
            q: "How long does a corporate headshot session take?",
            a: "Individual executive sessions typically take 20–30 minutes per person. Team headshot sessions are planned around your team size — we can efficiently photograph 30+ people in a half-day session.",
          },
          {
            q: "Can you come to our office?",
            a: "Yes. We bring professional lighting, backdrop equipment, and all necessary gear to your Nairobi or Meru office. No need to travel to a studio.",
          },
          {
            q: "Do you offer rush delivery?",
            a: "Standard delivery is 3–5 business days. Rush delivery (24–48 hours) is available at an additional fee.",
          },
          {
            q: "What is the typical cost for corporate photography?",
            a: "Pricing depends on scope, team size, and usage rights. Half-day corporate sessions start from KES 25,000. Contact us for a custom quote.",
          },
        ],
        keywords: [
          "corporate photographer Nairobi",
          "corporate photography Kenya",
          "executive headshots Kenya",
        ],
      }}
    />
  );
}
