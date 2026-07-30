import { getBlogPostBySlug } from "@/actions/blog";
import { notFound } from "next/navigation";
import BlogEditForm from "./BlogEditForm";

export default async function AdminEditBlogPage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  // We use slug as the ID in the route, e.g. /admin/blog/my-post
  const { data: post, error } = await getBlogPostBySlug(resolvedParams.id);

  if (error || !post) {
    notFound();
  }

  return <BlogEditForm post={post} />;
}
