import { notFound } from "next/navigation";
import type { Metadata } from "next";
import { getProjectBySlug, getCategoryBySlug, getProjects } from "@/actions/portfolio";
import ProjectDetailClient from "@/components/portfolio/ProjectDetailClient";
import CategoryDetailClient from "@/components/portfolio/CategoryDetailClient";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import Link from "next/link";
import { siteConfig } from "@/config/site";

// SSR on every request — keeps metadata dynamic without build-time cookies() issue
export const dynamic = "force-dynamic";

// ── Dynamic metadata per project or category ─────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const decodedSlug = decodeURIComponent(slug);

  // Try project first
  const { data: project } = await getProjectBySlug(decodedSlug);
  if (project) {
    const title = `${project.title} — Photography by Brifford Media`;
    const description =
      project.description ||
      `View the ${project.title} photography project by Brifford Media — Kenya's premier photography studio serving Meru and Nairobi.`;
    return {
      title,
      description,
      alternates: { canonical: `${siteConfig.url}/portfolio/${slug}` },
      openGraph: {
        title,
        description,
        url: `${siteConfig.url}/portfolio/${slug}`,
        type: "article",
        images: project.cover_image
          ? [{ url: project.cover_image, width: 1200, height: 800, alt: project.title }]
          : [{ url: "/og-default.jpg", width: 1200, height: 630 }],
      },
      twitter: {
        card: "summary_large_image",
        title,
        description,
        images: project.cover_image ? [project.cover_image] : ["/og-default.jpg"],
      },
    };
  }

  // Try category
  const { data: category } = await getCategoryBySlug(decodedSlug);
  if (category) {
    const title = `${category.name} Photography | Brifford Media Kenya`;
    const description =
      category.description ||
      `Browse our ${category.name} photography portfolio. Brifford Media captures ${category.name.toLowerCase()} moments across Meru, Nairobi, and all of Kenya.`;
    return {
      title,
      description,
      alternates: { canonical: `${siteConfig.url}/portfolio/${slug}` },
      openGraph: {
        title,
        description,
        url: `${siteConfig.url}/portfolio/${slug}`,
        type: "website",
        images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
      },
    };
  }

  return {
    title: "Portfolio | Brifford Media",
    robots: { index: false },
  };
}

// ── Page component ────────────────────────────────────────────────────────────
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
    const photographSchema = {
      "@context": "https://schema.org",
      "@type": "Photograph",
      name: project.title,
      description:
        project.description ||
        `${project.title} photography project by Brifford Media`,
      url: `${siteConfig.url}/portfolio/${slug}`,
      creator: {
        "@id": `${siteConfig.url}/#organization`,
      },
      ...(project.cover_image && {
        image: {
          "@type": "ImageObject",
          url: project.cover_image,
          name: project.title,
        },
      }),
    };

    return (
      <>
        <JsonLd data={photographSchema} />
        <Breadcrumbs
          className="container-custom pt-28 pb-2"
          items={[
            { label: "Home", href: "/" },
            { label: "Portfolio", href: "/portfolio" },
            { label: project.title, href: `/portfolio/${slug}` },
          ]}
        />
        <ProjectDetailClient project={project} />
      </>
    );
  }

  // If no project found, check if it's a category slug
  const { data: category } = await getCategoryBySlug(decodedSlug);

  if (category) {
    const { data: categoryProjects } = await getProjects({
      categorySlug: decodedSlug,
      published: true,
    });

    const categorySchema = {
      "@context": "https://schema.org",
      "@type": "CollectionPage",
      name: `${category.name} Photography | Brifford Media`,
      description:
        category.description ||
        `Browse our ${category.name} photography portfolio`,
      url: `${siteConfig.url}/portfolio/${slug}`,
      publisher: { "@id": `${siteConfig.url}/#organization` },
    };

    return (
      <>
        <JsonLd data={categorySchema} />
        <Breadcrumbs
          className="container-custom pt-28 pb-2"
          items={[
            { label: "Home", href: "/" },
            { label: "Portfolio", href: "/portfolio" },
            { label: category.name, href: `/portfolio/${slug}` },
          ]}
        />
        <CategoryDetailClient
          category={category}
          projects={categoryProjects}
        />
      </>
    );
  }

  // If neither, render not found
  notFound();
  return null;
}
