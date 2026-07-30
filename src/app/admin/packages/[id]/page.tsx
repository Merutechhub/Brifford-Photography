import { notFound } from "next/navigation";
import PackageEditForm from "./PackageEditForm";

export default async function AdminEditPackagePage({ params }: { params: Promise<{ id: string }> }) {
  const resolvedParams = await params;
  const { createClient } = await import("@/lib/supabase/server");
  const supabase = await createClient();
  const { data: pkg, error } = await supabase.from("packages").select("*").eq("id", resolvedParams.id).single();

  if (error || !pkg) {
    notFound();
  }

  return <PackageEditForm pkg={pkg} />;
}
