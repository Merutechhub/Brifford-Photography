import { createClient } from "@/lib/supabase/server";
import { getBlogPosts, deleteBlogPost } from "@/actions/blog";
import { redirect } from "next/navigation";
import { Plus, Edit3, Trash2, Eye, EyeOff } from "lucide-react";
import Link from "next/link";
import { revalidatePath } from "next/cache";
import DeleteButton from "@/components/admin/DeleteButton";

export default async function AdminBlogPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: posts, error } = await getBlogPosts();

  async function handleDelete(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await deleteBlogPost(id);
    revalidatePath("/admin/blog");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="heading-display text-3xl">Blog</h1>
          <p className="text-brand-text-muted mt-1">
            Manage your articles, news, and journal entries.
          </p>
        </div>
        <Link href="/admin/blog/new" className="btn-primary">
          <span className="flex items-center gap-2">
            <Plus size={18} />
            New Post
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
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Title</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Category</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Status</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {posts?.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-6 py-12 text-center text-brand-text-muted">
                    <p>No blog posts found. Create your first one!</p>
                  </td>
                </tr>
              ) : (
                posts?.map((post: any) => (
                  <tr key={post.id} className="hover:bg-surface-elevated/50 transition-colors">
                    <td className="px-6 py-4 align-middle">
                      <div className="font-medium text-brand-text">{post.title}</div>
                      <div className="text-xs text-brand-text-secondary mt-1 flex items-center gap-2">
                        <span>{new Date(post.created_at).toLocaleDateString()}</span>
                        {post.read_time && (
                          <>
                            <span className="w-1 h-1 rounded-full bg-brand-border"></span>
                            <span>{post.read_time} min read</span>
                          </>
                        )}
                      </div>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <span className="inline-block px-3 py-1 text-xs rounded-full bg-surface-elevated text-brand-text-secondary border border-brand-border">
                        {post.category || 'Uncategorized'}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-middle">
                      <span className={`inline-flex items-center gap-1.5 px-2 py-1 text-[10px] uppercase tracking-wider rounded-full font-medium ${
                        post.is_published ? "bg-emerald-500/10 text-emerald-500" : "bg-yellow-500/10 text-yellow-500"
                      }`}>
                        {post.is_published ? <Eye size={12} /> : <EyeOff size={12} />}
                        {post.is_published ? 'Published' : 'Draft'}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-middle text-right">
                      <div className="flex justify-end gap-2">
                        <Link
                          href={`/admin/blog/${post.slug}`}
                          className="p-2 text-brand-text-secondary hover:text-gold hover:bg-gold/10 rounded-lg transition-colors"
                          title="Edit Post"
                        >
                          <Edit3 size={18} />
                        </Link>
                        <form action={handleDelete}>
                          <input type="hidden" name="id" value={post.id} />
                          <DeleteButton id={post.id} itemName={post.title} />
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
