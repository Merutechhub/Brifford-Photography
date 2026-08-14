import { createClient } from "@/lib/supabase/server";
import { getTestimonials, updateTestimonial, deleteTestimonial } from "@/actions/settings";
import { redirect } from "next/navigation";
import { Star, CheckCircle, XCircle, Trash2, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import { Plus, Edit2 } from "lucide-react";
import DeleteButton from "@/components/admin/DeleteButton";
export default async function AdminTestimonialsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: testimonials, error } = await getTestimonials();

  async function handleToggleApprove(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    const isApproved = formData.get("is_approved") === "true";
    await updateTestimonial(id, { is_approved: !isApproved });
    revalidatePath("/admin/testimonials");
  }

  async function handleToggleFeatured(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    const isFeatured = formData.get("is_featured") === "true";
    await updateTestimonial(id, { is_featured: !isFeatured });
    revalidatePath("/admin/testimonials");
  }

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await deleteTestimonial(id);
    revalidatePath("/admin/testimonials");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="heading-display text-3xl">Testimonials</h1>
          <p className="text-brand-text-muted mt-1">
            Manage client reviews and feature them on the homepage.
          </p>
        </div>
        <Link href="/admin/testimonials/new" className="btn-primary">
          <Plus size={18} />
          <span>Add Testimonial</span>
        </Link>
      </div>

      <div className="bg-surface border border-brand-border rounded-xl overflow-hidden">
        {error && (
          <div className="p-4 bg-red-500/10 text-red-400 text-sm border-b border-red-500/20">
            {error}
          </div>
        )}
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-elevated border-b border-brand-border">
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium w-1/4">Client</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium w-1/2">Review</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Status</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {testimonials?.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-8 text-center text-brand-text-muted">
                    No testimonials found.
                  </td>
                </tr>
              ) : (
                testimonials?.map((t) => (
                  <tr key={t.id} className="hover:bg-surface-elevated/50 transition-colors">
                    <td className="px-6 py-4 align-top">
                      <div className="flex items-center gap-3">
                        {t.client_photo ? (
                          <img src={t.client_photo} alt={t.client_name} className="w-10 h-10 rounded-full object-cover" />
                        ) : (
                          <div className="w-10 h-10 rounded-full bg-surface-elevated border border-brand-border flex items-center justify-center text-brand-text-muted">
                            <Star size={16} />
                          </div>
                        )}
                        <div>
                          <div className="font-medium text-brand-text">{t.client_name}</div>
                          <div className="text-xs text-brand-text-secondary mt-0.5">{t.role || 'Client'}</div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="flex items-center gap-1 mb-2 text-gold">
                        {[...Array(5)].map((_, i) => (
                          <Star key={i} size={14} className={i < t.rating ? "fill-gold" : "text-brand-border"} />
                        ))}
                      </div>
                      <p className="text-sm text-brand-text-secondary line-clamp-3" title={t.content}>
                        "{t.content}"
                      </p>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="flex flex-col gap-2 items-start">
                        <span className={`inline-flex px-2 py-1 text-[10px] uppercase tracking-wider rounded-full font-medium ${
                          t.is_approved ? "bg-emerald-500/10 text-emerald-500" : "bg-yellow-500/10 text-yellow-500"
                        }`}>
                          {t.is_approved ? 'Approved' : 'Pending'}
                        </span>
                        {t.is_featured && (
                          <span className="inline-flex px-2 py-1 text-[10px] uppercase tracking-wider rounded-full font-medium bg-gold/10 text-gold">
                            Featured
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top text-right">
                      <div className="flex justify-end gap-2">
                        <form action={handleToggleApprove}>
                          <input type="hidden" name="id" value={t.id} />
                          <input type="hidden" name="is_approved" value={String(t.is_approved)} />
                          <button
                            type="submit"
                            className={`p-2 rounded-lg transition-colors ${
                              t.is_approved ? 'text-emerald-400 hover:bg-emerald-500/10' : 'text-brand-text-muted hover:text-emerald-400 hover:bg-emerald-500/10'
                            }`}
                            title={t.is_approved ? "Unapprove" : "Approve"}
                          >
                            <CheckCircle size={18} />
                          </button>
                        </form>
                        
                        <form action={handleToggleFeatured}>
                          <input type="hidden" name="id" value={t.id} />
                          <input type="hidden" name="is_featured" value={String(t.is_featured)} />
                          <button
                            type="submit"
                            className={`p-2 rounded-lg transition-colors ${
                              t.is_featured ? 'text-gold hover:bg-gold/10' : 'text-brand-text-muted hover:text-gold hover:bg-gold/10'
                            }`}
                            title={t.is_featured ? "Remove from Featured" : "Feature on Homepage"}
                          >
                            {t.is_featured ? <Eye size={18} /> : <EyeOff size={18} />}
                          </button>
                        </form>
                        <Link
                          href={`/admin/testimonials/${t.id}`}
                          className="p-2 text-brand-text-muted hover:text-gold hover:bg-gold/10 rounded-lg transition-colors"
                          title="Edit"
                        >
                          <Edit2 size={18} />
                        </Link>
                        <form action={handleDelete}>
                          <input type="hidden" name="id" value={t.id} />
                          <DeleteButton id={t.id} itemName={t.client_name} />
                        </form>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
