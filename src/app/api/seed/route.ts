import { NextResponse } from "next/server";
import { createClient } from "@supabase/supabase-js";
import { 
  categories, 
  featuredProjects, 
  testimonials, 
  packages, 
  faqs, 
  blogPosts, 
  movies 
} from "@/lib/data";

export async function GET() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL!;
  const supabaseServiceKey = process.env.SUPABASE_SERVICE_ROLE_KEY!;

  const supabase = createClient(supabaseUrl, supabaseServiceKey);

  try {
    // 1. Categories
    for (const cat of categories) {
      await supabase.from("categories").upsert({
        id: "00000000-0000-0000-0000-0000000000" + cat.id.padStart(2, '0'), // Fake UUID
        name: cat.name,
        slug: cat.slug,
        description: cat.description,
        cover_image: cat.coverImage,
        sort_order: cat.sortOrder,
        project_count: cat.projectCount
      }, { onConflict: "slug" });
    }

    // 2. Projects
    for (const proj of featuredProjects) {
      const { data: cat } = await supabase.from("categories").select("id").eq("slug", categories.find(c => c.id === proj.categoryId)?.slug).single();
      
      const { data: newProj } = await supabase.from("projects").upsert({
        title: proj.title,
        slug: proj.slug,
        category_id: cat?.id,
        location: proj.location,
        date: proj.date,
        story: proj.story,
        cover_image: proj.coverImage,
        is_featured: proj.isFeatured,
        is_published: proj.isPublished,
        equipment_used: proj.equipmentUsed,
        bride_name: proj.brideName,
        groom_name: proj.groomName,
      }, { onConflict: "slug" }).select().single();

      // Project Images
      if (proj.images && newProj) {
        for (const img of proj.images) {
          await supabase.from("project_images").insert({
            project_id: newProj.id,
            url: img.url,
            alt_text: img.altText,
            sort_order: img.sortOrder,
            width: img.width,
            height: img.height
          });
        }
      }
    }

    // 3. Testimonials
    for (const t of testimonials) {
      await supabase.from("testimonials").insert({
        client_name: t.clientName,
        client_photo: t.clientPhoto,
        role: t.role,
        content: t.content,
        rating: t.rating,
        is_featured: t.isFeatured,
        is_approved: t.isApproved
      });
    }

    // 4. Packages
    for (const p of packages) {
      await supabase.from("packages").insert({
        name: p.name,
        tier: p.tier,
        service_type: p.serviceType,
        description: p.description,
        hours: p.hours,
        photo_count: p.photoCount,
        includes: p.includes,
        price: p.price,
        currency: p.currency,
        is_featured: p.isFeatured
      });
    }

    // 5. Blog Posts
    for (const b of blogPosts) {
      await supabase.from("blog_posts").upsert({
        title: b.title,
        slug: b.slug,
        content: b.content || b.excerpt, // fallback
        excerpt: b.excerpt,
        cover_image: b.coverImage,
        category: b.category,
        tags: b.tags,
        is_published: b.isPublished,
        read_time: b.readTime,
      }, { onConflict: "slug" });
    }

    // 6. Movies
    for (const m of movies) {
      await supabase.from("movies").upsert({
        title: m.title,
        slug: m.slug,
        poster: m.poster,
        trailer_url: m.trailerUrl,
        description: m.description,
        duration: m.duration,
        resolution: m.resolution,
        price: m.price,
        genre: m.genre,
        rating: m.rating,
        download_size: m.downloadSize,
        is_published: m.isPublished
      }, { onConflict: "slug" });
    }

    return NextResponse.json({ success: true, message: "Database seeded successfully" });
  } catch (error: any) {
    return NextResponse.json({ success: false, error: error.message }, { status: 500 });
  }
}
