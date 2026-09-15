import type { NavItem } from "@/types";

export const siteConfig = {
  name: "Brifford Photography",
  company: "Brifford Media Company Ltd.",
  tagline: "Capturing Moments. Creating Memories.",
  description:
    "Award-winning photography & cinematic film production in Meru and Nairobi, Kenya. Specialising in weddings, corporate events, fashion, portraits, drone, and documentary films.",
  // ── Production URL ───────────────────────────────────────────────────────
  url: "https://briffordmedia.co.ke",
  email: "hello@briffordmedia.co.ke",
  phone: "+254 700 000 000",
  // ── Locations (Meru = primary, Nairobi = secondary) ──────────────────────
  location: "Meru & Nairobi, Kenya",
  address: {
    primary: {
      city: "Meru",
      region: "Meru County",
      country: "Kenya",
      countryCode: "KE",
    },
    secondary: {
      city: "Nairobi",
      region: "Nairobi County",
      country: "Kenya",
      countryCode: "KE",
    },
  },
  // ── Social profiles (used in sameAs JSON-LD) ─────────────────────────────
  socials: {
    instagram: "https://instagram.com/briffordphotography",
    facebook: "https://facebook.com/briffordphotography",
    twitter: "https://twitter.com/briffordphoto",
    youtube: "https://youtube.com/@briffordphotography",
    tiktok: "https://tiktok.com/@briffordphotography",
  },
  workingHours: {
    weekdays: "8:00 AM - 6:00 PM",
    saturday: "9:00 AM - 4:00 PM",
    sunday: "By Appointment",
  },
  // ── Business metadata ─────────────────────────────────────────────────────
  businessType: "ProfessionalService",
  priceRange: "KES 15,000 – KES 250,000",
  foundingYear: 2018,
  // ── Keyword themes for JSON-LD ────────────────────────────────────────────
  keywords: [
    "wedding photographer Meru",
    "wedding photographer Nairobi",
    "photographer Kenya",
    "corporate photographer Nairobi",
    "fashion photographer Kenya",
    "drone photography Kenya",
    "cinematic wedding films Kenya",
    "portrait photographer Meru",
    "event photographer Kenya",
    "Brifford Media",
    "Brifford Photography",
  ],
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  { label: "Services", href: "/services" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Films", href: "/films" },
  { label: "Pricing", href: "/pricing" },
  { label: "Store", href: "/store" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
