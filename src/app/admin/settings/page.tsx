import { createClient } from "@/lib/supabase/server";
import {
  getSiteSettings,
  getHeroSlides,
  getFAQs,
  getAwards,
  getTeamMembers,
} from "@/actions/settings";
import { redirect } from "next/navigation";
import SettingsForm from "./SettingsForm";

export const metadata = {
  title: "Site Settings | Brifford Admin",
};

export default async function AdminSettingsPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  // Fetch all CMS data in parallel
  const [settings, heroSlides, faqs, awards, teamMembers] = await Promise.all([
    getSiteSettings(),
    getHeroSlides(),
    getFAQs(),
    getAwards(),
    getTeamMembers(),
  ]);

  return (
    <div className="p-8 max-w-6xl mx-auto">
      <div className="mb-8">
        <h1 className="heading-display text-3xl">Site Settings</h1>
        <p className="text-brand-text-muted mt-1">
          Control every piece of content, wording, and media across the website.
        </p>
      </div>

      <SettingsForm
        settings={settings}
        heroSlides={heroSlides}
        faqs={faqs}
        awards={awards}
        teamMembers={teamMembers}
      />
    </div>
  );
}
