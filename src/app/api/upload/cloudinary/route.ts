import { NextRequest, NextResponse } from "next/server";
import { generateUploadSignature } from "@/lib/cloudinary";
import { createClient } from "@/lib/supabase/server";

export async function POST(request: NextRequest) {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }

  const { folder } = await request.json();
  const allowedFolders = [
    "brifford/portfolio",
    "brifford/categories",
    "brifford/blog",
    "brifford/products",
    "brifford/films",
    "brifford/team",
    "brifford/clients",
  ];

  if (!allowedFolders.includes(folder)) {
    return NextResponse.json({ error: "Invalid folder" }, { status: 400 });
  }

  const signature = generateUploadSignature(folder);
  return NextResponse.json(signature);
}
