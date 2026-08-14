"use server";

import { z } from "zod";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { formatError } from "@/lib/utils/error";

const BookingSchema = z.object({
  clientName: z.string().min(2, "Name must be at least 2 characters"),
  email: z.string().email("Invalid email address"),
  phone: z.string().min(7, "Invalid phone number"),
  serviceType: z.string().min(1, "Service type is required"),
  date: z.string().min(1, "Date is required"),
  time: z.string().optional(),
  location: z.string().min(2, "Location is required"),
  packageId: z.string().optional(),
  notes: z.string().optional(),
});

export type BookingFormData = z.infer<typeof BookingSchema>;

export async function createBooking(data: BookingFormData) {
  const parsed = BookingSchema.safeParse(data);
  if (!parsed.success) {
    return { error: parsed.error.issues[0].message };
  }

  const supabase = await createClient();

  const { error } = await supabase.from("bookings").insert({
    client_name: parsed.data.clientName,
    email: parsed.data.email,
    phone: parsed.data.phone,
    service_type: parsed.data.serviceType,
    date: parsed.data.date,
    time: parsed.data.time ?? null,
    location: parsed.data.location,
    package_id: parsed.data.packageId || null,
    notes: parsed.data.notes ?? null,
    status: "pending",
    deposit_status: "pending",
  });

  if (error) {
    console.error("Booking insert error:", error);
    return { error: "Failed to submit booking. Please try again." };
  }

  revalidatePath("/admin/bookings");
  return { success: true };
}

export async function getBookings() {
  const supabase = await createClient();
  const { data, error } = await supabase
    .from("bookings")
    .select("*, packages(name, price, currency)")
    .order("created_at", { ascending: false });

  if (error) return { data: null, error: formatError(error) };
  return { data: data ?? [] };
}

export async function updateBookingStatus(
  id: string,
  status: string,
  adminNotes?: string
) {
  const supabase = await createClient();
  const { error } = await supabase
    .from("bookings")
    .update({ status, admin_notes: adminNotes, updated_at: new Date().toISOString() })
    .eq("id", id);

  if (error) return { error: formatError(error) };
  revalidatePath("/admin/bookings");
  return { success: true };
}
