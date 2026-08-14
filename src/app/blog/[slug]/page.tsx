import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { getBlogPostBySlug } from "@/actions/blog";
import { ArrowLeft, Calendar, Clock } from "lucide-react";

export const revalidate = 60; // revalidate every minute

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

  return (
    <article className="min-h-screen pt-32 pb-20 bg-[#0A0A0A]">
      <div className="container-custom max-w-4xl">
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
          </div>
        </header>

        {/* Cover Image */}
        {post.cover_image && (
          <div className="relative aspect-video w-full rounded-2xl overflow-hidden mb-12 bg-surface-elevated">
            <Image
              src={post.cover_image}
              alt={post.title}
              fill
              className="object-cover"
              unoptimized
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
  );
}
