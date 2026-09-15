import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/actions/blog";
import JsonLd from "@/components/seo/JsonLd";
import Breadcrumbs from "@/components/seo/Breadcrumbs";
import { ArrowLeft, Calendar, Clock } from "lucide-react";
import { siteConfig } from "@/config/site";

// SSR on every request — prevents build-time cookies() errors from Supabase
export const dynamic = "force-dynamic";
export const revalidate = 60;

// ── Dynamic metadata per post ─────────────────────────────────────────────
export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const { data: post } = await getBlogPostBySlug(slug);

  if (!post) {
    return {
      title: "Post Not Found | Brifford Media",
      robots: { index: false },
    };
  }

  const title = `${post.title} | Brifford Media Blog`;
  const description =
    post.excerpt ||
    post.title +
      " — Insights and inspiration from Brifford Media, Kenya's leading photography studio.";

  return {
    title,
    description,
    alternates: { canonical: `${siteConfig.url}/blog/${slug}` },
    openGraph: {
      type: "article",
      title,
      description,
      url: `${siteConfig.url}/blog/${slug}`,
      publishedTime: post.created_at,
      modifiedTime: post.updated_at || post.created_at,
      authors: [siteConfig.company],
      tags: post.category ? [post.category] : [],
      images: post.cover_image
        ? [{ url: post.cover_image, width: 1200, height: 630, alt: post.title }]
        : [{ url: "/og-default.jpg", width: 1200, height: 630 }],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: post.cover_image ? [post.cover_image] : ["/og-default.jpg"],
    },
  };
}

// ── Page component ───────────────────────────────────────────────────────────
export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const { data: post, error } = await getBlogPostBySlug(slug);

  if (!post || error) {
    notFound();
  }

  // Estimate reading time (average 200 wpm)
  const wordCount = post.content?.replace(/<[^>]+>/g, "").split(/\s+/).length ?? 0;
  const readingTime = Math.max(1, Math.ceil(wordCount / 200));

  const articleSchema = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${siteConfig.url}/blog/${slug}`,
    headline: post.title,
    description:
      post.excerpt ||
      post.title + " — Brifford Media Blog",
    url: `${siteConfig.url}/blog/${slug}`,
    datePublished: post.created_at,
    dateModified: post.updated_at || post.created_at,
    author: {
      "@type": "Organization",
      "@id": `${siteConfig.url}/#organization`,
      name: siteConfig.company,
      url: siteConfig.url,
    },
    publisher: {
      "@id": `${siteConfig.url}/#organization`,
    },
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": `${siteConfig.url}/blog/${slug}`,
    },
    ...(post.cover_image && {
      image: {
        "@type": "ImageObject",
        url: post.cover_image,
        name: post.title,
      },
    }),
    ...(post.category && { keywords: post.category }),
    timeRequired: `PT${readingTime}M`,
  };

  return (
    <>
      <JsonLd data={articleSchema} />
      <article className="min-h-screen pt-28 pb-20 bg-[#0A0A0A]">
        <div className="container-custom max-w-4xl">
          {/* Breadcrumbs */}
          <Breadcrumbs
            className="mb-6"
            items={[
              { label: "Home", href: "/" },
              { label: "Blog", href: "/blog" },
              { label: post.title, href: `/blog/${slug}` },
            ]}
          />

          <Link
            href="/blog"
            className="inline-flex items-center gap-2 text-brand-text-muted hover:text-gold transition-colors mb-8"
          >
            <ArrowLeft size={16} />
            Back to Blog
          </Link>

          {/* Header */}
          <header className="mb-12">
            {post.category && (
              <span className="inline-block px-3 py-1 bg-gold/10 text-gold text-xs uppercase tracking-wider rounded-full border border-gold/20 mb-6">
                {post.category}
              </span>
            )}
            <h1 className="heading-display text-4xl md:text-5xl lg:text-6xl mb-6">
              {post.title}
            </h1>
            <div className="flex items-center gap-6 text-brand-text-muted text-sm border-t border-b border-brand-border py-4">
              <span className="flex items-center gap-2">
                <Calendar size={16} />
                {new Date(post.created_at).toLocaleDateString("en-KE", {
                  month: "long",
                  day: "numeric",
                  year: "numeric",
                })}
              </span>
              <span className="flex items-center gap-2">
                <Clock size={16} />
                {readingTime} min read
              </span>
            </div>
          </header>

          {/* Cover Image */}
          {post.cover_image && (
            <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-12 bg-surface-elevated">
              <Image
                src={post.cover_image}
                alt={post.title}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 80vw, 896px"
                className="object-cover"
                priority
              />
            </div>
          )}

          {/* Content */}
          <div
            className="prose prose-invert prose-brand max-w-none text-lg leading-relaxed
              prose-headings:font-heading prose-headings:font-medium prose-headings:text-brand-text
              prose-a:text-gold hover:prose-a:text-gold/80 prose-a:transition-colors
              prose-img:rounded-xl prose-img:border prose-img:border-brand-border"
            dangerouslySetInnerHTML={{ __html: post.content }}
          />
        </div>
      </article>
    </>
  );
}
