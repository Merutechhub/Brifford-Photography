import type { Metadata } from "next";
import { getProducts } from "@/actions/store";
import StoreClient from "./StoreClient";
import JsonLd from "@/components/seo/JsonLd";

export const metadata: Metadata = {
  title: "Photography Store \u2014 Prints, Presets & Products | Brifford Media Kenya",
  description:
    "Shop Brifford Media's photography store. Purchase fine art prints, Lightroom presets, and photography products. Premium quality from Kenya's leading photography studio.",
  alternates: { canonical: "https://briffordmedia.co.ke/store" },
  openGraph: {
    title: "Photography Store | Brifford Media Kenya",
    description:
      "Fine art prints, Lightroom presets, and premium photography products from Brifford Media \u2014 Meru & Nairobi, Kenya.",
    url: "https://briffordmedia.co.ke/store",
    type: "website",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
};

export default async function StorePage() {
  const { data: products } = await getProducts({ published: true });

  const storeSchema = {
    "@context": "https://schema.org",
    "@type": "Store",
    name: "Brifford Media Photography Store",
    description:
      "Fine art prints, Lightroom presets, and photography products from Brifford Media.",
    url: "https://briffordmedia.co.ke/store",
    seller: {
      "@id": "https://briffordmedia.co.ke/#organization",
    },
    ...(products && products.length > 0 && {
      hasOfferCatalog: {
        "@type": "OfferCatalog",
        name: "Photography Products",
        itemListElement: products.slice(0, 10).map((product, index) => ({
          "@type": "ListItem",
          position: index + 1,
          item: {
            "@type": "Product",
            name: product.name,
            description: product.description,
            image: product.image_url || "/og-default.jpg",
            offers: {
              "@type": "Offer",
              priceCurrency: "KES",
              price: product.price,
              availability: "https://schema.org/InStock",
              seller: {
                "@id": "https://briffordmedia.co.ke/#organization",
              },
            },
          },
        })),
      },
    }),
  };

  return (
    <>
      <JsonLd data={storeSchema} />
      <StoreClient products={products ?? []} />
    </>
  );
}
