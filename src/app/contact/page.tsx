"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import { Mail, Phone, MapPin, Clock, Send } from "lucide-react";
import { siteConfig } from "@/config/site";
import { useInView } from "@/hooks/useInView";
import { submitContactForm } from "@/actions/contact";

export default function ContactPage() {
  const { ref, isInView } = useInView({ threshold: 0.1 });
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    subject: "",
    message: "",
  });
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitError("");
    const result = await submitContactForm({
      name: formData.name,
      email: formData.email,
      phone: formData.phone || undefined,
      subject: formData.subject || undefined,
      message: formData.message,
    });
    setIsSubmitting(false);
    if (result.error) {
      setSubmitError(result.error);
      return;
    }
    setIsSubmitted(true);
  };

  return (
    <>
      {/* Hero */}
      <section className="relative h-[40vh] min-h-[350px] flex items-center justify-center overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1423666639041-f56000c27a9a?w=1920&q=80')",
          }}
        />
        <div className="absolute inset-0 bg-black/65" />
        <div className="relative z-10 text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="label-caps mb-4"
          >
            Get In Touch
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3, duration: 0.8 }}
            className="heading-display text-5xl md:text-7xl"
          >
            Contact Us
          </motion.h1>
        </div>
      </section>

      {/* Contact Section */}
      <section className="section" ref={ref}>
        <div className="container-custom">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-12">
            {/* Contact Info */}
            <motion.div
              initial={{ opacity: 0, x: -40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8 }}
              className="lg:col-span-2 space-y-8"
            >
              <div>
                <h2 className="heading-display text-2xl md:text-3xl mb-2">
                  Let&apos;s Start a <span className="text-gold-gradient">Conversation</span>
                </h2>
                <p className="text-body">
                  We&apos;d love to hear about your project. Send us a message and
                  we&apos;ll respond within 24 hours.
                </p>
              </div>

              <div className="space-y-6">
                {[
                  {
                    icon: Mail,
                    label: "Email",
                    value: siteConfig.email,
                    href: `mailto:${siteConfig.email}`,
                  },
                  {
                    icon: Phone,
                    label: "Phone",
                    value: siteConfig.phone,
                    href: `tel:${siteConfig.phone}`,
                  },
                  {
                    icon: MapPin,
                    label: "Location",
                    value: siteConfig.location,
                  },
                  {
                    icon: Clock,
                    label: "Working Hours",
                    value: `Mon-Fri: ${siteConfig.workingHours.weekdays}`,
                  },
                ].map(({ icon: Icon, label, value, href }) => (
                  <div key={label} className="flex items-start gap-4">
                    <div className="w-12 h-12 rounded-lg bg-gold/10 flex items-center justify-center shrink-0">
                      <Icon size={20} className="text-gold" />
                    </div>
                    <div>
                      <p className="text-brand-text-muted text-xs uppercase tracking-wider mb-1">
                        {label}
                      </p>
                      {href ? (
                        <a
                          href={href}
                          className="text-brand-text hover:text-gold transition-colors"
                        >
                          {value}
                        </a>
                      ) : (
                        <p className="text-brand-text">{value}</p>
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Contact Form */}
            <motion.div
              initial={{ opacity: 0, x: 40 }}
              animate={isInView ? { opacity: 1, x: 0 } : {}}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="lg:col-span-3"
            >
              {isSubmitted ? (
                <div className="card p-12 text-center">
                  <div className="w-16 h-16 mx-auto mb-6 rounded-full bg-gold/20 flex items-center justify-center">
                    <Send size={28} className="text-gold" />
                  </div>
                  <h3 className="heading-display text-2xl mb-3">
                    Message Sent!
                  </h3>
                  <p className="text-body">
                    Thank you for reaching out. We&apos;ll get back to you within
                    24 hours.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="card p-8 space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-brand-text-muted text-xs uppercase tracking-wider mb-2 block">
                        Full Name *
                      </label>
                      <input
                        type="text"
                        required
                        value={formData.name}
                        onChange={(e) =>
                          setFormData({ ...formData, name: e.target.value })
                        }
                        className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:border-gold/50 transition-colors"
                        placeholder="John Doe"
                      />
                    </div>
                    <div>
                      <label className="text-brand-text-muted text-xs uppercase tracking-wider mb-2 block">
                        Email *
                      </label>
                      <input
                        type="email"
                        required
                        value={formData.email}
                        onChange={(e) =>
                          setFormData({ ...formData, email: e.target.value })
                        }
                        className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:border-gold/50 transition-colors"
                        placeholder="john@example.com"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="text-brand-text-muted text-xs uppercase tracking-wider mb-2 block">
                        Phone
                      </label>
                      <input
                        type="tel"
                        value={formData.phone}
                        onChange={(e) =>
                          setFormData({ ...formData, phone: e.target.value })
                        }
                        className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:border-gold/50 transition-colors"
                        placeholder="+254 700 000 000"
                      />
                    </div>
                    <div>
                      <label className="text-brand-text-muted text-xs uppercase tracking-wider mb-2 block">
                        Subject *
                      </label>
                      <select
                        required
                        value={formData.subject}
                        onChange={(e) =>
                          setFormData({ ...formData, subject: e.target.value })
                        }
                        className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
                      >
                        <option value="">Select Subject</option>
                        <option value="wedding">Wedding Inquiry</option>
                        <option value="corporate">Corporate Event</option>
                        <option value="portrait">Portrait Session</option>
                        <option value="film">Film/Video Project</option>
                        <option value="print">Print Order</option>
                        <option value="other">Other</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="text-brand-text-muted text-xs uppercase tracking-wider mb-2 block">
                      Message *
                    </label>
                    <textarea
                      required
                      rows={6}
                      value={formData.message}
                      onChange={(e) =>
                        setFormData({ ...formData, message: e.target.value })
                      }
                      className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:border-gold/50 transition-colors resize-none"
                      placeholder="Tell us about your project..."
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    {submitError && (
                      <p className="text-red-400 text-sm text-center">{submitError}</p>
                    )}
                    <button
                      type="submit"
                      disabled={isSubmitting}
                      className="btn-primary w-full justify-center disabled:opacity-50"
                    >
                      <span>
                        {isSubmitting ? "Sending..." : "Send Message"}
                      </span>
                    </button>
                  </div>
                </form>
              )}
            </motion.div>
          </div>
        </div>
      </section>
    </>
  );
}
