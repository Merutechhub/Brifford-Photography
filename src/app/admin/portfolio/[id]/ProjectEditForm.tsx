"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { upsertProject, addProjectImage, deleteProjectImage } from "@/actions/portfolio";
import { ArrowLeft, Save, Upload, Trash2, Plus } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import CustomUploader from "@/components/ui/CustomUploader";

export default function ProjectEditForm({ project, categories }: { project: any, categories: any[] }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  
  const [formData, setFormData] = useState({
    id: project.id,
    title: project.title || "",
    slug: project.slug || "",
    category_id: project.category_id || "",
    location: project.location || "",
    date: project.date ? project.date.split('T')[0] : "",
    story: project.story || "",
    cover_image: project.cover_image || "",
    is_published: project.is_published || false,
    is_featured: project.is_featured || false,
  });

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, title: e.target.value });
  };

  const handleDeleteImage = async (id: string, cloudinaryId: string) => {
    if (!confirm("Are you sure you want to delete this image?")) return;
    setLoading(true);
    await deleteProjectImage(id, cloudinaryId);
    setLoading(false);
    router.refresh();
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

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
      router.push(`/admin/portfolio`);
      router.refresh();
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/portfolio" className="p-2 text-brand-text-muted hover:text-gold hover:bg-gold/10 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="heading-display text-3xl">Edit Project</h1>
          <p className="text-brand-text-muted mt-1">Editing: {project.title}</p>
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
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Project Title *</label>
              <input type="text" required value={formData.title} onChange={handleTitleChange} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">URL Slug *</label>
              <input type="text" required value={formData.slug} onChange={(e) => setFormData({ ...formData, slug: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
            </div>

            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Category *</label>
              <select required value={formData.category_id} onChange={(e) => setFormData({ ...formData, category_id: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors appearance-none">
                <option value="">Select a category</option>
                {categories.map((cat) => (
                  <option key={cat.id} value={cat.id}>{cat.name}</option>
                ))}
              </select>
            </div>
          </div>

          <div className="space-y-6">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Cover Image</label>
              <div className="flex flex-col gap-4">
                {formData.cover_image && (
                  <div className="relative w-full h-32 rounded-lg overflow-hidden border border-brand-border">
                    <Image src={formData.cover_image} alt="Cover" fill className="object-cover" unoptimized />
                  </div>
                )}
                <CustomUploader 
                  folder="brifford/portfolio"
                  multiple={false}
                  buttonText="Change Cover Image"
                  onUploadComplete={(results) => {
                    if (results.length > 0) {
                      setFormData(prev => ({ ...prev, cover_image: results[0].url }));
                    }
                  }}
                />
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Location</label>
                <input type="text" value={formData.location} onChange={(e) => setFormData({ ...formData, location: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
              </div>
              <div>
                <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Date</label>
                <input type="date" value={formData.date} onChange={(e) => setFormData({ ...formData, date: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors" />
              </div>
            </div>

            <div className="pt-4 flex flex-col gap-4">
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={formData.is_published} onChange={(e) => setFormData({ ...formData, is_published: e.target.checked })} className="w-5 h-5 appearance-auto rounded border-brand-border bg-surface-elevated text-gold focus:ring-gold/50 focus:ring-offset-0" />
                <span className="text-sm font-medium text-brand-text">Publish Project</span>
              </label>
              
              <label className="flex items-center gap-3 cursor-pointer">
                <input type="checkbox" checked={formData.is_featured} onChange={(e) => setFormData({ ...formData, is_featured: e.target.checked })} className="w-5 h-5 appearance-auto rounded border-brand-border bg-surface-elevated text-gold focus:ring-gold/50 focus:ring-offset-0" />
                <span className="text-sm font-medium text-brand-text">Feature on Homepage</span>
              </label>
            </div>
          </div>
        </div>

        <div>
          <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">Project Story / Description</label>
          <textarea rows={5} value={formData.story} onChange={(e) => setFormData({ ...formData, story: e.target.value })} className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors resize-none" />
        </div>

        <div>
          <div className="flex justify-between items-center mb-4">
            <label className="text-xs uppercase tracking-wider text-brand-text-muted">Project Gallery</label>
            <div className="w-48">
              <CustomUploader 
                folder="brifford/portfolio"
                multiple={true}
                buttonText="Add Images"
                buttonClassName="min-h-[40px] py-2 bg-surface-elevated"
                icon={<Plus size={14} className="inline mr-2" />}
                onUploadComplete={async (results) => {
                  for (const res of results) {
                    await addProjectImage({
                      project_id: project.id,
                      url: res.url,
                      cloudinary_id: res.public_id,
                    });
                  }
                  router.refresh();
                }}
              />
            </div>
          </div>
          
          {project.project_images && project.project_images.length > 0 ? (
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {project.project_images.map((img: any) => (
                <div key={img.id} className="relative aspect-square rounded-lg overflow-hidden border border-brand-border group">
                  <Image src={img.url} alt={img.alt_text || "Gallery image"} fill className="object-cover" unoptimized />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center">
                    <button 
                      type="button" 
                      onClick={() => handleDeleteImage(img.id, img.cloudinary_id)}
                      className="p-2 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors"
                      title="Delete image"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-8 border-2 border-dashed border-brand-border rounded-lg text-brand-text-muted">
              No gallery images added yet. Click "Add Images" above to upload.
            </div>
          )}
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
