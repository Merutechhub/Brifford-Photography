"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { upsertCategory } from "@/actions/portfolio";
import { ArrowLeft, Save } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import CustomUploader from "@/components/ui/CustomUploader";

export default function CategoryEditForm({ category }: { category?: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    id: category?.id || "",
    name: category?.name || "",
    slug: category?.slug || "",
    description: category?.description || "",
    cover_image: category?.cover_image || "",
    cloudinary_id: category?.cloudinary_id || "",
    sort_order: category?.sort_order || 0,
  });

  const handleNameChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const name = e.target.value;
    const slug = name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
    setFormData({ ...formData, name, ...(category?.id ? {} : { slug }) });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!formData.name || !formData.slug) {
      setError("Name and slug are required.");
      setLoading(false);
      return;
    }

    const result = await upsertCategory(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push(`/admin/portfolio/categories`);
      router.refresh();
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/portfolio/categories" className="p-2 text-brand-text-muted hover:text-gold hover:bg-gold/10 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="heading-display text-3xl">{category?.id ? 'Edit Category' : 'New Category'}</h1>
          <p className="text-brand-text-muted mt-1">{category?.id ? `Editing: ${category.name}` : 'Create a new portfolio category'}</p>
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
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Category Name *</label>
              <input type="text" required value={formData.name} onChange={handleNameChange} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">URL Slug *</label>
              <input type="text" required value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Sort Order</label>
              <input type="number" value={formData.sort_order} onChange={(e) => setFormData({ ...formData, sort_order: parseInt(e.target.value) || 0 })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Cover Image</label>
              <div className="flex flex-col gap-4">
                {formData.cover_image && (
                  <div className="relative w-full h-40 rounded-lg overflow-hidden border border-brand-border">
                    <Image src={formData.cover_image} alt="Cover" fill className="object-cover" unoptimized />
                  </div>
                )}
                <CustomUploader 
                  folder="brifford/categories"
                  multiple={false}
                  buttonText={formData.cover_image ? "Change Cover Image" : "Upload Cover Image"}
                  onUploadComplete={(results) => {
                    if (results.length > 0) {
                      setFormData(prev => ({ 
                        ...prev, 
                        cover_image: results[0].url,
                        cloudinary_id: results[0].public_id
                      }));
                    }
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Description</label>
          <textarea rows={4} value={formData.description} onChange={(e) => setFormData({ ...formData, description: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors resize-none" placeholder="Brief description of this category..." />
        </div>

        <div className="flex justify-end pt-4 border-t border-brand-border">
          <button type="submit" disabled={loading} className="btn-primary">
            <span className="flex items-center gap-2">
              <Save size={18} />
              {loading ? "Saving..." : "Save Category"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
