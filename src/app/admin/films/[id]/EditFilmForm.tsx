"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { upsertFilm } from "@/actions/films";
import { ArrowLeft, Save, Film } from "lucide-react";
import Link from "next/link";
import Image from "next/image";
import CustomUploader from "@/components/ui/CustomUploader";

const GENRES = [
  "Wedding Film",
  "Documentary",
  "Fashion",
  "Commercial",
  "Music Video",
  "Short Film",
  "Corporate",
  "Event",
  "Lifestyle",
  "Other",
];

const RESOLUTIONS = ["HD", "Full HD", "2K", "4K", "4K HDR", "8K"];

export default function EditFilmForm({ film }: { film: any }) {
  const router = useRouter();
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const [formData, setFormData] = useState({
    id: film.id,
    title: film.title || "",
    slug: film.slug || "",
    description: film.description || "",
    poster_url: film.poster_url || "",
    trailer_url: film.trailer_url || "",
    streaming_url: film.streaming_url || "",
    duration: film.duration || "",
    resolution: film.resolution || "4K",
    genre: film.genre || "Wedding Film",
    price: film.price || 0,
    download_size: film.download_size || "",
    is_published: film.is_published ?? false,
  });

  const generateSlug = (title: string) => {
    return title
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/(^-|-$)+/g, "");
  };

  const handleTitleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const title = e.target.value;
    setFormData({
      ...formData,
      title,
      slug: generateSlug(title),
    });
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    if (!formData.title || !formData.slug) {
      setError("Title and slug are required.");
      setLoading(false);
      return;
    }

    const result = await upsertFilm(formData);

    if (result.error) {
      setError(result.error);
      setLoading(false);
    } else {
      router.push("/admin/films");
      router.refresh();
    }
  };

  return (
    <div className="p-8 max-w-4xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link
          href="/admin/films"
          className="p-2 text-brand-text-muted hover:text-gold hover:bg-gold/10 rounded-full transition-colors"
        >
          <ArrowLeft size={20} />
        </Link>
        <div>
          <h1 className="heading-display text-3xl">Edit Film</h1>
          <p className="text-brand-text-muted mt-1">
            Update &ldquo;{film.title}&rdquo;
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

        {/* Title & Slug */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Film Title *
            </label>
            <input
              type="text"
              required
              value={formData.title}
              onChange={handleTitleChange}
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="e.g. Love in Nairobi — A Wedding Film"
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
              onChange={(e) =>
                setFormData({ ...formData, slug: e.target.value })
              }
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>
        </div>

        {/* Poster Upload */}
        <div>
          <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
            Film Poster
          </label>
          <div className="flex flex-col gap-4">
            {formData.poster_url && (
              <div className="relative w-40 h-56 rounded-lg overflow-hidden border border-brand-border">
                <Image
                  src={formData.poster_url}
                  alt="Poster"
                  fill
                  className="object-cover"
                  unoptimized
                />
              </div>
            )}
            <CustomUploader
              folder="brifford/films"
              multiple={false}
              buttonText="Upload New Poster"
              icon={<Film size={20} />}
              onUploadComplete={(results) => {
                if (results.length > 0) {
                  setFormData((prev) => ({
                    ...prev,
                    poster_url: results[0].url,
                  }));
                }
              }}
            />
          </div>
        </div>

        {/* Video URLs */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Trailer URL
            </label>
            <input
              type="url"
              value={formData.trailer_url}
              onChange={(e) =>
                setFormData({ ...formData, trailer_url: e.target.value })
              }
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="https://youtube.com/embed/..."
            />
            <p className="text-brand-text-muted text-xs mt-1">
              YouTube or Vimeo embed URL
            </p>
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Streaming URL
            </label>
            <input
              type="url"
              value={formData.streaming_url}
              onChange={(e) =>
                setFormData({ ...formData, streaming_url: e.target.value })
              }
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="https://..."
            />
            <p className="text-brand-text-muted text-xs mt-1">
              Direct video link or streaming service URL
            </p>
          </div>
        </div>

        {/* Genre, Duration, Resolution, Price */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Genre
            </label>
            <select
              value={formData.genre}
              onChange={(e) =>
                setFormData({ ...formData, genre: e.target.value })
              }
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
            >
              {GENRES.map((g) => (
                <option key={g} value={g}>
                  {g}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Duration
            </label>
            <input
              type="text"
              value={formData.duration}
              onChange={(e) =>
                setFormData({ ...formData, duration: e.target.value })
              }
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="e.g. 18:32"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Resolution
            </label>
            <select
              value={formData.resolution}
              onChange={(e) =>
                setFormData({ ...formData, resolution: e.target.value })
              }
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
            >
              {RESOLUTIONS.map((r) => (
                <option key={r} value={r}>
                  {r}
                </option>
              ))}
            </select>
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Price (KES)
            </label>
            <input
              type="number"
              value={formData.price}
              onChange={(e) =>
                setFormData({
                  ...formData,
                  price: parseInt(e.target.value) || 0,
                })
              }
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="0"
            />
          </div>
        </div>

        {/* Download Size & Publish */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
              Download Size
            </label>
            <input
              type="text"
              value={formData.download_size}
              onChange={(e) =>
                setFormData({ ...formData, download_size: e.target.value })
              }
              className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              placeholder="e.g. 2.4 GB"
            />
          </div>
          <div className="flex items-end pb-1">
            <label className="flex items-center gap-3 cursor-pointer">
              <input
                type="checkbox"
                checked={formData.is_published}
                onChange={(e) =>
                  setFormData({ ...formData, is_published: e.target.checked })
                }
                className="w-5 h-5 rounded border-brand-border bg-surface-elevated text-gold focus:ring-gold/50 focus:ring-offset-0"
              />
              <span className="text-sm font-medium text-brand-text">
                Published
              </span>
            </label>
          </div>
        </div>

        {/* Description */}
        <div>
          <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-2 block">
            Description
          </label>
          <textarea
            rows={4}
            value={formData.description}
            onChange={(e) =>
              setFormData({ ...formData, description: e.target.value })
            }
            className="w-full bg-surface-elevated border border-brand-border rounded-lg px-4 py-3 text-brand-text focus:outline-none focus:border-gold/50 transition-colors resize-none"
            placeholder="Describe the film, its story, and what makes it special..."
          />
        </div>

        {/* Submit */}
        <div className="flex justify-end pt-4 border-t border-brand-border">
          <button type="submit" disabled={loading} className="btn-primary">
            <span className="flex items-center gap-2">
              <Save size={18} />
              {loading ? "Saving..." : "Update Film"}
            </span>
          </button>
        </div>
      </form>
    </div>
  );
}
