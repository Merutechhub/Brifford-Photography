"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { formatError } from "@/lib/utils/error";

// ─── Categories ────────────────────────────────────────────────────────────

export async function getCategories() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .order("sort_order", { ascending: true });

  if (error) return { data: [], error: formatError(error) };
  return { data: data ?? [] };
}

export async function getCategoryBySlug(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("categories")
    .select("*")
    .eq("slug", slug)
    .single();

  if (error) return { data: null, error: formatError(error) };
  return { data };
}

export async function upsertCategory(
  category: Partial<{
    id: string;
    name: string;
    slug: string;
    description: string;
    cover_image: string;
    cloudinary_id: string;
    sort_order: number;
  }>
) {
  const supabase = await createClient();
  
  const { id, ...rest } = category;
  
  const { error } = id
    ? await supabase.from("categories").update(rest).eq("id", id)
    : await supabase.from("categories").insert(rest);

  if (error) return { error: formatError(error) };
  revalidatePath("/admin/portfolio");
  revalidatePath("/portfolio");
  return { success: true };
}

export async function deleteCategory(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("categories").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/portfolio");
  return { success: true };
}

// ─── Projects ──────────────────────────────────────────────────────────────

export async function getProjects(options?: {
  categorySlug?: string;
  featured?: boolean;
  published?: boolean;
  limit?: number;
}) {
  const supabase = await createClient();
  let query = supabase
    .from("projects")
    .select("*, categories(id, name, slug), project_images(*)");

  if (options?.featured) query = query.eq("is_featured", true);
  if (options?.published !== undefined)
    query = query.eq("is_published", options.published);
  if (options?.categorySlug) {
    const { data: cat } = await supabase
      .from("categories")
      .select("id")
      .eq("slug", options.categorySlug)
      .single();
    if (cat) query = query.eq("category_id", cat.id);
  }
  if (options?.limit) query = query.limit(options.limit);

  query = query.order("date", { ascending: false });
  const { data, error } = await query;

  if (error) return { data: [], error: formatError(error) };
  return { data: data ?? [] };
}

export async function getProjectBySlug(slug: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("projects")
    .select("*, categories(id, name, slug), project_images(*)")
    .eq("slug", slug)
    .single();

  if (error) return { data: null, error: formatError(error) };
  return { data };
}

export async function upsertProject(
  project: Record<string, unknown>
) {
  const supabase = await createClient();
  const { id, ...rest } = project as { id?: string; [key: string]: unknown };
  rest.updated_at = new Date().toISOString();

  const { data, error } = id
    ? await supabase.from("projects").update(rest).eq("id", id).select().single()
    : await supabase.from("projects").insert(rest).select().single();

  if (error) return { error: formatError(error) };
  revalidatePath("/admin/portfolio");
  revalidatePath("/portfolio");
  return { success: true, data };
}

export async function deleteProject(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("projects").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/portfolio");
  revalidatePath("/portfolio");
  return { success: true };
}

// ─── Project Images ─────────────────────────────────────────────────────────

export async function addProjectImage(image: {
  project_id: string;
  url: string;
  cloudinary_id: string;
  alt_text?: string;
  sort_order?: number;
  width?: number;
  height?: number;
}) {
  const supabase = await createClient();
  const { error } = await supabase.from("project_images").insert(image);
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/portfolio");
  return { success: true };
}

export async function deleteProjectImage(id: string, cloudinaryId: string) {
  const supabase = await createClient();

  // Delete from Cloudinary via our API route
  await fetch(`${process.env.NEXT_PUBLIC_SITE_URL}/api/upload/cloudinary`, {
    method: "DELETE",
    body: JSON.stringify({ public_id: cloudinaryId }),
  }).catch(() => {});

  const { error } = await supabase.from("project_images").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/portfolio");
  return { success: true };
}

export async function reorderProjectImages(
  images: { id: string; sort_order: number }[]
) {
  const supabase = await createClient();
  const updates = images.map(({ id, sort_order }) =>
    supabase.from("project_images").update({ sort_order }).eq("id", id)
  );
  await Promise.all(updates);
  revalidatePath("/admin/portfolio");
  return { success: true };
}
