import { getProjectBySlug, getCategoryBySlug, getProjects } from "@/actions/portfolio";
import ProjectDetailClient from "@/components/portfolio/ProjectDetailClient";
import CategoryDetailClient from "@/components/portfolio/CategoryDetailClient";
import Link from "next/link";

export default async function ProjectOrCategoryPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);

  // Try to find project by slug
  const { data: project } = await getProjectBySlug(decodedSlug);

  if (project) {
    return <ProjectDetailClient project={project} />;
  }

  // If no project found, check if it's a category slug
  const { data: category } = await getCategoryBySlug(decodedSlug);

  if (category) {
    const { data: categoryProjects } = await getProjects({ 
      categorySlug: decodedSlug, 
      published: true 
    });
    return <CategoryDetailClient category={category} projects={categoryProjects} />;
  }

  // If neither, render not found
  return (
    <div className="min-h-screen flex items-center justify-center">
      <div className="text-center">
        <h1 className="heading-display text-4xl mb-4">Project Not Found</h1>
        <Link href="/portfolio" className="text-gold hover:underline">
          Back to Portfolio
        </Link>
      </div>
    </div>
  );
}
