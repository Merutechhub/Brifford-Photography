import TestimonialsClient from "@/components/testimonials/TestimonialsClient";
import { getTestimonials, getSiteSettings } from "@/actions/settings";
import JsonLd from "@/components/seo/JsonLd";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Client Testimonials — Reviews of Brifford Media | Kenya Photography Studio",
  description:
    "Read genuine reviews from clients who chose Brifford Media for their weddings, corporate events, and photography sessions across Meru, Nairobi, and Kenya.",
  alternates: { canonical: "https://briffordmedia.co.ke/testimonials" },
  openGraph: {
    title: "Client Reviews | Brifford Media Kenya Photography Studio",
    description:
      "Hear from real clients about their experience with Brifford Media — Kenya’s trusted photography and film studio.",
    url: "https://briffordmedia.co.ke/testimonials",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
};

export default async function TestimonialsPage() {
  const { data: testimonials } = await getTestimonials({ approved: true });
  const settings = await getSiteSettings();

  const reviewsSchema = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    "@id": "https://briffordmedia.co.ke/#organization",
    name: "Brifford Media Company Ltd.",
    ...(testimonials && testimonials.length > 0 && {
      aggregateRating: {
        "@type": "AggregateRating",
        ratingValue: "5",
        bestRating: "5",
        worstRating: "1",
        ratingCount: String(testimonials.length),
      },
      review: testimonials.slice(0, 5).map((t) => ({
        "@type": "Review",
        reviewRating: {
          "@type": "Rating",
          ratingValue: String(t.rating || 5),
          bestRating: "5",
        },
        author: {
          "@type": "Person",
          name: t.client_name || "Valued Client",
        },
        reviewBody: t.content || t.testimonial || "",
      })),
    }),
  };

  return (
    <>
      <JsonLd data={reviewsSchema} />
      <TestimonialsClient testimonials={testimonials || []} settings={settings} />
    </>
  );
}
