"use client";

import { useState, useTransition, useEffect } from "react";
import Image from "next/image";
import { Plus, Trash2, Pencil, GripVertical, CheckCircle2, XCircle, X, Save } from "lucide-react";
import {
  upsertHeroSlide,
  deleteHeroSlide,
  type HeroSlide,
} from "@/actions/settings";
import ImagePicker from "@/components/admin/ImagePicker";

interface HeroSlidesManagerProps {
  initialSlides: HeroSlide[];
}

const emptySlide: HeroSlide = {
  image_url: "",
  title: "",
  subtitle: "",
  sort_order: 0,
  is_active: true,
};

export default function HeroSlidesManager({ initialSlides }: HeroSlidesManagerProps) {
  const [slides, setSlides] = useState<HeroSlide[]>(initialSlides);
  const [editing, setEditing] = useState<HeroSlide | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState<HeroSlide>(emptySlide);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  useEffect(() => {
    setSlides(initialSlides);
  }, [initialSlides]);

  const showFeedback = (type: "success" | "error", msg: string) => {
    setFeedback({ type, msg });
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleSave = () => {
    startTransition(async () => {
      const result = await upsertHeroSlide(form);
      if (result.error) {
        showFeedback("error", result.error);
      } else {
        showFeedback("success", form.id ? "Slide updated!" : "Slide added!");
        if (result.data) {
          if (form.id) {
            setSlides((prev) => prev.map((s) => (s.id === form.id ? result.data! : s)));
          } else {
            setSlides((prev) => [...prev, result.data!]);
          }
        } else {
          // Fallback if no data was returned (though it should be)
          if (form.id) {
            setSlides((prev) => prev.map((s) => (s.id === form.id ? form : s)));
          } else {
            setSlides((prev) => [...prev, { ...form, id: Date.now().toString() }]);
          }
        }
        setEditing(null);
        setIsAdding(false);
        setForm(emptySlide);
      }
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this slide?")) return;
    startTransition(async () => {
      const result = await deleteHeroSlide(id);
      if (result.error) {
        showFeedback("error", result.error);
      } else {
        setSlides((prev) => prev.filter((s) => s.id !== id));
        showFeedback("success", "Slide deleted.");
      }
    });
  };

  const openEdit = (slide: HeroSlide) => {
    setForm({ ...slide });
    setEditing(slide);
    setIsAdding(false);
  };

  const openAdd = () => {
    setForm({ ...emptySlide, sort_order: slides.length + 1 });
    setIsAdding(true);
    setEditing(null);
  };

  const closeForm = () => {
    setEditing(null);
    setIsAdding(false);
    setForm(emptySlide);
  };

  const showForm = editing !== null || isAdding;

  return (
    <div className="space-y-4">
      {/* Feedback */}
      {feedback && (
        <div className={`flex items-center gap-3 rounded-xl border px-5 py-3 text-sm ${
          feedback.type === "success"
            ? "border-emerald-500/30 bg-emerald-500/10 text-emerald-400"
            : "border-red-500/30 bg-red-500/10 text-red-400"
        }`}>
          {feedback.type === "success" ? <CheckCircle2 size={16} /> : <XCircle size={16} />}
          {feedback.msg}
        </div>
      )}

      {/* Slide List */}
      <div className="space-y-2">
        {slides.length === 0 && (
          <p className="text-brand-text-muted text-sm text-center py-8">No slides yet. Add your first slide below.</p>
        )}
        {slides.map((slide) => (
          <div
            key={slide.id}
            className="flex items-center gap-4 p-4 rounded-lg bg-surface-elevated border border-brand-border group hover:border-gold/20 transition-colors"
          >
            <GripVertical size={16} className="text-brand-text-muted/40 shrink-0" />
            {slide.image_url && (
              <div className="w-16 h-10 rounded overflow-hidden shrink-0 relative">
                <Image src={slide.image_url} alt={slide.title} fill className="object-cover" unoptimized />
              </div>
            )}
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-brand-text truncate">{slide.title}</p>
              <p className="text-xs text-brand-text-muted truncate">{slide.subtitle}</p>
            </div>
            <span className={`text-xs px-2 py-0.5 rounded-full ${
              slide.is_active ? "bg-emerald-500/10 text-emerald-400" : "bg-brand-border text-brand-text-muted"
            }`}>
              {slide.is_active ? "Active" : "Hidden"}
            </span>
            <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => openEdit(slide)}
                className="w-8 h-8 flex items-center justify-center rounded border border-brand-border text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-colors"
              >
                <Pencil size={14} />
              </button>
              <button
                onClick={() => handleDelete(slide.id!)}
                disabled={isPending}
                className="w-8 h-8 flex items-center justify-center rounded border border-brand-border text-brand-text-secondary hover:text-red-400 hover:border-red-500/30 transition-colors disabled:opacity-40"
              >
                <Trash2 size={14} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Add Button */}
      {!showForm && (
        <button
          onClick={openAdd}
          className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-brand-border rounded-lg text-brand-text-muted hover:text-gold hover:border-gold/30 transition-colors text-sm"
        >
          <Plus size={16} /> Add Slide
        </button>
      )}

      {/* Edit / Add Form */}
      {showForm && (
        <div className="border border-gold/20 rounded-xl p-6 bg-surface-elevated space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gold">{isAdding ? "New Slide" : "Edit Slide"}</h3>
            <button onClick={closeForm} className="text-brand-text-muted hover:text-brand-text">
              <X size={16} />
            </button>
          </div>

          <ImagePicker
            label="Image"
            value={form.image_url}
            onChange={(url) => setForm((f) => ({ ...f, image_url: url }))}
            aspectRatio="aspect-video"
            useSupabase
          />
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Title</label>
              <input
                type="text"
                value={form.title}
                onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
                className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Subtitle / Label</label>
              <input
                type="text"
                value={form.subtitle ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, subtitle: e.target.value }))}
                className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Sort Order</label>
              <input
                type="number"
                value={form.sort_order}
                onChange={(e) => setForm((f) => ({ ...f, sort_order: Number(e.target.value) }))}
                className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <div className="flex items-end pb-1">
              <label className="flex items-center gap-2 cursor-pointer">
                <input
                  type="checkbox"
                  checked={form.is_active}
                  onChange={(e) => setForm((f) => ({ ...f, is_active: e.target.checked }))}
                  className="accent-gold"
                />
                <span className="text-sm text-brand-text-secondary">Active (shown on site)</span>
              </label>
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              disabled={isPending || !form.image_url || !form.title}
              className="btn-primary text-sm disabled:opacity-50"
            >
              <span className="flex items-center gap-2">
                <Save size={14} /> {isPending ? "Saving…" : "Save Slide"}
              </span>
            </button>
            <button onClick={closeForm} className="px-4 py-2 text-sm text-brand-text-secondary hover:text-brand-text border border-brand-border rounded-lg transition-colors">
              Cancel
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
