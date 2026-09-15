import type { Metadata } from "next";
import { Camera } from "lucide-react";
import ServicePageTemplate from "@/components/seo/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Portrait Photography in Meru & Nairobi Kenya | Brifford Media",
  description:
    "Professional portrait photography in Meru and Nairobi. Graduation portraits, personal branding, family sessions, and lifestyle photography by Brifford Media.",
  alternates: { canonical: "https://briffordmedia.co.ke/services/portrait-photography" },
  openGraph: {
    title: "Portrait Photography Kenya | Brifford Media",
    description:
      "Graduation, personal branding, family, and lifestyle portrait photography in Meru, Nairobi, and across Kenya.",
    url: "https://briffordmedia.co.ke/services/portrait-photography",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  keywords: [
    "portrait photographer Meru",
    "portrait photography Nairobi",
    "graduation photographer Kenya",
    "family photographer Kenya",
    "personal branding photographer Nairobi",
  ],
};

export default function PortraitPhotographyPage() {
  return (
    <ServicePageTemplate
      service={{
        slug: "portrait-photography",
        title: "Portrait Photography",
        subtitle: "Your Authentic Self, Beautifully Captured",
        heroTagline:
          "Whether celebrating a graduation, building your personal brand, or capturing a family milestone, we create portraits that you will treasure forever.",
        description:
          "Professional portrait photography in Meru and Nairobi — graduation portraits, personal branding headshots, family sessions, and lifestyle photography.",
        longDescription:
          "A great portrait tells your story. At Brifford Media, we create relaxed, authentic portraits by building a connection with every subject before we pick up a camera. Whether you\u2019re a graduate marking a life milestone, a professional building your personal brand on LinkedIn, a family wanting beautiful memories, or an individual who simply wants a stunning portrait, we create images that genuinely look like you \u2014 on your best day.",
        icon: Camera,
        features: [
          "Graduation and academic portraits",
          "Personal branding and LinkedIn headshots",
          "Family and couple portrait sessions",
          "Lifestyle and outdoor portrait sessions",
          "Maternity and newborn photography",
          "Professional wardrobe consultation",
          "Multiple outfit changes",
          "Indoor studio and outdoor location options",
          "Fully retouched digital images",
          "Print-ready files included",
        ],
        faqs: [
          {
            q: "What should I wear for a portrait session?",
            a: "We send a detailed wardrobe guide when you book. Generally, solid colours, well-fitted clothing, and minimal patterns photograph best. We recommend 2\u20133 outfit options.",
          },
          {
            q: "Where are portrait sessions held?",
            a: "We work in our preferred outdoor locations in Meru and Nairobi, or at a location meaningful to you. Studio sessions are also available.",
          },
          {
            q: "How many photos do I receive?",
            a: "A standard 1-hour portrait session delivers 25\u201340 fully edited images. Extended sessions include more images.",
          },
          {
            q: "Can I book for a graduation shoot?",
            a: "Yes! Graduation portraits are one of our most popular services. We recommend booking 2\u20133 weeks before your graduation date to ensure availability.",
          },
        ],
        keywords: [
          "portrait photographer Meru",
          "graduation photographer Kenya",
          "personal branding photographer Nairobi",
        ],
      }}
    />
  );
}
