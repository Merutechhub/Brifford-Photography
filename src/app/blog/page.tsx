import BlogClient from "./BlogClient";
import { getBlogPosts } from "@/actions/blog";

export const revalidate = 60; // revalidate every minute

export default async function BlogPage() {
  const { data: posts } = await getBlogPosts({ published: true });

  return <BlogClient posts={posts ?? []} />;
}
