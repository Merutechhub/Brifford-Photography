"use server";

import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";

export async function getFilms(options?: {
  published?: boolean;
  limit?: number;
}) {
  const supabase = await createClient();
  let query = supabase.from("films").select("*");

  if (options?.published !== undefined)
    query = query.eq("is_published", options.published);
  if (options?.limit) query = query.limit(options.limit);

  query = query.order("created_at", { ascending: false });
  const { data, error } = await query;

  if (error) return { data: [], error: error.message };
  return { data: data ?? [] };
}

export async function getFilmById(id: string) {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("films")
    .select("*")
    .eq("id", id)
    .single();

  if (error) return { data: null, error: error.message };
  return { data };
}

export async function upsertFilm(film: Record<string, unknown>) {
  const supabase = await createClient();
  const { id, ...rest } = film as { id?: string; [key: string]: unknown };
  rest.updated_at = new Date().toISOString();

  const { data, error } = id
    ? await supabase.from("films").update(rest).eq("id", id).select().single()
    : await supabase.from("films").insert(rest).select().single();

  if (error) return { error: error.message };
  revalidatePath("/admin/films");
  revalidatePath("/films");
  return { success: true, data };
}

export async function deleteFilm(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("films").delete().eq("id", id);
  if (error) return { error: error.message };
  revalidatePath("/admin/films");
  revalidatePath("/films");
  return { success: true };
}
