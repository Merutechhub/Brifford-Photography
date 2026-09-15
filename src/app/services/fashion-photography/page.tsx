import type { Metadata } from "next";
import { Star } from "lucide-react";
import ServicePageTemplate from "@/components/seo/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Fashion & Editorial Photography in Kenya | Brifford Media",
  description:
    "High-fashion editorial photography, lookbooks, and brand campaigns in Kenya. Brifford Media creates striking fashion imagery for designers, models, and brands across Nairobi and East Africa.",
  alternates: { canonical: "https://briffordmedia.co.ke/services/fashion-photography" },
  openGraph: {
    title: "Fashion Photography Kenya | Brifford Media",
    description:
      "Editorial fashion photography, model portfolios, lookbooks, and brand campaigns across Nairobi and Kenya.",
    url: "https://briffordmedia.co.ke/services/fashion-photography",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  keywords: [
    "fashion photographer Kenya",
    "fashion photography Nairobi",
    "editorial photographer Kenya",
    "model photography Kenya",
    "lookbook photographer Nairobi",
  ],
};

export default function FashionPhotographyPage() {
  return (
    <ServicePageTemplate
      service={{
        slug: "fashion-photography",
        title: "Fashion & Editorial Photography",
        subtitle: "Visual Fashion Stories",
        heroTagline:
          "Striking, editorial-quality fashion imagery that positions your brand at the forefront of Kenya\u2019s creative industry.",
        description:
          "High-fashion photography for designers, brands, models, and creative agencies across Kenya and East Africa.",
        longDescription:
          "From Nairobi Fashion Week to independent designer lookbooks, Brifford Media creates compelling fashion imagery that tells a story. We work with fashion designers, clothing brands, models building their portfolio, and creative agencies who need standout editorial photography. Our approach blends strong art direction with technical mastery of light, colour, and composition — delivering images that compete with international standards.",
        icon: Star,
        features: [
          "Editorial and high-fashion shoot direction",
          "Model portfolio building sessions",
          "Lookbook and e-commerce photography",
          "Campaign and advertising imagery",
          "Makeup artist and stylist coordination",
          "Studio and outdoor location options",
          "Post-production colour grading and retouching",
          "Usage rights for print and digital",
          "Same-day social media selects available",
          "Behind-the-scenes content for social media",
        ],
        faqs: [
          {
            q: "Do you work with beginner models?",
            a: "Absolutely. We specialise in helping new models build strong, diverse portfolios. We provide direction throughout the shoot so you always look your best.",
          },
          {
            q: "What locations do you use for fashion shoots?",
            a: "We have access to studios in Nairobi and use a variety of curated outdoor locations across Nairobi and Meru \u2014 from urban architecture to natural landscapes.",
          },
          {
            q: "Can you help with creative direction and styling?",
            a: "Yes. We offer full creative direction for fashion projects. We can coordinate makeup artists, stylists, and set design for complete editorial productions.",
          },
          {
            q: "How many images will I receive?",
            a: "Deliverables depend on the scope of the project. A 4-hour model portfolio session typically yields 60\u201380 fully retouched images. Brand campaigns are scoped individually.",
          },
        ],
        keywords: [
          "fashion photographer Kenya",
          "editorial photographer Nairobi",
        ],
      }}
    />
  );
}
