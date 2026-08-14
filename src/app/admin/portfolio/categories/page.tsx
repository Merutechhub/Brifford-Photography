import { createClient } from "@/lib/supabase/server";
import { getCategories, deleteCategory } from "@/actions/portfolio";
import { redirect } from "next/navigation";
import { Plus, Edit3, Image as ImageIcon, ArrowLeft } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function AdminCategoriesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: categories, error } = await getCategories();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await deleteCategory(id);
    revalidatePath("/admin/portfolio/categories");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex items-center gap-4 mb-8">
        <Link href="/admin/portfolio" className="p-2 text-brand-text-muted hover:text-gold hover:bg-gold/10 rounded-full transition-colors">
          <ArrowLeft size={20} />
        </Link>
        <div className="flex-1 flex justify-between items-center">
          <div>
            <h1 className="heading-display text-3xl">Categories</h1>
            <p className="text-brand-text-muted mt-1">
              Manage your portfolio categories.
            </p>
          </div>
          <Link href="/admin/portfolio/categories/new" className="btn-primary">
            <span className="flex items-center gap-2">
              <Plus size={18} />
              New Category
            </span>
          </Link>
        </div>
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
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium w-16">Cover</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Category</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Description</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Sort Order</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {categories?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-brand-text-muted">
                    <ImageIcon size={48} className="mx-auto mb-4 opacity-20" />
                    <p>No categories found. Create your first one!</p>
                  </td>
                </tr>
              ) : (
                categories?.map((category: any) => (
                  <tr key={category.id} className="hover:bg-surface-elevated/50 transition-colors">
                    <td className="px-6 py-4 align-middle">
                      <div className="w-16 h-12 bg-surface-elevated rounded overflow-hidden flex items-center justify-center border border-brand-border">
                        {category.cover_image ? (
                          <img src={category.cover_image} alt={category.name} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon size={20} className="text-brand-text-muted opacity-50" />
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <div className="font-medium text-brand-text">{category.name}</div>
                      <div className="text-xs text-brand-text-secondary mt-1">/{category.slug}</div>
                    </td>
                    <td className="px-6 py-4 align-middle text-sm text-brand-text-secondary max-w-[250px] truncate">
                      {category.description || "-"}
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <span className="inline-block px-3 py-1 text-xs rounded-full bg-surface-elevated text-brand-text-secondary border border-brand-border">
                        {category.sort_order}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-middle text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/portfolio/categories/${category.id}`}
                          className="p-2 text-brand-text-secondary hover:text-gold hover:bg-gold/10 rounded-lg transition-colors"
                          title="Edit Category"
                        >
                          <Edit3 size={18} />
                        </Link>
                        <form action={handleDelete}>
                          <input type="hidden" name="id" value={category.id} />
                          <DeleteButton id={category.id} itemName={category.name} />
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
