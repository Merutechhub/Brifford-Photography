"use client";

import { useState } from "react";
import { createBooking } from "@/actions/bookings";
import { motion, AnimatePresence } from "framer-motion";
import {
  Camera,
  Calendar,
  MapPin,
  Package,
  CreditCard,
  Check,
  ChevronRight,
  ChevronLeft,
  Star,
  Heart,
  Crown,
  Gem,
  GraduationCap,
  Building,
  Users,
  Leaf,
  Aperture,
  Store,
  Cake,
  ShoppingBag,
  Layers,
  LucideIcon
} from "lucide-react";
import { packages } from "@/lib/data";
import type { ServiceType } from "@/types";

const services: { value: ServiceType; label: string; icon: LucideIcon }[] = [
  { value: "wedding", label: "Wedding", icon: Heart },
  { value: "traditional-wedding", label: "Traditional Wedding", icon: Crown },
  { value: "engagement", label: "Engagement", icon: Gem },
  { value: "graduation", label: "Graduation", icon: GraduationCap },
  { value: "corporate", label: "Corporate", icon: Building },
  { value: "family", label: "Family", icon: Users },
  { value: "fashion", label: "Fashion", icon: Star },
  { value: "lifestyle", label: "Lifestyle", icon: Leaf },
  { value: "drone", label: "Drone", icon: Aperture },
  { value: "commercial", label: "Commercial", icon: Store },
  { value: "birthday", label: "Birthday", icon: Cake },
  { value: "product", label: "Product Photography", icon: ShoppingBag },
];

const steps = [
  { label: "Service", icon: Camera },
  { label: "Date & Location", icon: Calendar },
  { label: "Package", icon: Layers },
  { label: "Details", icon: CreditCard },
  { label: "Confirm", icon: Check },
];

export default function BookPage() {
  const [step, setStep] = useState(0);
  const [formData, setFormData] = useState({
    serviceType: "" as ServiceType | "",
    date: "",
    time: "",
    location: "",
    packageId: "",
    name: "",
    email: "",
    phone: "",
    message: "",
  });
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitError, setSubmitError] = useState("");

  const canProceed = () => {
    switch (step) {
      case 0:
        return formData.serviceType !== "";
      case 1:
        return formData.date && formData.location;
      case 2:
        return true; // Package is optional
      case 3:
        return formData.name && formData.email && formData.phone;
      default:
        return true;
    }
  };

  const handleSubmit = async () => {
    setIsSubmitting(true);
    setSubmitError("");
    const result = await createBooking({
      clientName: formData.name,
      email: formData.email,
      phone: formData.phone,
      serviceType: formData.serviceType as string,
      date: formData.date,
      time: formData.time,
      location: formData.location,
      packageId: formData.packageId || undefined,
      notes: formData.message,
    });
    setIsSubmitting(false);
    if (result.error) {
      setSubmitError(result.error);
      return;
    }
    setIsSubmitted(true);
  };

  const selectedPackage = packages.find((p) => p.id === formData.packageId);

  if (isSubmitted) {
    return (
      <section className="min-h-screen flex items-center justify-center px-4 pt-24">
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6 }}
          className="text-center max-w-lg"
        >
          <div className="w-20 h-20 mx-auto mb-6 rounded-full bg-gold/20 flex items-center justify-center">
            <Check size={36} className="text-gold" />
          </div>
          <h1 className="heading-display text-3xl md:text-4xl mb-4">
            Booking Request Sent!
          </h1>
          <p className="text-body text-lg mb-8">
            Thank you, {formData.name}! We&apos;ve received your booking request
            and will confirm within 24 hours. Check your email at{" "}
            <span className="text-gold">{formData.email}</span> for updates.
          </p>
          <a href="/" className="btn-primary">
            <span>Return Home</span>
          </a>
        </motion.div>
      </section>
    );
  }

  return (
    <>
      {/* Hero */}
      <section className="relative pt-32 pb-8 overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-b from-gold/5 to-transparent" />
        <div className="relative z-10 container-custom text-center">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="label-caps mb-4"
          >
            Book Your Session
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1, duration: 0.8 }}
            className="heading-display text-4xl md:text-6xl mb-4"
          >
            Secure Your <span className="text-gold-gradient">Date</span>
          </motion.h1>
        </div>
      </section>

      {/* Progress Steps */}
      <div className="container-custom mb-12">
        <div className="flex items-center justify-center gap-0 max-w-2xl mx-auto">
          {steps.map((s, i) => (
            <div key={s.label} className="flex items-center">
              <div
                className={`flex flex-col items-center ${
                  i <= step ? "text-gold" : "text-brand-text-muted"
                }`}
              >
                <div
                  className={`w-10 h-10 rounded-full flex items-center justify-center transition-all duration-300 ${
                    i < step
                      ? "bg-gold text-[#0A0A0A]"
                      : i === step
                      ? "border-2 border-gold"
                      : "border border-brand-border"
                  }`}
                >
                  {i < step ? (
                    <Check size={18} />
                  ) : (
                    <s.icon size={16} />
                  )}
                </div>
                <span className="text-xs mt-2 hidden sm:block">{s.label}</span>
              </div>
              {i < steps.length - 1 && (
                <div
                  className={`w-8 sm:w-16 h-[1px] mx-1 sm:mx-2 transition-colors duration-300 ${
                    i < step ? "bg-gold" : "bg-brand-border"
                  }`}
                />
              )}
            </div>
          ))}
        </div>
      </div>

      {/* Form Steps */}
      <section className="container-custom pb-24">
        <div className="max-w-3xl mx-auto">
          <AnimatePresence mode="wait">
            {/* Step 0: Service Type */}
            {step === 0 && (
              <motion.div
                key="step-0"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="heading-display text-2xl mb-8 text-center">
                  What are we shooting?
                </h2>
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3">
                  {services.map((service) => (
                    <button
                      key={service.value}
                      onClick={() =>
                        setFormData({ ...formData, serviceType: service.value })
                      }
                      className={`p-4 rounded-xl text-center transition-all duration-300 border ${
                        formData.serviceType === service.value
                          ? "bg-gold/10 border-gold text-gold"
                          : "bg-surface border-brand-border text-brand-text-secondary hover:border-gold/30"
                      }`}
                    >
                      <service.icon size={24} className="mx-auto mb-2" />
                      <span className="text-sm font-medium">{service.label}</span>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 1: Date & Location */}
            {step === 1 && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <h2 className="heading-display text-2xl mb-8 text-center">
                  When and where?
                </h2>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div>
                    <label className="text-brand-text-muted text-xs uppercase tracking-wider mb-2 block">
                      Date *
                    </label>
                    <input
                      type="date"
                      value={formData.date}
                      onChange={(e) =>
                        setFormData({ ...formData, date: e.target.value })
                      }
                      className="w-full bg-surface border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="text-brand-text-muted text-xs uppercase tracking-wider mb-2 block">
                      Preferred Time
                    </label>
                    <input
                      type="time"
                      value={formData.time}
                      onChange={(e) =>
                        setFormData({ ...formData, time: e.target.value })
                      }
                      className="w-full bg-surface border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
                    />
                  </div>
                </div>
                <div>
                  <label className="text-brand-text-muted text-xs uppercase tracking-wider mb-2 block">
                    Location *
                  </label>
                  <input
                    type="text"
                    value={formData.location}
                    onChange={(e) =>
                      setFormData({ ...formData, location: e.target.value })
                    }
                    className="w-full bg-surface border border-brand-border rounded-lg px-4 py-3 text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:border-gold/50 transition-colors"
                    placeholder="e.g., Karen Country Club, Nairobi"
                  />
                </div>
              </motion.div>
            )}

            {/* Step 2: Package */}
            {step === 2 && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="heading-display text-2xl mb-2 text-center">
                  Choose a Package
                </h2>
                <p className="text-body text-center mb-8">
                  Select a package or skip for a custom quote
                </p>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {packages.map((pkg) => (
                    <button
                      key={pkg.id}
                      onClick={() =>
                        setFormData({ ...formData, packageId: pkg.id })
                      }
                      className={`p-6 rounded-xl text-left transition-all duration-300 border relative ${
                        formData.packageId === pkg.id
                          ? "bg-gold/10 border-gold"
                          : "bg-surface border-brand-border hover:border-gold/30"
                      }`}
                    >
                      {pkg.isFeatured && (
                        <div className="absolute -top-3 right-4 px-3 py-1 bg-gold text-[#0A0A0A] text-xs font-bold rounded-full flex items-center gap-1">
                          <Star size={12} />
                          Popular
                        </div>
                      )}
                      <div className="flex items-center justify-between mb-3">
                        <h3 className="font-heading font-semibold text-lg text-brand-text">
                          {pkg.name}
                        </h3>
                        <p className="text-gold font-heading text-xl font-semibold">
                          KES {pkg.price.toLocaleString()}
                        </p>
                      </div>
                      <p className="text-brand-text-muted text-sm mb-4">
                        {pkg.description}
                      </p>
                      <ul className="space-y-2">
                        {pkg.includes.slice(0, 5).map((item) => (
                          <li
                            key={item}
                            className="flex items-center gap-2 text-brand-text-secondary text-sm"
                          >
                            <Check size={14} className="text-gold shrink-0" />
                            {item}
                          </li>
                        ))}
                        {pkg.includes.length > 5 && (
                          <li className="text-brand-text-muted text-xs">
                            +{pkg.includes.length - 5} more features
                          </li>
                        )}
                      </ul>
                    </button>
                  ))}
                </div>
              </motion.div>
            )}

            {/* Step 3: Details */}
            {step === 3 && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
                className="space-y-6"
              >
                <h2 className="heading-display text-2xl mb-8 text-center">
                  Your Details
                </h2>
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
                      className="w-full bg-surface border border-brand-border rounded-lg px-4 py-3 text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:border-gold/50 transition-colors"
                      placeholder="John Doe"
                    />
                  </div>
                  <div>
                    <label className="text-brand-text-muted text-xs uppercase tracking-wider mb-2 block">
                      Phone *
                    </label>
                    <input
                      type="tel"
                      required
                      value={formData.phone}
                      onChange={(e) =>
                        setFormData({ ...formData, phone: e.target.value })
                      }
                      className="w-full bg-surface border border-brand-border rounded-lg px-4 py-3 text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:border-gold/50 transition-colors"
                      placeholder="+254 700 000 000"
                    />
                  </div>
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
                    className="w-full bg-surface border border-brand-border rounded-lg px-4 py-3 text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:border-gold/50 transition-colors"
                    placeholder="john@example.com"
                  />
                </div>
                <div>
                  <label className="text-brand-text-muted text-xs uppercase tracking-wider mb-2 block">
                    Additional Notes
                  </label>
                  <textarea
                    rows={4}
                    value={formData.message}
                    onChange={(e) =>
                      setFormData({ ...formData, message: e.target.value })
                    }
                    className="w-full bg-surface border border-brand-border rounded-lg px-4 py-3 text-brand-text placeholder:text-brand-text-muted focus:outline-none focus:border-gold/50 transition-colors resize-none"
                    placeholder="Tell us more about your vision..."
                  />
                </div>
              </motion.div>
            )}

            {/* Step 4: Confirmation */}
            {step === 4 && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, x: 40 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -40 }}
                transition={{ duration: 0.4 }}
              >
                <h2 className="heading-display text-2xl mb-8 text-center">
                  Confirm Your Booking
                </h2>
                <div className="card p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-4 text-sm">
                    <div>
                      <p className="text-brand-text-muted">Service</p>
                      <p className="text-brand-text font-medium capitalize">
                        {(formData.serviceType as string).replace("-", " ")}
                      </p>
                    </div>
                    <div>
                      <p className="text-brand-text-muted">Date</p>
                      <p className="text-brand-text font-medium">
                        {formData.date
                          ? new Date(formData.date).toLocaleDateString("en-KE", {
                              weekday: "long",
                              year: "numeric",
                              month: "long",
                              day: "numeric",
                            })
                          : "—"}
                      </p>
                    </div>
                    <div>
                      <p className="text-brand-text-muted">Time</p>
                      <p className="text-brand-text font-medium">
                        {formData.time || "To be confirmed"}
                      </p>
                    </div>
                    <div>
                      <p className="text-brand-text-muted">Location</p>
                      <p className="text-brand-text font-medium">
                        {formData.location}
                      </p>
                    </div>
                    <div>
                      <p className="text-brand-text-muted">Package</p>
                      <p className="text-brand-text font-medium">
                        {selectedPackage
                          ? `${selectedPackage.name} — KES ${selectedPackage.price.toLocaleString()}`
                          : "Custom Quote"}
                      </p>
                    </div>
                    <div>
                      <p className="text-brand-text-muted">Contact</p>
                      <p className="text-brand-text font-medium">
                        {formData.name}
                      </p>
                      <p className="text-brand-text-secondary text-xs">
                        {formData.email}
                      </p>
                    </div>
                  </div>

                  {selectedPackage && (
                    <div className="pt-4 border-t border-brand-border">
                      <div className="flex items-center justify-between">
                        <span className="text-brand-text-secondary">
                          Deposit (30%)
                        </span>
                        <span className="text-gold text-xl font-heading font-semibold">
                          KES{" "}
                          {Math.round(selectedPackage.price * 0.3).toLocaleString()}
                        </span>
                      </div>
                    </div>
                  )}
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Navigation Buttons */}
          <div className="flex items-center justify-between mt-8">
            <button
              onClick={() => setStep(Math.max(0, step - 1))}
              disabled={step === 0}
              className="flex items-center gap-2 text-brand-text-secondary hover:text-gold transition-colors disabled:opacity-30 disabled:cursor-not-allowed"
            >
              <ChevronLeft size={18} />
              Back
            </button>

            {step < steps.length - 1 ? (
              <button
                onClick={() => setStep(step + 1)}
                disabled={!canProceed()}
                className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
              >
                <span className="flex items-center gap-2">
                  Continue
                  <ChevronRight size={18} />
                </span>
              </button>
            ) : (
              <div className="flex flex-col items-end gap-2">
                {submitError && (
                  <p className="text-red-400 text-sm">{submitError}</p>
                )}
                <button
                  onClick={handleSubmit}
                  disabled={isSubmitting}
                  className="btn-primary disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <span className="flex items-center gap-2">
                    {isSubmitting ? "Submitting..." : "Submit Booking"}
                    <Check size={18} />
                  </span>
                </button>
              </div>
            )}
          </div>
        </div>
      </section>
    </>
  );
}
