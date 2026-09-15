import type { Metadata } from "next";
import { Film } from "lucide-react";
import ServicePageTemplate from "@/components/seo/ServicePageTemplate";

export const metadata: Metadata = {
  title: "Cinematic Film Production in Kenya | Wedding Films & Documentaries | Brifford Media",
  description:
    "4K cinematic film production in Kenya. Wedding films, documentaries, brand films, and music videos by Brifford Media \u2014 Kenya\u2019s most trusted film production studio in Meru and Nairobi.",
  alternates: { canonical: "https://briffordmedia.co.ke/services/film-production" },
  openGraph: {
    title: "Cinematic Film Production Kenya | Brifford Media",
    description:
      "Wedding films, documentaries, brand films, and music videos. 4K cinematic film production serving Meru, Nairobi, and all of Kenya.",
    url: "https://briffordmedia.co.ke/services/film-production",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
  keywords: [
    "wedding videographer Kenya",
    "wedding videographer Nairobi",
    "wedding film production Kenya",
    "documentary filmmaker Kenya",
    "corporate video production Nairobi",
  ],
};

export default function FilmProductionPage() {
  return (
    <ServicePageTemplate
      service={{
        slug: "film-production",
        title: "Cinematic Film Production",
        subtitle: "Stories That Move People",
        heroTagline:
          "Beyond photography, we create cinematic films that transport viewers back to the most important moments of their lives \u2014 in 4K quality.",
        description:
          "4K cinematic film production in Kenya. Wedding films, documentaries, brand films, fashion films, and music videos by Brifford Media.",
        longDescription:
          "Film is the most powerful medium for storytelling. At Brifford Media, we approach every film project \u2014 whether a wedding highlight reel or a full brand documentary \u2014 with a director\u2019s eye and an editor\u2019s ear. We capture raw emotion, craft compelling narratives, and score everything with music that elevates the feeling. The result is a film that you will want to watch again and again, and share with everyone you love. Our 4K productions are delivered in cinema-quality resolution with professional colour grading and sound design.",
        icon: Film,
        features: [
          "4K Ultra HD cinematic production",
          "Wedding highlight films (3\u20136 minutes)",
          "Full-length wedding documentaries (60+ minutes)",
          "Brand and corporate documentary films",
          "Fashion and editorial films",
          "Music video production",
          "Drone aerial footage integration",
          "Professional colour grading",
          "Custom music licensing",
          "Private online delivery + USB drive",
        ],
        faqs: [
          {
            q: "How long is a wedding highlight film?",
            a: "Our wedding highlight films are typically 3\u20136 minutes \u2014 a cinematic summary of your entire day set to music. We also offer full-length documentary cuts (60\u201390 minutes) that include speeches, vows, and complete ceremony coverage.",
          },
          {
            q: "Do you combine filming and photography at weddings?",
            a: "Yes. Our bundled photography and videography packages are our most popular offering. Having a coordinated team means better coverage, no missed moments, and a consistent visual style across all deliverables.",
          },
          {
            q: "How long does film editing take?",
            a: "Wedding films typically take 6\u20138 weeks to deliver. Corporate and brand films vary by scope. Rush delivery is available.",
          },
          {
            q: "Can I choose the music for my wedding film?",
            a: "Absolutely. We provide a curated list of licensed music options, or we can use your chosen song (subject to licensing availability). We\u2019ll guide you through the best options for your film\u2019s mood.",
          },
          {
            q: "What format will I receive my film in?",
            a: "We deliver digital files in H.264/H.265 (MP4) format optimised for viewing on all screens and sharing on social media. 4K ProRes master files are available in premium packages.",
          },
        ],
        keywords: [
          "wedding videographer Kenya",
          "cinematic film production Kenya",
          "documentary filmmaker Nairobi",
        ],
      }}
    />
  );
}
