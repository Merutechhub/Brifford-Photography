"use client";

import { useState, useTransition } from "react";
import Image from "next/image";
import { Plus, Trash2, Pencil, User, CheckCircle2, XCircle, X, Save } from "lucide-react";
import { upsertTeamMember, deleteTeamMember, type TeamMember } from "@/actions/settings";
import ImagePicker from "@/components/admin/ImagePicker";

interface TeamManagerProps {
  initialMembers: TeamMember[];
}

const emptyMember: TeamMember = {
  name: "",
  role: "",
  photo: "",
  bio: "",
  instagram_url: "",
  sort_order: 0,
};

export default function TeamManager({ initialMembers }: TeamManagerProps) {
  const [members, setMembers] = useState<TeamMember[]>(initialMembers);
  const [editing, setEditing] = useState<TeamMember | null>(null);
  const [isAdding, setIsAdding] = useState(false);
  const [form, setForm] = useState<TeamMember>(emptyMember);
  const [feedback, setFeedback] = useState<{ type: "success" | "error"; msg: string } | null>(null);
  const [isPending, startTransition] = useTransition();

  const showFeedback = (type: "success" | "error", msg: string) => {
    setFeedback({ type, msg });
    setTimeout(() => setFeedback(null), 4000);
  };

  const handleSave = () => {
    startTransition(async () => {
      const result = await upsertTeamMember(form);
      if (result.error) {
        showFeedback("error", result.error);
      } else {
        showFeedback("success", form.id ? "Member updated!" : "Member added!");
        if (form.id) {
          setMembers((prev) => prev.map((m) => (m.id === form.id ? form : m)));
        } else {
          setMembers((prev) => [...prev, { ...form, id: Date.now().toString() }]);
        }
        setEditing(null);
        setIsAdding(false);
        setForm(emptyMember);
      }
    });
  };

  const handleDelete = (id: string) => {
    if (!confirm("Remove this team member?")) return;
    startTransition(async () => {
      const result = await deleteTeamMember(id);
      if (result.error) {
        showFeedback("error", result.error);
      } else {
        setMembers((prev) => prev.filter((m) => m.id !== id));
        showFeedback("success", "Member removed.");
      }
    });
  };

  const openEdit = (member: TeamMember) => {
    setForm({ ...member });
    setEditing(member);
    setIsAdding(false);
  };

  const openAdd = () => {
    setForm({ ...emptyMember, sort_order: members.length + 1 });
    setIsAdding(true);
    setEditing(null);
  };

  const closeForm = () => {
    setEditing(null);
    setIsAdding(false);
    setForm(emptyMember);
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

      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {members.length === 0 && (
          <p className="text-brand-text-muted text-sm py-4 col-span-3">No team members yet.</p>
        )}
        {members.map((member) => (
          <div
            key={member.id}
            className="flex flex-col items-center text-center p-6 rounded-xl border border-brand-border bg-surface-elevated group hover:border-gold/20 transition-colors relative"
          >
            <div className="absolute top-3 right-3 flex gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <button
                onClick={() => openEdit(member)}
                className="w-7 h-7 flex items-center justify-center rounded border border-brand-border text-brand-text-secondary hover:text-gold hover:border-gold/50 transition-colors bg-surface"
              >
                <Pencil size={12} />
              </button>
              <button
                onClick={() => handleDelete(member.id!)}
                disabled={isPending}
                className="w-7 h-7 flex items-center justify-center rounded border border-brand-border text-brand-text-secondary hover:text-red-400 hover:border-red-500/30 transition-colors bg-surface disabled:opacity-40"
              >
                <Trash2 size={12} />
              </button>
            </div>
            <div className="w-20 h-20 rounded-full overflow-hidden border-2 border-brand-border mb-3 relative">
              {member.photo ? (
                <Image src={member.photo} alt={member.name} fill className="object-cover" unoptimized />
              ) : (
                <div className="w-full h-full bg-surface flex items-center justify-center">
                  <User size={32} className="text-brand-text-muted" />
                </div>
              )}
            </div>
            <p className="font-medium text-brand-text text-sm">{member.name}</p>
            <p className="text-gold text-xs mt-0.5">{member.role}</p>
            {member.bio && (
              <p className="text-brand-text-muted text-xs mt-2 line-clamp-2">{member.bio}</p>
            )}
          </div>
        ))}
      </div>

      {!showForm && (
        <button
          onClick={openAdd}
          className="w-full flex items-center justify-center gap-2 py-3 border border-dashed border-brand-border rounded-lg text-brand-text-muted hover:text-gold hover:border-gold/30 transition-colors text-sm"
        >
          <Plus size={16} /> Add Team Member
        </button>
      )}

      {showForm && (
        <div className="border border-gold/20 rounded-xl p-6 bg-surface-elevated space-y-4">
          <div className="flex items-center justify-between mb-2">
            <h3 className="text-sm font-medium text-gold">{isAdding ? "New Team Member" : "Edit Team Member"}</h3>
            <button onClick={closeForm} className="text-brand-text-muted hover:text-brand-text">
              <X size={16} />
            </button>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Name</label>
              <input
                type="text"
                value={form.name}
                onChange={(e) => setForm((f) => ({ ...f, name: e.target.value }))}
                className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Role / Title</label>
              <input
                type="text"
                value={form.role}
                onChange={(e) => setForm((f) => ({ ...f, role: e.target.value }))}
                placeholder="e.g. Lead Photographer"
                className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              />
            </div>
          </div>

          <ImagePicker
            label="Photo"
            value={form.photo ?? ""}
            onChange={(url) => setForm((f) => ({ ...f, photo: url }))}
            aspectRatio="aspect-square"
            useSupabase
          />

          <div>
            <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Bio</label>
            <textarea
              rows={3}
              value={form.bio ?? ""}
              onChange={(e) => setForm((f) => ({ ...f, bio: e.target.value }))}
              className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors resize-none"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="text-xs uppercase tracking-wider text-brand-text-muted mb-1 block">Instagram URL</label>
              <input
                type="url"
                value={form.instagram_url ?? ""}
                onChange={(e) => setForm((f) => ({ ...f, instagram_url: e.target.value }))}
                placeholder="https://instagram.com/..."
                className="w-full bg-surface border border-brand-border rounded-lg px-4 py-2 text-sm text-brand-text focus:outline-none focus:border-gold/50 transition-colors"
              />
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
              disabled={isPending || !form.name || !form.role}
              className="btn-primary text-sm disabled:opacity-50"
            >
              <span className="flex items-center gap-2">
                <Save size={14} /> {isPending ? "Saving…" : "Save Member"}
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
