import type { Metadata } from "next";
import BlogClient from "./BlogClient";
import { getBlogPosts } from "@/actions/blog";
import JsonLd from "@/components/seo/JsonLd";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Photography Blog \u2014 Tips, Stories & Inspiration | Brifford Media Kenya",
  description:
    "Read photography tips, behind-the-scenes stories, and inspiration from Brifford Media \u2014 Kenya\u2019s leading photography studio based in Meru and Nairobi.",
  alternates: { canonical: "https://briffordmedia.co.ke/blog" },
  openGraph: {
    title: "Photography Blog | Brifford Media Kenya",
    description:
      "Photography tips, wedding inspiration, and behind-the-scenes stories from Brifford Media \u2014 Meru & Nairobi, Kenya.",
    url: "https://briffordmedia.co.ke/blog",
    type: "website",
    images: [{ url: "/og-default.jpg", width: 1200, height: 630 }],
  },
};

export default async function BlogPage() {
  const { data: posts } = await getBlogPosts({ published: true });

  const blogListSchema = {
    "@context": "https://schema.org",
    "@type": "Blog",
    name: "Brifford Media Photography Blog",
    description:
      "Photography tips, stories, and inspiration from Brifford Media — Kenya's premier photography studio.",
    url: "https://briffordmedia.co.ke/blog",
    publisher: {
      "@id": "https://briffordmedia.co.ke/#organization",
    },
    ...(posts && posts.length > 0 && {
      blogPost: posts.slice(0, 10).map((post) => ({
        "@type": "BlogPosting",
        headline: post.title,
        url: `https://briffordmedia.co.ke/blog/${post.slug}`,
        datePublished: post.created_at,
        ...(post.cover_image && {
          image: { "@type": "ImageObject", url: post.cover_image },
        }),
      })),
    }),
  };

  return (
    <>
      <JsonLd data={blogListSchema} />
      <BlogClient posts={posts ?? []} />
    </>
  );
}
