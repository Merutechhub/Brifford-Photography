import type { Metadata } from "next";
import { Inter, Outfit } from "next/font/google";
import Header from "@/components/layout/Header";
import Footer from "@/components/layout/Footer";
import ClientLayoutWrapper from "@/components/layout/ClientLayoutWrapper";
import JsonLd from "@/components/seo/JsonLd";
import { siteConfig } from "@/config/site";
import { Analytics } from "@vercel/analytics/react";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const outfit = Outfit({
  subsets: ["latin"],
  variable: "--font-outfit",
  display: "swap",
  weight: ["200", "300", "400", "500", "600", "700"],
});

// ─────────────────────────────────────────────────────────────────────────────
// Global Metadata — all pages inherit and can override via their own metadata
// export or generateMetadata(). metadataBase is REQUIRED for absolute OG URLs.
// ─────────────────────────────────────────────────────────────────────────────
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: `${siteConfig.name} — ${siteConfig.tagline}`,
    template: `%s | ${siteConfig.name}`,
  },
  description: siteConfig.description,
  keywords: siteConfig.keywords,
  authors: [{ name: siteConfig.company, url: siteConfig.url }],
  creator: siteConfig.company,
  publisher: siteConfig.company,
  // ── Canonical ─────────────────────────────────────────────────────────────
  alternates: {
    canonical: siteConfig.url,
  },
  // ── Open Graph ────────────────────────────────────────────────────────────
  openGraph: {
    type: "website",
    locale: "en_KE",
    url: siteConfig.url,
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    siteName: siteConfig.name,
    images: [
      {
        url: "/og-default.jpg", // place a 1200×630 OG image in /public
        width: 1200,
        height: 630,
        alt: `${siteConfig.name} — Premium Photography & Film in Kenya`,
      },
    ],
  },
  // ── Twitter / X ───────────────────────────────────────────────────────────
  twitter: {
    card: "summary_large_image",
    site: "@briffordphoto",
    creator: "@briffordphoto",
    title: `${siteConfig.name} — ${siteConfig.tagline}`,
    description: siteConfig.description,
    images: ["/og-default.jpg"],
  },
  // ── Robots ────────────────────────────────────────────────────────────────
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  // ── Webmaster verification tokens (replace with real values) ──────────────
  verification: {
    google: "REPLACE_WITH_GSC_VERIFICATION_TOKEN",
    other: {
      "msvalidate.01": "REPLACE_WITH_BING_VERIFICATION_TOKEN",
    },
  },
  // ── Category ─────────────────────────────────────────────────────────────
  category: "Photography & Film Production",
};

// ─────────────────────────────────────────────────────────────────────────────
// Global JSON-LD: Organisation + LocalBusiness + WebSite
// These fire on every page and establish E-E-A-T signals site-wide.
// ─────────────────────────────────────────────────────────────────────────────
const organizationSchema = {
  "@context": "https://schema.org",
  "@type": ["Organization", "LocalBusiness", "ProfessionalService"],
  "@id": `${siteConfig.url}/#organization`,
  name: siteConfig.company,
  alternateName: siteConfig.name,
  url: siteConfig.url,
  logo: {
    "@type": "ImageObject",
    url: `${siteConfig.url}/logo-clean.png`,
    width: 200,
    height: 124,
  },
  image: `${siteConfig.url}/og-default.jpg`,
  description: siteConfig.description,
  telephone: siteConfig.phone,
  email: siteConfig.email,
  address: [
    {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.primary.city,
      addressRegion: siteConfig.address.primary.region,
      addressCountry: siteConfig.address.primary.countryCode,
    },
    {
      "@type": "PostalAddress",
      addressLocality: siteConfig.address.secondary.city,
      addressRegion: siteConfig.address.secondary.region,
      addressCountry: siteConfig.address.secondary.countryCode,
    },
  ],
  areaServed: [
    { "@type": "City", name: "Meru" },
    { "@type": "City", name: "Nairobi" },
    { "@type": "Country", name: "Kenya" },
  ],
  priceRange: siteConfig.priceRange,
  openingHoursSpecification: [
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"],
      opens: "08:00",
      closes: "18:00",
    },
    {
      "@type": "OpeningHoursSpecification",
      dayOfWeek: ["Saturday"],
      opens: "09:00",
      closes: "16:00",
    },
  ],
  sameAs: [
    siteConfig.socials.instagram,
    siteConfig.socials.facebook,
    siteConfig.socials.twitter,
    siteConfig.socials.youtube,
    siteConfig.socials.tiktok,
  ],
  foundingDate: String(siteConfig.foundingYear),
};

const websiteSchema = {
  "@context": "https://schema.org",
  "@type": "WebSite",
  "@id": `${siteConfig.url}/#website`,
  url: siteConfig.url,
  name: siteConfig.name,
  description: siteConfig.description,
  publisher: {
    "@id": `${siteConfig.url}/#organization`,
  },
  potentialAction: {
    "@type": "SearchAction",
    target: {
      "@type": "EntryPoint",
      urlTemplate: `${siteConfig.url}/blog?q={search_term_string}`,
    },
    "query-input": "required name=search_term_string",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-KE" className={`${inter.variable} ${outfit.variable}`}>
      <body className="min-h-screen bg-[#0A0A0A] text-[#F5F0E8] antialiased">
        {/* Global structured data — injected into every page */}
        <JsonLd data={[organizationSchema, websiteSchema]} />
        <ClientLayoutWrapper header={<Header />} footer={<Footer />}>
          {children}
        </ClientLayoutWrapper>
        <Analytics />
      </body>
    </html>
  );
}
