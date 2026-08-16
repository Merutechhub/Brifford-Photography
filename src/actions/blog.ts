"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { formatError } from "@/lib/utils/error";

export async function getBlogPosts(options?: {
  published?: boolean;
  limit?: number;
}) {
  const supabase = await createClient();
  let query = supabase.from("blog_posts").select("*");

  if (options?.published !== undefined)
    query = query.eq("is_published", options.published);
  if (options?.limit) query = query.limit(options.limit);

  query = query.order("created_at", { ascending: false });
  const { data, error } = await query;

  if (error) return { data: [], error: formatError(error) };
  return { data: data ?? [] };
}

export async function getBlogPostBySlug(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("blog_posts")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return { data: null, error: formatError(error) };
  return { data };
}

export async function upsertBlogPost(post: Record<string, unknown>) {
  const { createServiceClient } = await import("@/lib/supabase/server");
  const supabase = await createServiceClient();
  const { id, ...rest } = post as { id?: string; [key: string]: unknown };
  rest.updated_at = new Date().toISOString();

  const { data, error } = id
    ? await supabase.from("blog_posts").update(rest).eq("id", id).select().single()
    : await supabase.from("blog_posts").insert(rest).select().single();

  if (error) return { error: formatError(error) };
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  return { success: true, data };
}

export async function deleteBlogPost(id: string) {
  const { createServiceClient } = await import("@/lib/supabase/server");
  const supabase = await createServiceClient();
  const { error } = await supabase.from("blog_posts").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/blog");
  revalidatePath("/blog");
  return { success: true };
}
