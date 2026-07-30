import { createClient } from "@/lib/supabase/server";
import { getPackages, deletePackage } from "@/actions/packages";
import { redirect } from "next/navigation";
import { Plus, Edit3, Trash2, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function AdminPackagesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: packages, error } = await getPackages();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await deletePackage(id);
    revalidatePath("/admin/packages");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="heading-display text-3xl">Packages</h1>
          <p className="text-brand-text-muted mt-1">
            Manage your pricing packages and services.
          </p>
        </div>
        <Link href="/admin/packages/new" className="btn-primary">
          <span className="flex items-center gap-2">
            <Plus size={18} />
            New Package
          </span>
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
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Package Details</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Service & Tier</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Price</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Status</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {packages?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-brand-text-muted">
                    <p>No pricing packages found. Add your first one!</p>
                  </td>
                </tr>
              ) : (
                packages?.map((pkg: any) => (
                  <tr key={pkg.id} className="hover:bg-surface-elevated/50 transition-colors">
                    <td className="px-6 py-4 align-top">
                      <div className="font-medium text-brand-text">{pkg.name}</div>
                      <div className="text-sm text-brand-text-secondary mt-1 max-w-xs truncate">
                        {pkg.description}
                      </div>
                      <div className="text-xs text-brand-text-muted mt-1 flex items-center gap-2">
                        {pkg.hours && <span>{pkg.hours} hours</span>}
                        {pkg.hours && pkg.photo_count && <span className="w-1 h-1 rounded-full bg-brand-border"></span>}
                        {pkg.photo_count && <span>{pkg.photo_count} photos</span>}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="font-medium text-brand-text capitalize">{pkg.service_type}</div>
                      <div className="text-xs text-brand-text-secondary mt-1">{pkg.tier}</div>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <span className="font-medium">
                        {pkg.currency} {pkg.price.toLocaleString()}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[10px] uppercase tracking-wider rounded-full font-medium ${
                        pkg.is_featured ? "bg-gold/10 text-gold" : "bg-surface-elevated text-brand-text-secondary border border-brand-border"
                      }`}>
                        {pkg.is_featured && <Eye size={12} />}
                        {pkg.is_featured ? 'Featured' : 'Standard'}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-top text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/packages/${pkg.id}`}
                          className="p-2 text-brand-text-secondary hover:text-gold hover:bg-gold/10 rounded-lg transition-colors"
                          title="Edit Package"
                        >
                          <Edit3 size={18} />
                        </Link>
                        <form action={handleDelete}>
                          <input type="hidden" name="id" value={pkg.id} />
                          <DeleteButton id={pkg.id} itemName={pkg.name} />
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
