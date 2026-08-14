import { createClient } from "@/lib/supabase/server";
import { getProjects, deleteProject } from "@/actions/portfolio";
import { redirect } from "next/navigation";
import { Plus, Edit3, Trash2, Image as ImageIcon, Eye, EyeOff, FolderOpen } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function AdminPortfolioPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: projects, error } = await getProjects();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await deleteProject(id);
    revalidatePath("/admin/portfolio");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="heading-display text-3xl">Portfolio</h1>
          <p className="text-brand-text-muted mt-1">
            Manage your projects, galleries, and categories.
          </p>
        </div>
        <div className="flex items-center gap-3">
          <Link href="/admin/portfolio/categories" className="btn-secondary">
            <span className="flex items-center gap-2">
              <FolderOpen size={18} />
              Categories
            </span>
          </Link>
          <Link href="/admin/portfolio/new" className="btn-primary">
            <span className="flex items-center gap-2">
              <Plus size={18} />
              New Project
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
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Project</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Category</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Status</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {projects?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-12 text-center text-brand-text-muted">
                    <ImageIcon size={48} className="mx-auto mb-4 opacity-20" />
                    <p>No projects found. Create your first one!</p>
                  </td>
                </tr>
              ) : (
                projects?.map((project: any) => (
                  <tr key={project.id} className="hover:bg-surface-elevated/50 transition-colors">
                    <td className="px-6 py-4 align-middle">
                      <div className="w-16 h-12 bg-surface-elevated rounded overflow-hidden flex items-center justify-center border border-brand-border">
                        {project.cover_image ? (
                          <img src={project.cover_image} alt={project.title} className="w-full h-full object-cover" />
                        ) : (
                          <ImageIcon size={20} className="text-brand-text-muted opacity-50" />
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <div className="font-medium text-brand-text">{project.title}</div>
                      <div className="text-xs text-brand-text-secondary mt-1 flex items-center gap-2">
                        <span>{project.location}</span>
                        {project.date && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-brand-border"></span>
                            <span>{new Date(project.date).toLocaleDateString()}</span>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <span className="inline-block px-3 py-1 text-xs rounded-full bg-surface-elevated text-brand-text-secondary border border-brand-border">
                        {project.categories?.name || 'Uncategorized'}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <div className="flex flex-col gap-2 items-start">
                        <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[10px] uppercase tracking-wider rounded-full font-medium ${
                          project.is_published ? "bg-emerald-500/10 text-emerald-500" : "bg-yellow-500/10 text-yellow-500"
                        }`}>
                          {project.is_published ? <Eye size={12} /> : <EyeOff size={12} />}
                          {project.is_published ? 'Published' : 'Draft'}
                        </span>
                        {project.is_featured && (
                          <span className="inline-flex px-2 py-1 text-[10px] uppercase tracking-wider rounded-full font-medium bg-gold/10 text-gold">
                            Featured
                          </span>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-middle text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/portfolio/${project.id}`}
                          className="p-2 text-brand-text-secondary hover:text-gold hover:bg-gold/10 rounded-lg transition-colors"
                          title="Edit Project"
                        >
                          <Edit3 size={18} />
                        </Link>
                        <form action={handleDelete}>
                          <input type="hidden" name="id" value={project.id} />
                          <DeleteButton id={project.id} itemName={project.title} />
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
