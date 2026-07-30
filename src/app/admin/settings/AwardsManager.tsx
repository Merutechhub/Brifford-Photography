"use client";

import { useState, useTransition } from "react";
import { Plus, Trash2, Pencil, Trophy, CheckCircle2, XCircle, X, Save } from "lucide-react";
import { upsertAward, deleteAward, type Award } from "@/actions/settings";

interface AwardsManagerProps {
  initialAwards: Award[];
}

const emptyAward: Award = { title: "", organization: "", year: new Date().getFullYear().toString(), sort_order: 0 };

export default function AwardsManager({ initialAwards }: AwardsManagerProps) {
  const [awards, setAwards] = useState<Award[]>(initialAwards);
  const [editing, setEditing] = useState<Award | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState<Award>(emptyAward);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const showFeedback = (type: "success" | "error", msg: string) => {
    setFeedback({ type, msg });
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleSave = () => {
    startTransition(async () => {
      const result = await upsertAward(form);
      if (result.error) {
        showFeedback("error", result.error);
      } else {
        showFeedback("success", form.id ? "Award updated!" : "Award added!");
        if (form.id) {
          setAwards((prev) => prev.map((a) => (a.id === form.id ? form : a)));
        } else {
          setAwards((prev) => [...prev, { ...form, id: Date.now().toString() }]);
        }
        setEditing(null);
        setIsAdding(false);
        setForm(emptyAward);
      }
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this award?")) return;
    startTransition(async () => {
      const result = await deleteAward(id);
      if (result.error) {
        showFeedback("error", result.error);
      } else {
        setAwards((prev) => prev.filter((a) => a.id !== id));
        showFeedback("success", "Award deleted.");
      }
    });
  };

  const openEdit = (award: Award) => {
    setForm({ ...award });
    setEditing(award);
    setIsAdding(false);
  };

  const openAdd = () => {
    setForm({ ...emptyAward, sort_order: awards.length + 1 });
    setIsAdding(true);
    setEditing(null);
  };

  const closeForm = () => {
    setEditing(null);
    setIsAdding(false);
    setForm(emptyAward);
  };

  const showForm = editing !== null || isAdding;

  return (
    <div className="space-y-4">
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

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {awards.length === 0 && (
          <p className="text-brand-text-muted text-sm py-4 col-span-2">No awards yet.</p>
        )}
        {awards.map((award) => (
          <div
            key={award.id}
            className="flex items-start gap-3 p-4 rounded-lg bg-surface-elevated border border-brand-border group hover:border-gold/20 transition-colors"
          >
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center shrink-0">
              <Trophy size={18} className="text-gold" />
            </div>
            <div className="flex-1 min-w-0">
              <p className="text-sm font-medium text-brand-text">{award.title}</p>
              <p className="text-xs text-brand-text-muted truncate">{award.organization}</p>
              <p className="text-xs text-gold mt-0.5">{award.year}</p>
            </div>
            <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity shrink-0">
              <button
                onClick={() => openEdit(award)}
                className="w-7 h-7 flex items-center justify-center rounded border border-brand-border text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-colors"
              >
                <Pencil size={12} />
              </button>
              <button
                onClick={() => handleDelete(award.id!)}
                disabled={isPending}
                className="w-7 h-7 flex items-center justify-center rounded border border-brand-border text-brand-text-secondary hover:text-red-400 hover:border-red-500/30 transition-colors disabled:opacity-40"
              >
                <Trash2 size={12} />
              </button>
            </div>
          </div>
        ))}
      </div>

      {!showForm && (
        <button
          onClick={openAdd}
          className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-brand-border rounded-lg text-brand-text-muted hover:text-gold hover:border-gold/30 transition-colors text-sm"
        >
          <Plus size={16} /> Add Award
        </button>
      )}

      {showForm && (
        <div className="border border-gold/20 rounded-xl p-6 bg-surface-elevated space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gold">{isAdding ? "New Award" : "Edit Award"}</h3>
            <button onClick={closeForm} className="text-brand-text-muted hover:text-brand-text">
              <X size={16} />
            </button>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Award Title</label>
            <input
              type="text"
              value={form.title}
              onChange={(e) => setForm((f) => ({ ...f, title: e.target.value }))}
              placeholder="e.g. Best Wedding Photographer"
              className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Organization</label>
              <input
                type="text"
                value={form.organization}
                onChange={(e) => setForm((f) => ({ ...f, organization: e.target.value }))}
                placeholder="e.g. Kenya Photography Awards"
                className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Year</label>
              <input
                type="text"
                value={form.year}
                onChange={(e) => setForm((f) => ({ ...f, year: e.target.value }))}
                placeholder="2026"
                className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Sort Order</label>
            <input
              type="number"
              value={form.sort_order}
              onChange={(e) => setForm((f) => ({ ...f, sort_order: Number(e.target.value) }))}
              className="w-32 bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              disabled={isPending || !form.title || !form.organization}
              className="btn-primary text-sm disabled:opacity-50"
            >
              <span className="flex items-center gap-2">
                <Save size={14} /> {isPending ? "Saving…" : "Save Award"}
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
