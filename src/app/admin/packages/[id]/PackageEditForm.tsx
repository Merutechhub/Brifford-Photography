"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { upsertPackage } from "@/actions/packages";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";

export default function PackageEditForm({ pkg }: { pkg: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    id: pkg.id,
    name: pkg.name || "",
    tier: pkg.tier || "bronze",
    service_type: pkg.service_type || "wedding",
    description: pkg.description || "",
    hours: pkg.hours || 2,
    photo_count: pkg.photo_count || 100,
    price: pkg.price || 0,
    currency: pkg.currency || "KES",
    includes: pkg.includes || [],
    is_featured: pkg.is_featured || false,
  });

  const [includeItem, setIncludeItem] = useState("");

  const addInclude = () => {
    if (includeItem.trim() && !formData.includes.includes(includeItem.trim())) {
      setFormData({ ...formData, includes: [...formData.includes, includeItem.trim()] });
      setIncludeItem("");
    }
  };

  const removeInclude = (item: string) => {
    setFormData({ ...formData, includes: formData.includes.filter((i: string) => i !== item) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!formData.name || formData.price <= 0) {
      setError("Name and a valid price are required.");
      setLoading(false);
      return;
    }

    const result = await upsertPackage(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push(`/admin/packages`);
      router.refresh();
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/packages" className="p-2 text-brand-text-muted hover:text-gold hover:bg-gold/10 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="heading-display text-3xl">Edit Package</h1>
          <p className="text-brand-text-muted mt-1">Editing: {pkg.name}</p>
        </div>
      </div>

      <form onSubmit={handleSubmit} className="bg-surface border border-brand-border rounded-xl p-8 shadow-sm space-y-8">
        {error && (
          <div className="p-4 bg-red-500/10 text-red-400 rounded-lg text-sm border border-red-500/20">
            {error}
          </div>
        )}

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Package Name *</label>
              <input type="text" required value={formData.name} onChange={(e) => setFormData({ ...formData, name: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Tier</label>
                <select value={formData.tier} onChange={(e) => setFormData({ ...formData, tier: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors appearance-none">
                  <option value="bronze">Bronze</option>
                  <option value="silver">Silver</option>
                  <option value="gold">Gold</option>
                  <option value="platinum">Platinum</option>
                  <option value="custom">Custom</option>
                </select>
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Service Type</label>
                <select value={formData.service_type} onChange={(e) => setFormData({ ...formData, service_type: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors appearance-none">
                  <option value="wedding">Wedding</option>
                  <option value="corporate">Corporate</option>
                  <option value="portrait">Portrait</option>
                  <option value="commercial">Commercial</option>
                  <option value="event">Event</option>
                </select>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Coverage Hours</label>
                <input type="number" value={formData.hours} onChange={(e) => setFormData({ ...formData, hours: parseInt(e.target.value) || 0 })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Photo Count (Approx)</label>
                <input type="number" value={formData.photo_count} onChange={(e) => setFormData({ ...formData, photo_count: parseInt(e.target.value) || 0 })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Price *</label>
                <input type="number" required value={formData.price} onChange={(e) => setFormData({ ...formData, price: parseInt(e.target.value) || 0 })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Currency</label>
                <input type="text" value={formData.currency} onChange={(e) => setFormData({ ...formData, currency: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Description</label>
              <textarea rows={3} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors resize-none" />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">What's Included</label>
              <div className="flex gap-2 mb-3">
                <input type="text" value={includeItem} onChange={e => setIncludeItem(e.target.value)} onKeyDown={e => e.key === 'Enter' && (e.preventDefault(), addInclude())} className="flex-1 bg-surface-elevated border border-brand-border rounded-lg px-4 py-2 text-brand-text focus:outline-none focus:border-gold/50 transition-colors text-sm" placeholder="e.g. 1 High-End Photo Album" />
                <button type="button" onClick={addInclude} className="px-4 bg-gold/10 text-gold rounded-lg hover:bg-gold/20 text-sm font-medium transition-colors">Add</button>
              </div>
              
              <ul className="space-y-2">
                {formData.includes.map((item: string) => (
                  <li key={item} className="flex items-center justify-between bg-surface-elevated border border-brand-border px-3 py-2 rounded text-sm">
                    <span>{item}</span>
                    <button type="button" onClick={() => removeInclude(item)} className="text-brand-text-muted hover:text-red-400">&times;</button>
                  </li>
                ))}
                {formData.includes.length === 0 && (
                  <li className="text-sm text-brand-text-muted italic">No items included yet.</li>
                )}
              </ul>
            </div>

            <div className="pt-4 flex flex-col gap-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} className="w-5 h-5 rounded border-brand-border bg-surface-elevated text-gold focus:ring-gold/50 focus:ring-offset-0" />
                <span className="text-sm font-medium text-brand-text">Highlight as Popular Package</span>
              </label>
            </div>
          </div>
        </div>

        <div className="flex justify-end pt-4 border-t border-brand-border">
          <button type="submit" disabled={loading} className="btn-primary">
            <span className="flex items-center gap-2">
              <Save size={18} />
              {loading ? "Saving..." : "Save Changes"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
