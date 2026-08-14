import { createClient } from "@/lib/supabase/server";
import { notFound } from "next/navigation";
import TestimonialEditForm from "../TestimonialEditForm";

export default async function AdminEditTestimonialPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const supabase = await createClient();
  const { data: testimonial, error } = await supabase
    .from("testimonials")
    .select("*")
    .eq("id", id)
    .single();

  if (!testimonial || error) {
    notFound();
  }

  return <TestimonialEditForm testimonial={testimonial} />;
}
