import { getSiteSettings } from "@/actions/settings";
import ContactClient from "@/components/contact/ContactClient";
import JsonLd from "@/components/seo/JsonLd";

export const metadata = {
  title: "Contact Brifford Media — Book a Photographer in Meru & Nairobi, Kenya",
  description:
    "Get in touch with Brifford Media to book your photoshoot or film production. We serve Meru, Nairobi, and all of Kenya for weddings, corporate events, fashion, and more.",
  alternates: { canonical: "https://briffordmedia.co.ke/contact" },
  openGraph: {
    title: "Contact Brifford Media | Book a Photographer in Kenya",
    description:
      "Book Brifford Media for your next photography or film project. Serving Meru, Nairobi, and across Kenya.",
    url: "https://briffordmedia.co.ke/contact",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
};

const contactSchema = {
  "@context": "https://schema.org",
  "@type": "ContactPage",
  name: "Contact Brifford Media",
  url: "https://briffordmedia.co.ke/contact",
  mainEntity: {
    "@id": "https://briffordmedia.co.ke/#organization",
  },
};

export default async function ContactPage() {
  const settings = await getSiteSettings();

  return (
    <>
      <JsonLd data={contactSchema} />
      <ContactClient settings={settings} />
    </>
  );
}
