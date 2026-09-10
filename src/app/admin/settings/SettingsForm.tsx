"use client";

import { useActionState, useEffect, useRef, useState } from "react";
import {
  Save, Globe, Type, Phone, CheckCircle2, XCircle, Loader2,
  Layers, Film, Star, Trophy, Users, HelpCircle, Clock, Layout, ImageIcon,
} from "lucide-react";
import { saveSettingsAction, type SettingsActionState } from "@/actions/settings";
import HeroSlidesManager from "./HeroSlidesManager";
import FAQManager from "./FAQManager";
import AwardsManager from "./AwardsManager";
import TeamManager from "./TeamManager";
import ImagePicker from "@/components/admin/ImagePicker";
import type { HeroSlide, FAQ, Award, TeamMember } from "@/actions/settings";

const initialState: SettingsActionState = {};

type Tab = {
  id: string;
  label: string;
  icon: React.ElementType;
};

const TABS: Tab[] = [
  { id: "general", label: "General", icon: Globe },
  { id: "contact", label: "Contact & Socials", icon: Phone },
  { id: "hero", label: "Hero Slides", icon: Layers },
  { id: "sections", label: "Section Text", icon: Layout },
  { id: "cta", label: "Booking CTA", icon: Star },
  { id: "about", label: "About Page", icon: Type },
  { id: "portfolio", label: "Portfolio Page", icon: ImageIcon },
  { id: "faq", label: "FAQs", icon: HelpCircle },
  { id: "awards", label: "Awards", icon: Trophy },
  { id: "team", label: "Team", icon: Users },
  { id: "hours", label: "Working Hours", icon: Clock },
  { id: "films", label: "Films Section", icon: Film },
];

interface SettingsFormProps {
  settings: Record<string, string>;
  heroSlides: HeroSlide[];
  faqs: FAQ[];
  awards: Award[];
  teamMembers: TeamMember[];
}

export default function SettingsForm({ settings, heroSlides, faqs, awards, teamMembers }: SettingsFormProps) {
  const [state, formAction, isPending] = useActionState(saveSettingsAction, initialState);
  const [activeTab, setActiveTab] = useState("general");
  const bannerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (state.success || state.error) {
      bannerRef.current?.scrollIntoView({ behavior: "smooth", block: "nearest" });
    }
  }, [state.success, state.error, state.timestamp]);

  // Tabs that use the main form action (scalar key-value settings)
  const isFormTab = ["general", "contact", "sections", "cta", "about", "portfolio", "hours", "films"].includes(activeTab);
  // Tabs with their own CRUD actions
  const isCrudTab = ["hero", "faq", "awards", "team"].includes(activeTab);

  return (
    <div className="flex gap-8">
      {/* Sidebar Tabs */}
      <nav className="w-48 shrink-0 space-y-1">
        {TABS.map((tab) => (
          <button
            key={tab.id}
            onClick={() => setActiveTab(tab.id)}
            className={`w-full flex items-center gap-2.5 px-3 py-2.5 rounded-lg text-sm transition-all duration-200 text-left ${
              activeTab === tab.id
                ? "bg-gold/10 text-gold border border-gold/20"
                : "text-brand-text-secondary hover:text-brand-text hover:bg-surface-elevated"
            }`}
          >
            <tab.icon size={15} />
            {tab.label}
          </button>
        ))}
      </nav>

      {/* Content */}
      <div className="flex-1 min-w-0">
        {/* Feedback Banner */}
        <div ref={bannerRef}>
          {state.success && (
            <div className="flex items-center gap-3 rounded-xl border border-emerald-500/30 bg-emerald-500/10 px-5 py-4 text-emerald-400 mb-6">
              <CheckCircle2 size={18} className="shrink-0" />
              <p className="text-sm font-medium">Settings saved successfully! Changes are live.</p>
            </div>
          )}
          {state.error && (
            <div className="flex items-center gap-3 rounded-xl border border-red-500/30 bg-red-500/10 px-5 py-4 text-red-400 mb-6">
              <XCircle size={18} className="shrink-0" />
              <p className="text-sm font-medium">Failed to save: {state.error}</p>
            </div>
          )}
        </div>

        {/* ── CRUD-based tabs (no form submit) ─── */}
        {activeTab === "hero" && (
          <Section title="Hero Slides" description="Manage the homepage hero slideshow. Each slide has an image, title, and label.">
            <HeroSlidesManager initialSlides={heroSlides} />
          </Section>
        )}

        {activeTab === "faq" && (
          <Section title="FAQs" description="Add, edit, or remove frequently asked questions shown on the homepage.">
            <FAQManager initialFAQs={faqs} />
          </Section>
        )}

        {activeTab === "awards" && (
          <Section title="Awards & Achievements" description="Manage awards displayed on the homepage and about page.">
            <AwardsManager initialAwards={awards} />
          </Section>
        )}

        {activeTab === "team" && (
          <Section title="Team Members" description="Manage the team shown on the About page.">
            <TeamManager initialMembers={teamMembers} />
          </Section>
        )}

        {/* ── Form-based tabs ─── */}
        {isFormTab && (
          <form action={formAction} className="space-y-8">
            {/* ── GENERAL ── */}
            {activeTab === "general" && (
              <Section title="General Settings" description="Core site identity and branding.">
                <F label="Site Name" name="site_name" defaultValue={settings.site_name} placeholder="Brifford Photography" />
                <F label="Company Name" name="company_name" defaultValue={settings.company_name} placeholder="Brifford Media Company Ltd." />
                <F label="Tagline" name="tagline" defaultValue={settings.tagline} placeholder="Capturing Moments. Creating Memories." />
                <FA label="Footer Description" name="footer_description" defaultValue={settings.footer_description} placeholder="Short tagline shown in footer…" rows={2} />
              </Section>
            )}

            {/* ── CONTACT & SOCIALS ── */}
            {activeTab === "contact" && (
              <Section title="Contact & Socials" description="Contact details and social media links used across the site.">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <F label="Contact Email" name="contact_email" type="email" defaultValue={settings.contact_email} placeholder="hello@studio.com" />
                  <F label="Contact Phone" name="contact_phone" defaultValue={settings.contact_phone} placeholder="+254 700 000 000" />
                  <F label="Location" name="location" defaultValue={settings.location} placeholder="Nairobi, Kenya" />
                </div>
                <div className="mt-6 pt-6 border-t border-brand-border">
                  <p className="text-xs uppercase tracking-wider text-brand-text-muted mb-4">Social Links</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <F label="Instagram URL" name="instagram_url" type="url" defaultValue={settings.instagram_url} placeholder="https://instagram.com/..." />
                    <F label="Facebook URL" name="facebook_url" type="url" defaultValue={settings.facebook_url} placeholder="https://facebook.com/..." />
                    <F label="YouTube URL" name="youtube_url" type="url" defaultValue={settings.youtube_url} placeholder="https://youtube.com/@..." />
                    <F label="TikTok URL" name="tiktok_url" type="url" defaultValue={settings.tiktok_url} placeholder="https://tiktok.com/@..." />
                    <F label="Twitter / X URL" name="twitter_url" type="url" defaultValue={settings.twitter_url} placeholder="https://twitter.com/..." />
                  </div>
                </div>
              </Section>
            )}

            {/* ── SECTION TEXT ── */}
            {activeTab === "sections" && (
              <Section title="Section Headings" description="Labels and titles for each homepage section.">
                <div className="space-y-8">
                  <SectionGroup label="Featured Shoots">
                    <F label="Section Label" name="section_featured_label" defaultValue={settings.section_featured_label} placeholder="Portfolio" />
                    <F label="Section Title" name="section_featured_title" defaultValue={settings.section_featured_title} placeholder="Featured Shoots" />
                  </SectionGroup>
                  <SectionGroup label="Latest Films">
                    <F label="Section Label" name="section_films_label" defaultValue={settings.section_films_label} placeholder="Cinematic" />
                    <F label="Section Title" name="section_films_title" defaultValue={settings.section_films_title} placeholder="Latest Films" />
                  </SectionGroup>
                  <SectionGroup label="Testimonials">
                    <F label="Section Label" name="section_testimonials_label" defaultValue={settings.section_testimonials_label} placeholder="Testimonials" />
                    <F label="Section Title" name="section_testimonials_title" defaultValue={settings.section_testimonials_title} placeholder="What Our Clients Say" />
                  </SectionGroup>
                  <SectionGroup label="Awards">
                    <F label="Section Label" name="section_awards_label" defaultValue={settings.section_awards_label} placeholder="Recognition" />
                    <F label="Section Title" name="section_awards_title" defaultValue={settings.section_awards_title} placeholder="Awards & Achievements" />
                  </SectionGroup>
                  <SectionGroup label="FAQ">
                    <F label="Section Label" name="section_faq_label" defaultValue={settings.section_faq_label} placeholder="FAQ" />
                    <F label="Section Title" name="section_faq_title" defaultValue={settings.section_faq_title} placeholder="Common Questions" />
                  </SectionGroup>
                </div>
              </Section>
            )}

            {/* ── BOOKING CTA ── */}
            {activeTab === "cta" && (
              <Section title="Booking CTA Section" description="The big call-to-action banner at the bottom of the homepage.">
                <F label="Top Label (small caps)" name="cta_label" defaultValue={settings.cta_label} placeholder="Ready to Create Something Beautiful?" />
                <F label="Headline" name="cta_headline" defaultValue={settings.cta_headline} placeholder="Let's Capture Your Story" />
                <FA label="Body Text" name="cta_body" defaultValue={settings.cta_body} rows={3} placeholder="Descriptive paragraph…" />
                <FImg label="Background Image" name="cta_bg_image" defaultValue={settings.cta_bg_image} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-brand-border">
                  <div>
                    <p className="text-xs uppercase tracking-wider text-gold mb-3">Primary Button</p>
                    <F label="Button Text" name="cta_primary_text" defaultValue={settings.cta_primary_text} placeholder="Book Your Session" />
                    <F label="Button Link" name="cta_primary_href" defaultValue={settings.cta_primary_href} placeholder="/book" />
                  </div>
                  <div>
                    <p className="text-xs uppercase tracking-wider text-brand-text-muted mb-3">Secondary Button</p>
                    <F label="Button Text" name="cta_secondary_text" defaultValue={settings.cta_secondary_text} placeholder="Explore Portfolio" />
                    <F label="Button Link" name="cta_secondary_href" defaultValue={settings.cta_secondary_href} placeholder="/portfolio" />
                  </div>
                </div>
                <div className="pt-4 border-t border-brand-border">
                  <p className="text-xs uppercase tracking-wider text-brand-text-muted mb-3">Hero CTA Buttons</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <p className="text-xs text-gold mb-2">Primary (on hero)</p>
                      <F label="Text" name="hero_cta_primary_text" defaultValue={settings.hero_cta_primary_text} placeholder="View Portfolio" />
                      <F label="Link" name="hero_cta_primary_href" defaultValue={settings.hero_cta_primary_href} placeholder="/portfolio" />
                    </div>
                    <div>
                      <p className="text-xs text-brand-text-muted mb-2">Secondary (on hero)</p>
                      <F label="Text" name="hero_cta_secondary_text" defaultValue={settings.hero_cta_secondary_text} placeholder="Book Session" />
                      <F label="Link" name="hero_cta_secondary_href" defaultValue={settings.hero_cta_secondary_href} placeholder="/book" />
                    </div>
                  </div>
                </div>
              </Section>
            )}

            {/* ── ABOUT PAGE ── */}
            {activeTab === "about" && (
              <Section title="About Page" description="Content for the /about page — story text, stats, hero image, and more.">
                <FImg label="Hero Background Image" name="about_hero_image" defaultValue={settings.about_hero_image} />
                <FImg label="Story Image (right column)" name="about_story_image" defaultValue={settings.about_story_image} />
                <F label="Years of Experience (floating card)" name="about_years_experience" defaultValue={settings.about_years_experience} placeholder="10+" />
                <div className="mt-6 pt-6 border-t border-brand-border">
                  <p className="text-xs uppercase tracking-wider text-brand-text-muted mb-4">Story Paragraphs</p>
                  <FA label="Paragraph 1" name="about_story_p1" defaultValue={settings.about_story_p1} rows={3} />
                  <FA label="Paragraph 2" name="about_story_p2" defaultValue={settings.about_story_p2} rows={3} />
                  <FA label="Paragraph 3" name="about_story_p3" defaultValue={settings.about_story_p3} rows={3} />
                </div>
                <div className="mt-6 pt-6 border-t border-brand-border">
                  <p className="text-xs uppercase tracking-wider text-brand-text-muted mb-4">Stats</p>
                  <div className="grid grid-cols-2 gap-4">
                    <F label="Projects Completed" name="about_stat_projects" defaultValue={settings.about_stat_projects} placeholder="500+" />
                    <F label="Happy Couples" name="about_stat_couples" defaultValue={settings.about_stat_couples} placeholder="300+" />
                    <F label="Corporate Clients" name="about_stat_corporates" defaultValue={settings.about_stat_corporates} placeholder="50+" />
                    <F label="Awards Won" name="about_stat_awards" defaultValue={settings.about_stat_awards} placeholder="12" />
                  </div>
                </div>
              </Section>
            )}

            {/* ── PORTFOLIO PAGE ── */}
            {activeTab === "portfolio" && (
              <Section title="Portfolio Page" description="Hero banner and content for the /portfolio page.">
                <FImg label="Hero Background Image" name="portfolio_hero_image" defaultValue={settings.portfolio_hero_image} />
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <F label="Hero Label (small caps)" name="portfolio_hero_label" defaultValue={settings.portfolio_hero_label} placeholder="Our Work" />
                  <F label="Hero Title" name="portfolio_hero_title" defaultValue={settings.portfolio_hero_title} placeholder="Portfolio" />
                </div>
              </Section>
            )}

            {/* ── WORKING HOURS ── */}
            {activeTab === "hours" && (
              <Section title="Working Hours" description="Business hours displayed on the contact and about pages.">
                <F label="Weekday Hours" name="hours_weekdays" defaultValue={settings.hours_weekdays} placeholder="8:00 AM – 6:00 PM" />
                <F label="Saturday Hours" name="hours_saturday" defaultValue={settings.hours_saturday} placeholder="9:00 AM – 4:00 PM" />
                <F label="Sunday Hours" name="hours_sunday" defaultValue={settings.hours_sunday} placeholder="By Appointment" />
              </Section>
            )}

            {/* ── FILMS SECTION ── */}
            {activeTab === "films" && (
              <Section title="Films Section Labels" description="Text shown in the Latest Films section on the homepage.">
                <F label="Section Label" name="section_films_label" defaultValue={settings.section_films_label} placeholder="Cinematic" />
                <F label="Section Title" name="section_films_title" defaultValue={settings.section_films_title} placeholder="Latest Films" />
                <p className="text-brand-text-muted text-sm mt-4">
                  To manage individual films, go to the{" "}
                  <a href="/admin/films" className="text-gold hover:underline">Films admin page</a>.
                </p>
              </Section>
            )}

            {/* Submit */}
            <div className="flex items-center justify-end gap-4 pt-4 border-t border-brand-border">
              {isPending && (
                <span className="flex items-center gap-2 text-sm text-brand-text-muted">
                  <Loader2 size={16} className="animate-spin" /> Saving…
                </span>
              )}
              <button
                type="submit"
                disabled={isPending}
                className="btn-primary disabled:opacity-60 disabled:cursor-not-allowed"
              >
                <span className="flex items-center gap-2">
                  <Save size={18} /> Save Settings
                </span>
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}

// ─── Reusable Sub-Components ────────────────────────────────────────────────

function Section({ title, description, children }: { title: string; description?: string; children: React.ReactNode }) {
  return (
    <div className="bg-surface border border-brand-border rounded-xl p-8">
      <div className="mb-6">
        <h2 className="font-heading text-xl text-brand-text">{title}</h2>
        {description && <p className="text-brand-text-muted text-sm mt-1">{description}</p>}
      </div>
      <div className="space-y-5">{children}</div>
    </div>
  );
}

function SectionGroup({ label, children }: { label: string; children: React.ReactNode }) {
  return (
    <div>
      <p className="text-xs text-gold uppercase tracking-wider mb-3">{label}</p>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 pl-3 border-l border-gold/20">{children}</div>
    </div>
  );
}

interface FProps {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  type?: string;
}

function F({ label, name, defaultValue = "", placeholder = "", type = "text" }: FProps) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-wider text-brand-text-muted mb-1.5 block">{label}</label>
      <input
        id={name} type={type} name={name} defaultValue={defaultValue} placeholder={placeholder}
        className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-2.5 text-brand-text placeholder:text-brand-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors text-sm"
      />
    </div>
  );
}

interface FAProps {
  label: string;
  name: string;
  defaultValue?: string;
  placeholder?: string;
  rows?: number;
}

function FA({ label, name, defaultValue = "", placeholder = "", rows = 3 }: FAProps) {
  return (
    <div>
      <label htmlFor={name} className="text-xs uppercase tracking-wider text-brand-text-muted mb-1.5 block">{label}</label>
      <textarea
        id={name} name={name} rows={rows} defaultValue={defaultValue} placeholder={placeholder}
        className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-2.5 text-brand-text placeholder:text-brand-text-muted/50 focus:outline-none focus:border-gold/50 transition-colors resize-none text-sm"
      />
    </div>
  );
}

// ── Image field: uses ImagePicker UI but keeps a hidden input for form submission
interface FImgProps {
  label: string;
  name: string;
  defaultValue?: string;
}

function FImg({ label, name, defaultValue = "" }: FImgProps) {
  const [value, setValue] = useState(defaultValue);
  return (
    <div>
      {/* Hidden input carries the value through the server action form */}
      <input type="hidden" name={name} value={value} />
      <ImagePicker
        label={label}
        value={value}
        onChange={setValue}
        aspectRatio="aspect-video"
        useSupabase
      />
    </div>
  );
}

