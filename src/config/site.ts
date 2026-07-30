import type { NavItem } from "@/types";

export const siteConfig = {
  name: "Brifford Photography",
  company: "Brifford Media Company Ltd.",
  tagline: "Capturing Moments. Creating Memories.",
  description:
    "Premium photography and film production in Kenya. Specializing in weddings, corporate events, fashion, and cinematic films.",
  url: "https://briffordphotography.com",
  email: "hello@briffordphotography.com",
  phone: "+254 700 000 000",
  location: "Nairobi, Kenya",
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
};

export const navigation: NavItem[] = [
  { label: "Home", href: "/" },
  {
    label: "Portfolio",
    href: "/portfolio",
    children: [
      { label: "Weddings", href: "/portfolio/weddings" },
      { label: "Traditional Weddings", href: "/portfolio/traditional-weddings" },
      { label: "Engagements", href: "/portfolio/engagements" },
      { label: "Graduation", href: "/portfolio/graduation" },
      { label: "Corporate", href: "/portfolio/corporate" },
      { label: "Family", href: "/portfolio/family" },
      { label: "Fashion", href: "/portfolio/fashion" },
      { label: "Lifestyle", href: "/portfolio/lifestyle" },
      { label: "Drone", href: "/portfolio/drone" },
      { label: "Commercial", href: "/portfolio/commercial" },
    ],
  },
  { label: "Films", href: "/films" },
  { label: "Store", href: "/store" },
  { label: "About", href: "/about" },
  { label: "Testimonials", href: "/testimonials" },
  { label: "Blog", href: "/blog" },
  { label: "Contact", href: "/contact" },
];
