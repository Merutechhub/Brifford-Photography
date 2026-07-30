"use client";

import { useState, useTransition } from "react";
import { Plus, Trash2, Pencil, GripVertical, CheckCircle2, XCircle, X, Save, ChevronDown } from "lucide-react";
import { upsertFAQ, deleteFAQ, type FAQ } from "@/actions/settings";

interface FAQManagerProps {
  initialFAQs: FAQ[];
}

const emptyFAQ: FAQ = { question: "", answer: "", category: "general", sort_order: 0, is_active: true };

const categories = ["general", "booking", "delivery", "payment", "services", "store"];

export default function FAQManager({ initialFAQs }: FAQManagerProps) {
  const [faqs, setFaqs] = useState<FAQ[]>(initialFAQs);
  const [editing, setEditing] = useState<FAQ | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState<FAQ>(emptyFAQ);
  const [expanded, setExpanded] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const showFeedback = (type: "success" | "error", msg: string) => {
    setFeedback({ type, msg });
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleSave = () => {
    startTransition(async () => {
      const result = await upsertFAQ(form);
      if (result.error) {
        showFeedback("error", result.error);
      } else {
        showFeedback("success", form.id ? "FAQ updated!" : "FAQ added!");
        if (form.id) {
          setFaqs((prev) => prev.map((f) => (f.id === form.id ? form : f)));
        } else {
          setFaqs((prev) => [...prev, { ...form, id: Date.now().toString() }]);
        }
        setEditing(null);
        setIsAdding(false);
        setForm(emptyFAQ);
      }
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Delete this FAQ?")) return;
    startTransition(async () => {
      const result = await deleteFAQ(id);
      if (result.error) {
        showFeedback("error", result.error);
      } else {
        setFaqs((prev) => prev.filter((f) => f.id !== id));
        showFeedback("success", "FAQ deleted.");
      }
    });
  };

  const openEdit = (faq: FAQ) => {
    setForm({ ...faq });
    setEditing(faq);
    setIsAdding(false);
  };

  const openAdd = () => {
    setForm({ ...emptyFAQ, sort_order: faqs.length + 1 });
    setIsAdding(true);
    setEditing(null);
  };

  const closeForm = () => {
    setEditing(null);
    setIsAdding(false);
    setForm(emptyFAQ);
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

      {/* FAQ List */}
      <div className="space-y-2">
        {faqs.length === 0 && (
          <p className="text-brand-text-muted text-sm text-center py-8">No FAQs yet.</p>
        )}
        {faqs.map((faq) => (
          <div
            key={faq.id}
            className="border border-brand-border rounded-lg overflow-hidden bg-surface group hover:border-gold/20 transition-colors"
          >
            <div className="flex items-center gap-3 px-4 py-3">
              <GripVertical size={16} className="text-brand-text-muted/40 shrink-0" />
              <button
                className="flex-1 text-left text-sm font-medium text-brand-text truncate"
                onClick={() => setExpanded(expanded === faq.id ? null : faq.id!)}
              >
                {faq.question}
              </button>
              <span className="text-xs px-2 py-0.5 rounded-full bg-gold/10 text-gold shrink-0">
                {faq.category}
              </span>
              <ChevronDown
                size={14}
                className={`text-brand-text-muted transition-transform shrink-0 ${expanded === faq.id ? "rotate-180" : ""}`}
              />
              <div className="flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                <button
                  onClick={() => openEdit(faq)}
                  className="w-7 h-7 flex items-center justify-center rounded border border-brand-border text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-colors"
                >
                  <Pencil size={12} />
                </button>
                <button
                  onClick={() => handleDelete(faq.id!)}
                  disabled={isPending}
                  className="w-7 h-7 flex items-center justify-center rounded border border-brand-border text-brand-text-secondary hover:text-red-400 hover:border-red-500/30 transition-colors disabled:opacity-40"
                >
                  <Trash2 size={12} />
                </button>
              </div>
            </div>
            {expanded === faq.id && (
              <div className="px-4 pb-3 text-sm text-brand-text-secondary border-t border-brand-border pt-3">
                {faq.answer}
              </div>
            )}
          </div>
        ))}
      </div>

      {!showForm && (
        <button
          onClick={openAdd}
          className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-brand-border rounded-lg text-brand-text-muted hover:text-gold hover:border-gold/30 transition-colors text-sm"
        >
          <Plus size={16} /> Add FAQ
        </button>
      )}

      {showForm && (
        <div className="border border-gold/20 rounded-xl p-6 bg-surface-elevated space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gold">{isAdding ? "New FAQ" : "Edit FAQ"}</h3>
            <button onClick={closeForm} className="text-brand-text-muted hover:text-brand-text">
              <X size={16} />
            </button>
          </div>

          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Question</label>
            <input
              type="text"
              value={form.question}
              onChange={(e) => setForm((f) => ({ ...f, question: e.target.value }))}
              className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
            />
          </div>
          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Answer</label>
            <textarea
              rows={4}
              value={form.answer}
              onChange={(e) => setForm((f) => ({ ...f, answer: e.target.value }))}
              className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors resize-none"
            />
          </div>
          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Category</label>
              <select
                value={form.category ?? "general"}
                onChange={(e) => setForm((f) => ({ ...f, category: e.target.value }))}
                className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              >
                {categories.map((c) => <option key={c} value={c}>{c}</option>)}
              </select>
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Sort Order</label>
              <input
                type="number"
                value={form.sort_order}
                onChange={(e) => setForm((f) => ({ ...f, sort_order: Number(e.target.value) }))}
                className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
          </div>

          <div className="flex gap-3 pt-2">
            <button
              onClick={handleSave}
              disabled={isPending || !form.question || !form.answer}
              className="btn-primary text-sm disabled:opacity-50"
            >
              <span className="flex items-center gap-2">
                <Save size={14} /> {isPending ? "Saving…" : "Save FAQ"}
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
