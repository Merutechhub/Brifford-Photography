import Link from "next/link";
import Image from "next/image";
import { Mail, Phone, MapPin } from "lucide-react";
import { navigation } from "@/config/site";
import { getSiteSettings } from "@/actions/settings";

function InstagramIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}
function FacebookIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
    </svg>
  );
}
function YoutubeIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
      <path d="m10 15 5-3-5-3z" />
    </svg>
  );
}
function TwitterIcon({ size = 16 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z" />
    </svg>
  );
}

export default async function Footer() {
  const currentYear = new Date().getFullYear();
  const settings = await getSiteSettings();

  const email = settings.contact_email || "hello@briffordphotography.com";
  const phone = settings.contact_phone || "+254 700 000 000";
  const location = settings.location || "Nairobi, Kenya";
  const company = settings.company_name || "Brifford Media Company Ltd.";
  const tagline = settings.tagline || "Capturing Moments. Creating Memories.";
  const footerDesc = settings.footer_description || "Premium photography and cinematic films based in Nairobi, Kenya.";
  const instagram = settings.instagram_url || "#";
  const facebook = settings.facebook_url || "#";
  const youtube = settings.youtube_url || "#";
  const twitter = settings.twitter_url || "#";

  const socials = [
    { icon: InstagramIcon, href: instagram, label: "Instagram" },
    { icon: FacebookIcon, href: facebook, label: "Facebook" },
    { icon: YoutubeIcon, href: youtube, label: "YouTube" },
    { icon: TwitterIcon, href: twitter, label: "Twitter" },
  ];

  return (
    <footer className="bg-[#080808] border-t border-[#1A1A1A] relative">
      <div className="h-[1px] bg-gradient-to-r from-transparent via-gold/30 to-transparent" />

      <div className="container-custom py-16 lg:py-24">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 lg:gap-8">
          {/* Brand Column */}
          <div className="lg:col-span-1">
            <Link href="/" className="inline-block mb-6">
              <Image
                src="/logo-clean.png"
                alt={company}
                width={200}
                height={124}
                className="object-contain h-12 w-auto max-w-[180px] opacity-90 hover:opacity-100 transition-opacity"
              />
            </Link>
            <p className="text-brand-text-secondary text-sm leading-relaxed mb-6 max-w-xs">
              {tagline} {footerDesc}
            </p>
            <div className="flex gap-3">
              {socials.map(({ icon: Icon, href, label }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={label}
                  className="w-10 h-10 flex items-center justify-center rounded-full border border-[#2A2520] text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-all duration-300"
                >
                  <Icon size={16} />
                </a>
              ))}
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="label-caps mb-6">Quick Links</h4>
            <ul className="space-y-3">
              {navigation.slice(0, 5).map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className="text-brand-text-secondary text-sm hover:text-gold transition-colors duration-300">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div>
            <h4 className="label-caps mb-6">Services</h4>
            <ul className="space-y-3">
              {[
                { label: "Wedding Photography", href: "/services/wedding-photography" },
                { label: "Corporate Photography", href: "/services/corporate-photography" },
                { label: "Fashion & Editorial", href: "/services/fashion-photography" },
                { label: "Cinematic Films", href: "/services/film-production" },
                { label: "Drone Photography", href: "/services/drone-photography" },
                { label: "Event Photography", href: "/services/event-photography" },
              ].map((service) => (
                <li key={service.label}>
                  <Link href={service.href} className="text-brand-text-secondary text-sm hover:text-gold transition-colors duration-300">
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact Info */}
          <div>
            <h4 className="label-caps mb-6">Get in Touch</h4>
            <ul className="space-y-4">
              <li className="flex items-start gap-3">
                <Mail size={16} className="text-gold mt-0.5 shrink-0" />
                <a href={`mailto:${email}`} className="text-brand-text-secondary text-sm hover:text-gold transition-colors duration-300">
                  {email}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <Phone size={16} className="text-gold mt-0.5 shrink-0" />
                <a href={`tel:${phone}`} className="text-brand-text-secondary text-sm hover:text-gold transition-colors duration-300">
                  {phone}
                </a>
              </li>
              <li className="flex items-start gap-3">
                <MapPin size={16} className="text-gold mt-0.5 shrink-0" />
                <span className="text-brand-text-secondary text-sm">{location}</span>
              </li>
            </ul>

            {/* Newsletter */}
            <div className="mt-8">
              <h4 className="label-caps mb-3">Newsletter</h4>
              <form className="flex gap-2">
                <input
                  type="email"
                  placeholder="Your email"
                  className="flex-1 bg-surface border border-brand-border rounded px-3 py-2 text-sm text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:border-gold/50 transition-colors"
                />
                <button
                  type="submit"
                  className="px-4 py-2 bg-gold text-[#0A0A0A] text-sm font-semibold rounded hover:bg-gold-light transition-colors"
                >
                  Join
                </button>
              </form>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-16 pt-8 border-t border-[#1A1A1A] flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-brand-text-muted text-xs">
            &copy; {currentYear} {company}. All rights reserved.
          </p>
          <div className="flex gap-6">
            <Link href="/privacy" className="text-brand-text-muted text-xs hover:text-gold transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-brand-text-muted text-xs hover:text-gold transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
