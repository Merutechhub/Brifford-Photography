import type { Metadata } from "next";
import { Aperture } from "lucide-react";
import ServicePageTemplate from "@/components/seo/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Drone & Aerial Photography in Kenya | Brifford Media",
  description:
    "Licensed drone photography and aerial videography in Kenya. Wedding aerial coverage, real estate photography, land surveys, and event drone footage across Meru, Nairobi, and beyond.",
  alternates: { canonical: "https://briffordmedia.co.ke/services/drone-photography" },
  openGraph: {
    title: "Drone Photography Kenya | Brifford Media",
    description:
      "Licensed drone photography and 4K aerial videography for weddings, real estate, events, and commercial projects across Kenya.",
    url: "https://briffordmedia.co.ke/services/drone-photography",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  keywords: [
    "drone photography Kenya",
    "aerial photographer Kenya",
    "drone videography Nairobi",
    "aerial wedding photography Kenya",
    "real estate drone photography Kenya",
  ],
};

export default function DronePhotographyPage() {
  return (
    <ServicePageTemplate
      service={{
        slug: "drone-photography",
        title: "Drone & Aerial Photography",
        subtitle: "Breathtaking Perspectives from Above",
        heroTagline:
          "See your world from a new angle. Licensed drone photography delivering stunning aerial imagery across Kenya\u2019s landscapes, cities, and events.",
        description:
          "Licensed drone photography and 4K aerial videography for weddings, real estate, agriculture, events, and commercial projects across Kenya.",
        longDescription:
          "Brifford Media operates fully licensed drone photography services across Kenya in compliance with KCAA (Kenya Civil Aviation Authority) regulations. We capture breathtaking 4K aerial footage and high-resolution aerial photography for a wide range of clients. Whether you need an aerial perspective of your wedding venue, a bird\u2019s-eye view of your property for real estate marketing, land survey imagery, or sweeping aerial coverage of a large event, our drone operators bring technical skill and creative vision to every flight.",
        icon: Aperture,
        features: [
          "KCAA-licensed drone operators",
          "4K UHD aerial video footage",
          "High-resolution aerial photography (50MP+)",
          "Wedding aerial coverage",
          "Real estate and property photography",
          "Agricultural and land survey imagery",
          "Event and concert aerial coverage",
          "Construction progress documentation",
          "Sunset and golden hour aerial shots",
          "Full KCAA permit coordination",
        ],
        faqs: [
          {
            q: "Is drone photography legal in Kenya?",
            a: "Yes, drone photography is legal in Kenya under KCAA regulations. Brifford Media holds all required KCAA licences and permits. We handle all regulatory compliance so you don\u2019t have to.",
          },
          {
            q: "What weather conditions affect drone flying?",
            a: "We cannot fly in rain, heavy wind (above 25 km/h), or near restricted airspace. We monitor conditions closely and reschedule if necessary at no extra charge.",
          },
          {
            q: "Can drones fly at indoor venues?",
            a: "Indoor drone flying is technically possible but requires specific conditions (high ceilings, no sprinkler systems, venue permissions). We assess each indoor request case by case.",
          },
          {
            q: "How high can your drone fly?",
            a: "KCAA regulations permit recreational and commercial drones to fly up to 400 feet (120m) above ground level outside restricted zones. We operate within all legal limits.",
          },
          {
            q: "Do you cover areas outside Nairobi and Meru?",
            a: "Yes. We travel across Kenya for drone projects. Travel fees apply for locations more than 100km from Meru. We have experience in Mombasa, Nakuru, the Rift Valley, and Coast region.",
          },
        ],
        keywords: [
          "drone photography Kenya",
          "aerial photographer Kenya",
          "drone videography Nairobi",
        ],
      }}
    />
  );
}
