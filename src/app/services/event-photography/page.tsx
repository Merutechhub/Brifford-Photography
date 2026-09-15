import type { Metadata } from "next";
import { Users } from "lucide-react";
import ServicePageTemplate from "@/components/seo/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Event Photography in Kenya | Brifford Media \u2014 Meru & Nairobi",
  description:
    "Professional event photography in Kenya. Birthdays, conferences, cultural events, galas, and product launches photographed with precision and artistry by Brifford Media.",
  alternates: { canonical: "https://briffordmedia.co.ke/services/event-photography" },
  openGraph: {
    title: "Event Photography Kenya | Brifford Media",
    description:
      "Birthdays, corporate events, conferences, cultural celebrations, and galas professionally documented across Meru, Nairobi, and Kenya.",
    url: "https://briffordmedia.co.ke/services/event-photography",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  keywords: [
    "event photographer Kenya",
    "event photography Nairobi",
    "birthday photographer Kenya",
    "conference photographer Nairobi",
    "gala photographer Kenya",
  ],
};

export default function EventPhotographyPage() {
  return (
    <ServicePageTemplate
      service={{
        slug: "event-photography",
        title: "Event Photography",
        subtitle: "Every Moment, Documented",
        heroTagline:
          "From intimate birthday celebrations to large-scale corporate conferences, we capture the energy, emotion, and highlights of your event.",
        description:
          "Professional event photography across Kenya. Birthdays, conferences, cultural events, galas, product launches, and more.",
        longDescription:
          "Events are filled with fleeting moments \u2014 a speaker\u2019s powerful point, a guest\u2019s delighted reaction, the first dance, the ribbon cutting. Brifford Media\u2019s event photographers are trained to anticipate and capture these moments as they happen. We work unobtrusively, ensuring guests feel comfortable and natural, while building a comprehensive visual record of your occasion. Whether you\u2019re hosting 20 or 2,000 people, we scale our team to match your event.",
        icon: Users,
        features: [
          "Birthdays and milestone celebrations",
          "Corporate events and conferences",
          "Galas and award ceremonies",
          "Cultural and traditional ceremonies",
          "Product launches and brand activations",
          "Church events and religious ceremonies",
          "School and university events",
          "Concerts and live performances",
          "Unobtrusive documentary approach",
          "Quick turnaround for social media content",
        ],
        faqs: [
          {
            q: "How many photographers do you send to an event?",
            a: "For small events (under 100 guests) a single photographer is usually sufficient. For larger events, we recommend 2\u20133 photographers to ensure comprehensive coverage. We scale our team to your event size.",
          },
          {
            q: "Do you offer video as well as photography for events?",
            a: "Yes. We can provide both photography and videography, either as a bundle or separately. Speak to us about a combined package.",
          },
          {
            q: "What is the turnaround time for event photos?",
            a: "We deliver a curated, edited gallery of event photos within 5\u20137 business days. Same-day social media selects (5\u201310 images) are available for an additional fee.",
          },
          {
            q: "Can you photograph events outside Kenya's major cities?",
            a: "Yes. We travel across Kenya for event coverage. Our base is in Meru, with strong presence in Nairobi. Travel fees apply for events further than 100km from Meru.",
          },
        ],
        keywords: [
          "event photographer Kenya",
          "conference photographer Nairobi",
          "birthday photographer Kenya",
        ],
      }}
    />
  );
}
