import Image from "next/image";
import { Camera, Award, Users, Heart } from "lucide-react";
import { getSiteSettings, getTeamMembers, getAwards } from "@/actions/settings";
import AboutClient from "./AboutClient";

export const metadata = {
  title: "About Brifford Media — Award-Winning Photographers in Meru & Nairobi, Kenya",
  description: "Meet the team behind Brifford Media Company Ltd. — Kenya's premier photography and film studio based in Meru. Learn our story, values, and commitment to exceptional visual storytelling.",
  alternates: {
    canonical: "https://briffordmedia.co.ke/about",
  },
  openGraph: {
    title: "About Brifford Media — Award-Winning Photographers in Kenya",
    description: "Meet the creative team behind Brifford Media — Kenya's leading photography studio serving Meru, Nairobi, and beyond.",
    url: "https://briffordmedia.co.ke/about",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
};

export default async function AboutPage() {
  const [settings, teamMembers, awards] = await Promise.all([
    getSiteSettings(),
    getTeamMembers(),
    getAwards(),
  ]);

  return <AboutClient settings={settings} teamMembers={teamMembers} awards={awards} />;
}
