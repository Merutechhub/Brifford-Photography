import { getProjectBySlug, getCategories } from "@/actions/portfolio";
import { notFound } from "next/navigation";
import ProjectEditForm from "./ProjectEditForm";

export default async function AdminEditProjectPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const { data: categories } = await getCategories();
  
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { data: project, error } = await supabase.from("projects").select("*, project_images(*)").eq("id", resolvedParams.id).single();

  if (error || !project) {
    // try by slug if id fails
    const { data: projectBySlug } = await supabase.from("projects").select("*, project_images(*)").eq("slug", resolvedParams.id).single();
    if (!projectBySlug) {
      notFound();
    }
    return <ProjectEditForm project={projectBySlug} categories={categories || []} />;
  }

  return <ProjectEditForm project={project} categories={categories || []} />;
}
