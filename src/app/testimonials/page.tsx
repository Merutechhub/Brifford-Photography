import TestimonialsClient from "@/components/testimonials/TestimonialsClient";
import { getTestimonials, getSiteSettings } from "@/actions/settings";

export const dynamic = 'force-dynamic';

export const metadata = {
  title: "Testimonials | Brifford Photography",
  description: "Read what our clients say about their experience with Brifford Photography.",
};

export default async function TestimonialsPage() {
  const [{ data: testimonials }, settings] = await Promise.all([
    getTestimonials({ approved: true }),
    getSiteSettings(),
  ]);

  return (
    <TestimonialsClient testimonials={testimonials || []} settings={settings} />
  );
}
