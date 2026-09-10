import { createClient } from "@/lib/supabase/server";
import { getProducts, deleteProduct, clearAllProducts } from "@/actions/store";
import { redirect } from "next/navigation";
import { Plus, Edit3, Trash2, Eye, EyeOff, Package } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import DeleteButton from "@/components/admin/DeleteButton";
import ClearStoreButton from "./ClearStoreButton";

export default async function AdminStorePage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: products, error } = await getProducts();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await deleteProduct(id);
    revalidatePath("/admin/store");
  }

  async function handleClearAll() {
    "use server";
    await clearAllProducts();
    revalidatePath("/admin/store");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="heading-display text-3xl">Store</h1>
          <p className="text-brand-text-muted mt-1">
            Manage your physical and digital products.
          </p>
        </div>
        <div className="flex items-center gap-3">
          {(products?.length ?? 0) > 0 && (
            <ClearStoreButton action={handleClearAll} count={products?.length ?? 0} />
          )}
          <Link href="/admin/store/new" className="btn-primary">
            <span className="flex items-center gap-2">
            <Plus size={18} />
            New Product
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
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium w-16">Image</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Product</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Price</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Status</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {products?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-brand-text-muted">
                    <p>No products found. Add your first item!</p>
                  </td>
                </tr>
              ) : (
                products?.map((product: any) => (
                  <tr key={product.id} className="hover:bg-surface-elevated/50 transition-colors">
                    <td className="px-6 py-4 align-middle">
                      <div className="w-16 h-16 bg-surface-elevated rounded overflow-hidden flex items-center justify-center border border-brand-border">
                        {product.images?.[0] ? (
                          <img src={product.images[0]} alt={product.name} className="w-full h-full object-cover" />
                        ) : (
                          <Package size={20} className="text-brand-text-muted opacity-50" />
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <div className="font-medium text-brand-text">{product.name}</div>
                      <div className="text-xs text-brand-text-secondary mt-1 flex items-center gap-2">
                        <span>{product.category || 'Uncategorized'}</span>
                        {product.is_digital && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-brand-border"></span>
                            <span className="text-gold">Digital</span>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <span className="font-medium">
                        {product.currency} {product.price.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[10px] uppercase tracking-wider rounded-full font-medium ${
                        product.is_published ? "bg-emerald-500/10 text-emerald-500" : "bg-yellow-500/10 text-yellow-500"
                      }`}>
                        {product.is_published ? <Eye size={12} /> : <EyeOff size={12} />}
                        {product.is_published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-middle text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/store/${product.id}`}
                          className="p-2 text-brand-text-secondary hover:text-gold hover:bg-gold/10 rounded-lg transition-colors"
                          title="Edit Product"
                        >
                          <Edit3 size={18} />
                        </Link>
                        <form action={handleDelete}>
                          <input type="hidden" name="id" value={product.id} />
                          <DeleteButton id={product.id} itemName={product.name} />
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
