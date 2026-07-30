"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { upsertBlogPost } from "@/actions/blog";
import { ArrowLeft, Save, Upload } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import { getCategories } from "@/actions/portfolio";
import CustomUploader from "@/components/ui/CustomUploader";

export default function AdminNewBlogPage() {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    title: "",
    slug: "",
    category: "",
    tags: [] as string[],
    excerpt: "",
    content: "",
    cover_image: "",
    is_published: false,
    read_time: 5,
  });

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

    if (!formData.title || !formData.slug || !formData.content) {
      setError("Title, slug, and content are required.");
      setLoading(false);
      return;
    }

    const result = await upsertBlogPost({
      ...formData,
      published_at: formData.is_published ? new Date().toISOString() : null,
    });

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push(`/admin/blog`);
      router.refresh();
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/blog" className="p-2 text-brand-text-muted hover:text-gold hover:bg-gold/10 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="heading-display text-3xl">New Post</h1>
          <p className="text-brand-text-muted mt-1">Write a new blog post for your audience.</p>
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
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Post Title *</label>
              <input type="text" required value={formData.title} onChange={handleTitleChange} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" placeholder="e.g. 10 Tips for Wedding Photography" />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">URL Slug *</label>
              <input type="text" required value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Category</label>
                <input type="text" value={formData.category} onChange={(e) => setFormData({ ...formData, category: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" placeholder="e.g. Tips" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Read Time (mins)</label>
                <input type="number" value={formData.read_time} onChange={(e) => setFormData({ ...formData, read_time: parseInt(e.target.value) || 0 })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Cover Image</label>
              <div className="flex flex-col gap-4">
                {formData.cover_image && (
                  <div className="relative w-full h-32 rounded-lg overflow-hidden border border-brand-border">
                    <Image src={formData.cover_image} alt="Cover" fill className="object-cover" />
                  </div>
                )}
                <CustomUploader 
                  folder="brifford/blog"
                  multiple={false}
                  buttonText="Upload Cover Image"
                  onUploadComplete={(results) => {
                    if (results.length > 0) {
                      setFormData(prev => ({ ...prev, cover_image: results[0].url }));
                    }
                  }}
                />
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={formData.is_published} onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })} className="w-5 h-5 rounded border-brand-border bg-surface-elevated text-gold focus:ring-gold/50 focus:ring-offset-0" />
                <span className="text-sm font-medium text-brand-text">Publish Immediately</span>
              </label>
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Excerpt</label>
          <textarea rows={2} value={formData.excerpt} onChange={(e) => setFormData({ ...formData, excerpt: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors resize-none" placeholder="Short summary for the blog listing..." />
        </div>

        <div>
          <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Post Content * (Markdown / HTML)</label>
          <textarea rows={12} required value={formData.content} onChange={(e) => setFormData({ ...formData, content: e.target.value })} className="w-full font-mono text-sm bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" placeholder="Write your content here..." />
        </div>

        <div className="flex justify-end pt-4 border-t border-brand-border">
          <button type="submit" disabled={loading} className="btn-primary">
            <span className="flex items-center gap-2">
              <Save size={18} />
              {loading ? "Saving..." : "Save Post"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
