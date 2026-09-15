import type { Metadata } from "next";
import { Heart } from "lucide-react";
import ServicePageTemplate from "@/components/seo/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Wedding Photography in Meru & Nairobi Kenya | Brifford Media",
  description:
    "Award-winning wedding photography in Meru, Nairobi, and across Kenya. Brifford Media captures your love story with artistry and emotion. Book Kenya's most trusted wedding photographers.",
  alternates: { canonical: "https://briffordmedia.co.ke/services/wedding-photography" },
  openGraph: {
    title: "Wedding Photography in Kenya | Brifford Media",
    description:
      "Kenya's most trusted wedding photographers. Serving Meru, Nairobi, and all of Kenya with timeless, emotional wedding photography.",
    url: "https://briffordmedia.co.ke/services/wedding-photography",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  keywords: [
    "wedding photographer Meru",
    "wedding photographer Nairobi",
    "wedding photography Kenya",
    "best wedding photographer Kenya",
    "wedding photographer prices Kenya",
  ],
};

export default function WeddingPhotographyPage() {
  return (
    <ServicePageTemplate
      service={{
        slug: "wedding-photography",
        title: "Wedding Photography",
        subtitle: "Timeless Love Stories",
        heroTagline:
          "Your wedding day is the most important day of your life. We ensure every tear, every laugh, and every fleeting glance is preserved for generations.",
        description:
          "Award-winning wedding photography in Meru, Nairobi, and across Kenya. We approach each wedding as a unique love story, blending photojournalistic authenticity with fine-art aesthetics.",
        longDescription:
          "With years of experience photographing weddings across Kenya — from intimate Meru ceremonies to grand Nairobi ballroom celebrations — Brifford Media brings a blend of photojournalistic spontaneity and artful portraiture to every wedding. We arrive early, stay late, and never miss a moment. Our editing style is timeless: rich, cinematic, and true to the mood of your day.",
        icon: Heart,
        features: [
          "Full-day coverage (up to 10 hours)",
          "Pre-wedding consultation and shot planning",
          "Minimum 500 professionally edited images",
          "Online gallery with private download link",
          "Engagement/couple session included in premium packages",
          "Drone aerial photography available",
          "Second shooter available for large weddings",
          "USB drive with full resolution images",
          "30-day photo delivery guarantee",
          "Printed photobook option available",
        ],
        faqs: [
          {
            q: "How far in advance should I book a wedding photographer?",
            a: "We recommend booking 6–12 months in advance, especially for peak wedding season (December–January and June–August). Popular dates fill up quickly, so reach out as soon as you have your venue confirmed.",
          },
          {
            q: "Do you travel outside Meru and Nairobi?",
            a: "Absolutely. We photograph weddings across Kenya — Mombasa, Nakuru, Kisumu, Diani, and beyond. Travel fees apply for destinations more than 100km from Meru.",
          },
          {
            q: "How long until we receive our wedding photos?",
            a: "We guarantee delivery of your professionally edited gallery within 30 days. For rush delivery, please discuss with us at booking.",
          },
          {
            q: "What photography style do you use?",
            a: "We blend photojournalistic storytelling (candid, real moments) with fine-art portraiture (posed, compositionally beautiful shots). The result is a complete, emotionally authentic record of your day.",
          },
          {
            q: "Do you offer wedding videography as well?",
            a: "Yes! We offer cinematic wedding film production as a separate service or bundled with photography for a discounted package. See our Films page for examples.",
          },
        ],
        keywords: [
          "wedding photographer Meru",
          "wedding photographer Nairobi",
          "wedding photography Kenya",
        ],
      }}
    />
  );
}
