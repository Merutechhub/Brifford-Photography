"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function getPackages() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .order("sort_order", { ascending: true })
    .order("price", { ascending: true });

  if (error) return { data: [], error: error.message };
  return { data: data ?? [] };
}

export async function upsertPackage(pkg: Record<string, unknown>) {
  const supabase = await createClient();
  const { id, ...rest } = pkg as { id?: string; [key: string]: unknown };

  const { data, error } = id
    ? await supabase.from("packages").update(rest).eq("id", id).select().single()
    : await supabase.from("packages").insert(rest).select().single();

  if (error) return { error: error.message };
  revalidatePath("/admin/packages");
  revalidatePath("/book");
  return { success: true, data };
}

export async function deletePackage(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("packages").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/packages");
  revalidatePath("/book");
  return { success: true };
}
