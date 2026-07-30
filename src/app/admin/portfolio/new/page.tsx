"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { upsertProject, getCategories } from "@/actions/portfolio";
import { ArrowLeft, Save, Upload } from "lucide-react";
import Link from "next/link";

export default function AdminNewProjectPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [categories, setCategories] = useState<{id: string, name: string}[]>([]);
  
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    category_id: "",
    location: "",
    date: "",
    story: "",
    is_published: false,
    is_featured: false,
  });

  useEffect(() => {
    async function fetchCats() {
      const { data } = await getCategories();
      if (data) setCategories(data);
    }
    fetchCats();
  }, []);

  const generateSlug = (title: string) => {
    return title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData({
      ...formData,
      title,
      slug: generateSlug(title)
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    // Minimal validation
    if (!formData.title || !formData.slug || !formData.category_id) {
      setError("Title, slug, and category are required.");
      setLoading(false);
      return;
    }

    const result = await upsertProject(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push(`/admin/portfolio/${result.data?.id}`);
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/portfolio" className="p-2 text-brand-text-muted hover:text-gold hover:bg-gold/10 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="heading-display text-3xl">New Project</h1>
          <p className="text-brand-text-muted mt-1">
            Create a new portfolio entry. You can add images after creating the project.
          </p>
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
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
                Project Title *
              </label>
              <input
                type="text"
                required
                value={formData.title}
                onChange={handleTitleChange}
                className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
                placeholder="e.g. Sarah & James Wedding"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
                URL Slug *
              </label>
              <input
                type="text"
                required
                value={formData.slug}
                onChange={(e) => setFormData({ ...formData, slug: e.target.value })}
                className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
                placeholder="sarah-james-wedding"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
                Category *
              </label>
              <select
                required
                value={formData.category_id}
                onChange={(e) => setFormData({ ...formData, category_id: e.target.value })}
                className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors appearance-none"
              >
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
                Location
              </label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
                placeholder="e.g. Nairobi, Kenya"
              />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
                Date
              </label>
              <input
                type="date"
                value={formData.date}
                onChange={(e) => setFormData({ ...formData, date: e.target.value })}
                className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>

            <div className="pt-4 flex flex-col gap-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.is_published}
                  onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })}
                  className="w-5 h-5 rounded border-brand-border bg-surface-elevated text-gold focus:ring-gold/50 focus:ring-offset-0"
                />
                <span className="text-sm font-medium text-brand-text">Publish Project</span>
              </label>
              
              <label className="flex items-center gap-3 cursor-pointer">
                <input
                  type="checkbox"
                  checked={formData.is_featured}
                  onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })}
                  className="w-5 h-5 rounded border-brand-border bg-surface-elevated text-gold focus:ring-gold/50 focus:ring-offset-0"
                />
                <span className="text-sm font-medium text-brand-text">Feature on Homepage</span>
              </label>
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
            Project Story / Description
          </label>
          <textarea
            rows={5}
            value={formData.story}
            onChange={(e) => setFormData({ ...formData, story: e.target.value })}
            className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors resize-none"
            placeholder="Tell the story behind this shoot..."
          />
        </div>

        <div className="flex justify-end pt-4 border-t border-brand-border">
          <button
            type="submit"
            disabled={loading}
            className="btn-primary"
          >
            <span className="flex items-center gap-2">
              <Save size={18} />
              {loading ? "Creating..." : "Create & Add Images"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
