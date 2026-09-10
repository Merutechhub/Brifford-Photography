"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { formatError } from "@/lib/utils/error";

export async function getProducts(options?: {
  published?: boolean;
  limit?: number;
}) {
  const supabase = await createClient();
  let query = supabase.from("products").select("*");

  if (options?.published !== undefined)
    query = query.eq("is_published", options.published);
  if (options?.limit) query = query.limit(options.limit);

  query = query.order("created_at", { ascending: false });
  const { data, error } = await query;

  if (error) return { data: null, error: formatError(error) };
  return { data: data ?? [] };
}

export async function upsertProduct(product: Record<string, unknown>) {
  const supabase = await createClient();
  const { id, ...rest } = product as { id?: string; [key: string]: unknown };

  const { data, error } = id
    ? await supabase.from("products").update(rest).eq("id", id).select().single()
    : await supabase.from("products").insert(rest).select().single();

  if (error) return { error: formatError(error) };
  revalidatePath("/admin/store");
  revalidatePath("/store");
  return { success: true, data };
}

export async function deleteProduct(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/store");
  revalidatePath("/store");
  return { success: true };
}

export async function clearAllProducts() {
  const supabase = await createClient();
  const { error } = await supabase.from("products").delete().neq("id", "");
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/store");
  revalidatePath("/store");
  return { success: true };
}
