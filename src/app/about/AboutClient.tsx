"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { Camera, Award, Users, Heart } from "lucide-react";
import { useInView } from "@/hooks/useInView";
import type { TeamMember, Award as AwardType } from "@/actions/settings";

function InstagramIcon({ size = 14 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
      <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
      <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
    </svg>
  );
}

interface AboutClientProps {
  settings: Record<string, string>;
  teamMembers: TeamMember[];
  awards: AwardType[];
}

export default function AboutClient({ settings, teamMembers, awards }: AboutClientProps) {
  const { ref: storyRef, isInView: storyInView } = useInView({ threshold: 0.1 });
  const { ref: teamRef, isInView: teamInView } = useInView({ threshold: 0.1 });
  const { ref: statsRef, isInView: statsInView } = useInView({ threshold: 0.2 });

  const heroImage = settings.about_hero_image || "https://images.unsplash.com/photo-1516035069371-29a1b244cc32?w=1920&q=80";
  const storyImage = settings.about_story_image || "https://images.unsplash.com/photo-1554048612-b6a482bc67e5?w=800&q=80";
  const yearsExp = settings.about_years_experience || "10+";
  const p1 = settings.about_story_p1 || "Founded in Nairobi, Kenya, Brifford Media Company Ltd. is a premier photography and film production studio dedicated to capturing life's most meaningful moments with artistry and authenticity.";
  const p2 = settings.about_story_p2 || "With over a decade of experience, our team of passionate creatives has documented hundreds of weddings, corporate events, fashion shoots, and cinematic projects across East Africa and beyond.";
  const p3 = settings.about_story_p3 || "We believe every moment has a story worth telling. Our approach combines technical excellence with creative vision, ensuring that every image and frame we produce resonates with emotion and timeless beauty.";

  const stats = [
    { icon: Camera, value: settings.about_stat_projects || "500+", label: "Projects Completed" },
    { icon: Heart, value: settings.about_stat_couples || "300+", label: "Happy Couples" },
    { icon: Users, value: settings.about_stat_corporates || "50+", label: "Corporate Clients" },
    { icon: Award, value: settings.about_stat_awards || "12", label: "Awards Won" },
  ];

  return (
    <>
      {/* Hero */}
      <section className="relative h-[50vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center" style={{ backgroundImage: `url('${heroImage}')` }} />
        <div className="absolute inset-0 bg-black/60" />
        <div className="relative z-10 text-center">
          <motion.p initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="label-caps mb-4">
            Our Story
          </motion.p>
          <motion.h1 initial={{ opacity: 0, y: 30 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.3, duration: 0.8 }} className="heading-display text-5xl md:text-7xl">
            About Brifford
          </motion.h1>
          <motion.div initial={{ scaleX: 0 }} animate={{ scaleX: 1 }} transition={{ delay: 0.6, duration: 0.8 }} className="section-divider-center mt-6" />
        </div>
      </section>

      {/* Story Section */}
      <section className="section" ref={storyRef}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
            <motion.div initial={{ opacity: 0, x: -40 }} animate={storyInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8 }}>
              <p className="label-caps mb-3">Who We Are</p>
              <h2 className="heading-display text-3xl md:text-4xl mb-6">
                Passionate About
                <br />
                <span className="text-gold-gradient">Visual Storytelling</span>
              </h2>
              <div className="section-divider mb-6" />
              <div className="space-y-4 text-body">
                {p1 && <p>{p1}</p>}
                {p2 && <p>{p2}</p>}
                {p3 && <p>{p3}</p>}
              </div>
            </motion.div>

            <motion.div initial={{ opacity: 0, x: 40 }} animate={storyInView ? { opacity: 1, x: 0 } : {}} transition={{ duration: 0.8, delay: 0.2 }} className="relative">
              <div className="relative aspect-[3/4] rounded-xl overflow-hidden">
                <Image src={storyImage} alt="Brifford photographer at work" fill className="object-cover" unoptimized />
              </div>
              <div className="absolute -bottom-6 -left-6 bg-surface border border-brand-border rounded-lg p-6 shadow-lg max-w-[200px]">
                <p className="text-gold text-3xl font-heading font-semibold">{yearsExp}</p>
                <p className="text-brand-text-secondary text-sm mt-1">Years of Experience</p>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="section section-dark" ref={statsRef}>
        <div className="container-custom">
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {stats.map((stat, i) => (
              <motion.div
                key={stat.label}
                initial={{ opacity: 0, y: 30 }}
                animate={statsInView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.6, delay: i * 0.1 }}
                className="text-center"
              >
                <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-gold/10 flex items-center justify-center">
                  <stat.icon size={24} className="text-gold" />
                </div>
                <p className="text-3xl md:text-4xl font-heading font-semibold text-gold">{stat.value}</p>
                <p className="text-brand-text-secondary text-sm mt-2">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Team */}
      {teamMembers.length > 0 && (
        <section className="section" ref={teamRef}>
          <div className="container-custom">
            <motion.div initial={{ opacity: 0, y: 30 }} animate={teamInView ? { opacity: 1, y: 0 } : {}} transition={{ duration: 0.8 }} className="text-center mb-16">
              <p className="label-caps mb-3">The Team</p>
              <h2 className="heading-display text-3xl md:text-5xl">Meet the Creatives</h2>
              <div className="section-divider-center mt-4" />
            </motion.div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-8 max-w-5xl mx-auto">
              {teamMembers.map((member, i) => (
                <motion.div
                  key={member.id}
                  initial={{ opacity: 0, y: 40 }}
                  animate={teamInView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: i * 0.15 }}
                  className="text-center group"
                >
                  <div className="relative w-48 h-48 mx-auto mb-6 rounded-full overflow-hidden border-2 border-brand-border group-hover:border-gold/50 transition-colors duration-500">
                    {member.photo ? (
                      <Image src={member.photo} alt={member.name} fill className="object-cover transition-transform duration-700 group-hover:scale-110" unoptimized />
                    ) : (
                      <div className="w-full h-full bg-surface-elevated flex items-center justify-center">
                        <span className="text-4xl text-brand-text-muted">{member.name[0]}</span>
                      </div>
                    )}
                  </div>
                  <h3 className="text-xl font-heading font-medium text-brand-text">{member.name}</h3>
                  <p className="text-gold text-sm mt-1">{member.role}</p>
                  {member.bio && (
                    <p className="text-body text-sm mt-3 max-w-sm mx-auto">{member.bio}</p>
                  )}
                  {member.instagram_url && (
                    <a href={member.instagram_url} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1 text-brand-text-muted hover:text-gold transition-colors mt-4 text-sm">
                      <InstagramIcon size={14} />
                      Instagram
                    </a>
                  )}
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Equipment — static (rarely changes, no CMS needed) */}
      <section className="section section-dark">
        <div className="container-custom">
          <div className="text-center mb-12">
            <p className="label-caps mb-3">Our Gear</p>
            <h2 className="heading-display text-3xl md:text-5xl">Professional Equipment</h2>
            <div className="section-divider-center mt-4" />
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { title: "Camera Bodies", items: ["Sony A7R V", "Sony A1", "Canon R5", "Sony A7C II"] },
              { title: "Lenses", items: ["24-70mm f/2.8 GM", "70-200mm f/2.8 GM", "85mm f/1.4 GM", "35mm f/1.4", "50mm f/1.2"] },
              { title: "Lighting & Drone", items: ["Profoto B10", "Profoto D2", "Godox AD600", "DJI Mavic 3 Pro", "DJI Mini 4 Pro"] },
            ].map((cat) => (
              <div key={cat.title} className="card p-6">
                <h3 className="text-gold font-heading font-medium mb-4">{cat.title}</h3>
                <ul className="space-y-2">
                  {cat.items.map((item) => (
                    <li key={item} className="text-brand-text-secondary text-sm flex items-center gap-2">
                      <span className="w-1 h-1 bg-gold rounded-full" />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
