"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { formatError } from "@/lib/utils/error";

const ContactSchema = z.object({
  name: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().optional(),
  subject: z.string().optional(),
  message: z.string().min(10, "Message must be at least 10 characters"),
});

export type ContactFormData = z.infer<typeof ContactSchema>;

export async function submitContactForm(data: ContactFormData) {
  const parsed = ContactSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("contact_messages").insert({
    name: parsed.data.name,
    email: parsed.data.email,
    phone: parsed.data.phone ?? null,
    subject: parsed.data.subject ?? null,
    message: parsed.data.message,
    is_read: false,
    is_archived: false,
  });

  if (error) {
    console.error("Contact insert error:", error);
    return { error: "Failed to send message. Please try again." };
  }

  revalidatePath("/admin/messages");
  return { success: true };
}

export async function getContactMessages() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("contact_messages")
    .select("*")
    .order("created_at", { ascending: false });

  if (error) return { data: null, error: formatError(error) };
  return { data: data ?? [] };
}

export async function markMessageRead(id: string, isRead: boolean) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("contact_messages")
    .update({ is_read: isRead })
    .eq("id", id);

  if (error) return { error: formatError(error) };
  revalidatePath("/admin/messages");
  return { success: true };
}

export async function archiveMessage(id: string) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("contact_messages")
    .update({ is_archived: true })
    .eq("id", id);

  if (error) return { error: formatError(error) };
  revalidatePath("/admin/messages");
  return { success: true };
}
