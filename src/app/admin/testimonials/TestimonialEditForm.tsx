"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { upsertTestimonial } from "@/actions/settings";
import { ArrowLeft, Save, User } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import CustomUploader from "@/components/ui/CustomUploader";

export default function TestimonialEditForm({ testimonial }: { testimonial?: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    id: testimonial?.id || "",
    client_name: testimonial?.client_name || "",
    role: testimonial?.role || "",
    content: testimonial?.content || "",
    rating: testimonial?.rating || 5,
    client_photo: testimonial?.client_photo || "",
    is_approved: testimonial?.is_approved ?? true,
    is_featured: testimonial?.is_featured ?? false,
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!formData.client_name || !formData.content) {
      setError("Client name and review content are required.");
      setLoading(false);
      return;
    }

    // Prepare data (remove empty id for new insert)
    const submitData = { ...formData };
    if (!submitData.id) delete (submitData as any).id;

    const result = await upsertTestimonial(submitData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push("/admin/testimonials");
      router.refresh();
    }
  };

  return (
    <div className="p-8 max-w-3xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/testimonials"
          className="p-2 text-brand-text-muted hover:text-gold hover:bg-gold/10 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="heading-display text-3xl">
            {testimonial ? "Edit Testimonial" : "Add Testimonial"}
          </h1>
          <p className="text-brand-text-muted mt-1">
            {testimonial ? `Update review from ${testimonial.client_name}` : "Manually add a client review."}
          </p>
        </div>
      </div>

      <form
        onSubmit={handleSubmit}
        className="bg-surface border border-brand-border rounded-xl p-8 shadow-sm space-y-8"
      >
        {error && (
          <div className="p-4 bg-red-500/10 text-red-400 rounded-lg text-sm border border-red-500/20">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Client Name *
            </label>
            <input
              type="text"
              required
              value={formData.client_name}
              onChange={(e) => setFormData({ ...formData, client_name: e.target.value })}
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="e.g. John Doe"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Role / Event (Optional)
            </label>
            <input
              type="text"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="e.g. Groom"
            />
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
            Client Photo (Optional)
          </label>
          <div className="flex items-center gap-6">
            <div className="relative w-20 h-20 rounded-full overflow-hidden border border-brand-border bg-surface-elevated flex-shrink-0">
              {formData.client_photo ? (
                <Image src={formData.client_photo} alt="Client" fill className="object-cover" unoptimized />
              ) : (
                <div className="w-full h-full flex items-center justify-center">
                  <User size={24} className="text-brand-text-muted" />
                </div>
              )}
            </div>
            <div className="flex-1">
              <CustomUploader
                folder="brifford/clients"
                multiple={false}
                buttonText="Upload Photo"
                onUploadComplete={(results) => {
                  if (results.length > 0) {
                    setFormData({ ...formData, client_photo: results[0].url });
                  }
                }}
              />
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
            Review Content *
          </label>
          <textarea
            required
            rows={4}
            value={formData.content}
            onChange={(e) => setFormData({ ...formData, content: e.target.value })}
            className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors resize-none"
            placeholder="Type their review here..."
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Rating (1-5)
            </label>
            <input
              type="number"
              min="1"
              max="5"
              required
              value={formData.rating}
              onChange={(e) => setFormData({ ...formData, rating: parseInt(e.target.value) || 5 })}
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>
          <div className="flex flex-col justify-end pb-1 gap-4">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_approved}
                onChange={(e) => setFormData({ ...formData, is_approved: e.target.checked })}
                className="w-5 h-5 rounded border-brand-border bg-surface-elevated text-emerald-500 focus:ring-emerald-500/50 focus:ring-offset-0"
              />
              <span className="text-sm font-medium text-brand-text">Approved</span>
            </label>
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_featured}
                onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                className="w-5 h-5 rounded border-brand-border bg-surface-elevated text-gold focus:ring-gold/50 focus:ring-offset-0"
              />
              <span className="text-sm font-medium text-brand-text">Featured</span>
            </label>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-brand-border">
          <button type="submit" disabled={loading} className="btn-primary">
            <span className="flex items-center gap-2">
              <Save size={18} />
              {loading ? "Saving..." : "Save Testimonial"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
