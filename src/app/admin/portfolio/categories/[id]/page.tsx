import { getCategoryBySlug } from "@/actions/portfolio";
import { notFound } from "next/navigation";
import CategoryEditForm from "./CategoryEditForm";

export default async function AdminEditCategoryPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  
  // Try by ID first
  const { data: category, error } = await supabase.from("categories").select("*").eq("id", resolvedParams.id).single();

  if (error || !category) {
    // try by slug if id fails
    const { data: categoryBySlug } = await supabase.from("categories").select("*").eq("slug", resolvedParams.id).single();
    if (!categoryBySlug) {
      notFound();
    }
    return <CategoryEditForm category={categoryBySlug} />;
  }

  return <CategoryEditForm category={category} />;
}
