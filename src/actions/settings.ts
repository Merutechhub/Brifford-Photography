"use server";

import { createClient, createServiceClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { formatError } from "@/lib/utils/error";

export type SettingsActionState = {
  success?: boolean;
  error?: string;
  timestamp?: number;
};

// ─── Site Settings ──────────────────────────────────────────────────────────

export async function getSiteSettings(): Promise<Record<string, string>> {
  const supabase = await createClient();
  const { data, error } = await supabase.from("site_settings").select("*");
  if (error || !data) return {};
  return Object.fromEntries(data.map((row) => [row.key, row.value]));
}

/**
 * Server action that accepts FormData directly (for use with useActionState).
 * Uses the service-role client to bypass RLS.
 */
export async function saveSettingsAction(
  _prevState: SettingsActionState,
  formData: FormData
): Promise<SettingsActionState> {
  try {
    // Service client bypasses RLS so admin writes always succeed
    const supabase = await createServiceClient();

    const upserts: { key: string; value: string; updated_at: string }[] = [];
    formData.forEach((value, key) => {
      if (typeof value === "string") {
        upserts.push({ key, value, updated_at: new Date().toISOString() });
      }
    });

    if (upserts.length === 0) {
      return { error: "No settings data received." };
    }

    const { error } = await supabase
      .from("site_settings")
      .upsert(upserts, { onConflict: "key" });

    if (error) {
      console.error("[saveSettingsAction] Supabase error:", error);
      return { error: error.message };
    }

    revalidatePath("/");
    revalidatePath("/about");
    revalidatePath("/contact");
    revalidatePath("/admin/settings");

    return { success: true, timestamp: Date.now() };
  } catch (err) {
    console.error("[saveSettingsAction] Unexpected error:", err);
    return { error: "An unexpected error occurred. Please try again." };
  }
}

/** Legacy helper kept for any other callers. */
export async function updateSiteSettings(settings: Record<string, string>) {
  const supabase = await createServiceClient();
  const upserts = Object.entries(settings).map(([key, value]) => ({
    key,
    value,
    updated_at: new Date().toISOString(),
  }));

  const { error } = await supabase
    .from("site_settings")
    .upsert(upserts, { onConflict: "key" });

  if (error) return { error: formatError(error) };
  revalidatePath("/");
  revalidatePath("/about");
  revalidatePath("/admin/settings");
  return { success: true };
}

// ─── Hero Slides ─────────────────────────────────────────────────────────────

export type HeroSlide = {
  id?: string;
  image_url: string;
  title: string;
  subtitle?: string;
  sort_order: number;
  is_active: boolean;
};

export async function getHeroSlides(): Promise<HeroSlide[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("hero_slides")
    .select("*")
    .order("sort_order", { ascending: true });
  return data ?? [];
}

export async function upsertHeroSlide(slide: HeroSlide): Promise<{ success?: boolean; error?: string; timestamp?: number; data?: HeroSlide }> {
  try {
    const supabase = await createServiceClient();
    const { id, ...rest } = slide;
    const { data, error } = id
      ? await supabase.from("hero_slides").update(rest).eq("id", id).select().single()
      : await supabase.from("hero_slides").insert(rest).select().single();
    if (error) return { error: formatError(error) };
    revalidatePath("/");
    revalidatePath("/admin/settings");
    return { success: true, timestamp: Date.now(), data };
  } catch (err: any) {
    console.error("[upsertHeroSlide] Error:", err);
    return { error: err.message || "An unexpected error occurred." };
  }
}

export async function deleteHeroSlide(id: string): Promise<SettingsActionState> {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("hero_slides").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/");
  revalidatePath("/admin/settings");
  return { success: true, timestamp: Date.now() };
}

// ─── FAQs ────────────────────────────────────────────────────────────────────

export type FAQ = {
  id?: string;
  question: string;
  answer: string;
  category?: string;
  sort_order: number;
  is_active?: boolean;
};

export async function getFAQs(): Promise<FAQ[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("faqs")
    .select("*")
    .order("sort_order", { ascending: true });
  return data ?? [];
}

export async function upsertFAQ(faq: FAQ): Promise<{ success?: boolean; error?: string; timestamp?: number; data?: FAQ }> {
  try {
    const supabase = await createServiceClient();
    const { id, ...rest } = faq;
    const { data, error } = id
      ? await supabase.from("faqs").update(rest).eq("id", id).select().single()
      : await supabase.from("faqs").insert(rest).select().single();
    if (error) return { error: formatError(error) };
    revalidatePath("/");
    revalidatePath("/admin/settings");
    return { success: true, timestamp: Date.now(), data };
  } catch (err: any) {
    console.error("[upsertFAQ] Error:", err);
    return { error: err.message || "An unexpected error occurred." };
  }
}

export async function deleteFAQ(id: string): Promise<SettingsActionState> {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("faqs").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/");
  revalidatePath("/admin/settings");
  return { success: true, timestamp: Date.now() };
}

// ─── Awards ──────────────────────────────────────────────────────────────────

export type Award = {
  id?: string;
  title: string;
  organization: string;
  year: string;
  sort_order: number;
};

export async function getAwards(): Promise<Award[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("awards")
    .select("*")
    .order("sort_order", { ascending: true });
  return data ?? [];
}

export async function upsertAward(award: Award): Promise<{ success?: boolean; error?: string; timestamp?: number; data?: Award }> {
  try {
    const supabase = await createServiceClient();
    const { id, ...rest } = award;
    const { data, error } = id
      ? await supabase.from("awards").update(rest).eq("id", id).select().single()
      : await supabase.from("awards").insert(rest).select().single();
    if (error) return { error: formatError(error) };
    revalidatePath("/");
    revalidatePath("/admin/settings");
    return { success: true, timestamp: Date.now(), data };
  } catch (err: any) {
    console.error("[upsertAward] Error:", err);
    return { error: err.message || "An unexpected error occurred." };
  }
}

export async function deleteAward(id: string): Promise<SettingsActionState> {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("awards").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/");
  revalidatePath("/admin/settings");
  return { success: true, timestamp: Date.now() };
}

// ─── Team Members ─────────────────────────────────────────────────────────────

export type TeamMember = {
  id?: string;
  name: string;
  role: string;
  photo?: string;
  bio?: string;
  instagram_url?: string;
  sort_order: number;
};

export async function getTeamMembers(): Promise<TeamMember[]> {
  const supabase = await createClient();
  const { data } = await supabase
    .from("team_members")
    .select("*")
    .order("sort_order", { ascending: true });
  return data ?? [];
}

export async function upsertTeamMember(member: TeamMember): Promise<{ success?: boolean; error?: string; timestamp?: number; data?: TeamMember }> {
  try {
    const supabase = await createServiceClient();
    const { id, ...rest } = member;
    const { data, error } = id
      ? await supabase.from("team_members").update(rest).eq("id", id).select().single()
      : await supabase.from("team_members").insert(rest).select().single();
    if (error) return { error: formatError(error) };
    revalidatePath("/about");
    revalidatePath("/admin/settings");
    return { success: true, timestamp: Date.now(), data };
  } catch (err: any) {
    console.error("[upsertTeamMember] Error:", err);
    return { error: err.message || "An unexpected error occurred." };
  }
}

export async function deleteTeamMember(id: string): Promise<SettingsActionState> {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("team_members").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/about");
  revalidatePath("/admin/settings");
  return { success: true, timestamp: Date.now() };
}

// ─── Testimonials ───────────────────────────────────────────────────────────

export async function getTestimonials(options?: {
  approved?: boolean;
  featured?: boolean;
}) {
  const supabase = await createClient();
  let query = supabase.from("testimonials").select("*");
  if (options?.approved !== undefined)
    query = query.eq("is_approved", options.approved);
  if (options?.featured) query = query.eq("is_featured", true);
  query = query.order("created_at", { ascending: false });
  const { data, error } = await query;
  if (error) return { data: [], error: formatError(error) };
  return { data: data ?? [] };
}

export async function upsertTestimonial(testimonial: Record<string, unknown>) {
  const supabase = await createServiceClient();
  const { id, ...rest } = testimonial as { id?: string; [key: string]: unknown };
  
  const { data, error } = id
    ? await supabase.from("testimonials").update(rest).eq("id", id).select().single()
    : await supabase.from("testimonials").insert(rest).select().single();

  if (error) return { error: formatError(error) };
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  revalidatePath("/testimonials");
  return { success: true, data };
}

export async function updateTestimonial(
  id: string,
  updates: { is_approved?: boolean; is_featured?: boolean }
) {
  const supabase = await createServiceClient();
  const { error } = await supabase
    .from("testimonials")
    .update(updates)
    .eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  revalidatePath("/testimonials");
  return { success: true };
}

export async function deleteTestimonial(id: string) {
  const supabase = await createServiceClient();
  const { error } = await supabase.from("testimonials").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/");
  revalidatePath("/admin/testimonials");
  revalidatePath("/testimonials");
  return { success: true };
}

// ─── Packages ────────────────────────────────────────────────────────────────

export async function getPackages() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("packages")
    .select("*")
    .order("sort_order", { ascending: true });
  if (error) return { data: [], error: formatError(error) };
  return { data: data ?? [] };
}

export async function upsertPackage(pkg: Record<string, unknown>) {
  const supabase = await createClient();
  const { id, ...rest } = pkg as { id?: string; [key: string]: unknown };
  const { error } = id
    ? await supabase.from("packages").update(rest).eq("id", id)
    : await supabase.from("packages").insert(rest);
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/packages");
  revalidatePath("/book");
  return { success: true };
}

export async function deletePackage(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("packages").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/packages");
  return { success: true };
}

// ─── Films ───────────────────────────────────────────────────────────────────

export async function getMovies(options?: { published?: boolean }) {
  const supabase = await createClient();
  let query = supabase.from("movies").select("*");
  if (options?.published !== undefined)
    query = query.eq("is_published", options.published);
  query = query.order("created_at", { ascending: false });
  const { data, error } = await query;
  if (error) return { data: [], error: formatError(error) };
  return { data: data ?? [] };
}

export async function upsertMovie(movie: Record<string, unknown>) {
  const supabase = await createClient();
  const { id, ...rest } = movie as { id?: string; [key: string]: unknown };
  const { data, error } = id
    ? await supabase.from("movies").update(rest).eq("id", id).select().single()
    : await supabase.from("movies").insert(rest).select().single();
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/films");
  revalidatePath("/films");
  return { success: true, data };
}

export async function deleteMovie(id: string) {
  const supabase = await createClient();
  const { error } = await supabase.from("movies").delete().eq("id", id);
  if (error) return { error: formatError(error) };
  revalidatePath("/admin/films");
  revalidatePath("/films");
  return { success: true };
}

// ─── Dashboard Stats ─────────────────────────────────────────────────────────

export async function getDashboardStats() {
  const supabase = await createClient();

  const [bookings, messages, projects, testimonials] = await Promise.all([
    supabase.from("bookings").select("id, status, created_at", { count: "exact" }),
    supabase.from("contact_messages").select("id, is_read", { count: "exact" }).eq("is_archived", false),
    supabase.from("projects").select("id", { count: "exact" }).eq("is_published", true),
    supabase.from("testimonials").select("id", { count: "exact" }).eq("is_approved", false),
  ]);

  const pendingBookings = bookings.data?.filter((b) => b.status === "pending").length ?? 0;
  const unreadMessages = messages.data?.filter((m) => !m.is_read).length ?? 0;

  return {
    totalBookings: bookings.count ?? 0,
    pendingBookings,
    unreadMessages,
    totalMessages: messages.count ?? 0,
    publishedProjects: projects.count ?? 0,
    pendingTestimonials: testimonials.count ?? 0,
    recentBookings: bookings.data?.slice(0, 5) ?? [],
  };
}
