import PortfolioClient from "@/components/portfolio/PortfolioClient";
import { getCategories, getProjects } from "@/actions/portfolio";
import { getSiteSettings } from "@/actions/settings";
import JsonLd from "@/components/seo/JsonLd";
import type { Metadata } from "next";

export const dynamic = 'force-dynamic';

export const metadata: Metadata = {
  title: "Portfolio — Photography Gallery | Brifford Media, Meru & Nairobi Kenya",
  description: "Explore Brifford Media's photography portfolio. Browse stunning galleries of weddings, corporate events, fashion, portraits, and drone photography across Kenya.",
  alternates: { canonical: "https://briffordmedia.co.ke/portfolio" },
  openGraph: {
    title: "Photography Portfolio | Brifford Media Kenya",
    description: "Browse our portfolio of premium photography: weddings, corporate, fashion, portraits, drone and more — serving Meru, Nairobi and across Kenya.",
    url: "https://briffordmedia.co.ke/portfolio",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
    type: "website",
  },
};

const portfolioSchema = {
  "@context": "https://schema.org",
  "@type": "CollectionPage",
  name: "Photography Portfolio | Brifford Media",
  description: "Premium photography portfolio featuring weddings, corporate, fashion, portraits, drone and event photography across Kenya.",
  url: "https://briffordmedia.co.ke/portfolio",
  publisher: {
    "@id": "https://briffordmedia.co.ke/#organization",
  },
};

export default async function PortfolioPage() {
  const { data: categories } = await getCategories();
  const { data: projects } = await getProjects({ published: true });
  const settings = await getSiteSettings();

  return (
    <>
      <JsonLd data={portfolioSchema} />
      <PortfolioClient categories={categories || []} projects={projects || []} settings={settings} />
    </>
  );
}
