import Image from "next/image";
import { Camera, Award, Users, Heart } from "lucide-react";
import { getSiteSettings, getTeamMembers, getAwards } from "@/actions/settings";
import AboutClient from "./AboutClient";

export const metadata = {
  title: "About Us | Brifford Photography",
  description: "Learn about Brifford Media Company — our story, team, and passion for visual storytelling.",
};

export default async function AboutPage() {
  const [settings, teamMembers, awards] = await Promise.all([
    getSiteSettings(),
    getTeamMembers(),
    getAwards(),
  ]);

  return <AboutClient settings={settings} teamMembers={teamMembers} awards={awards} />;
}
