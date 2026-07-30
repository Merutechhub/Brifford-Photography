import { ReactNode } from "react";
import Link from "next/link";
import {
  LayoutDashboard,
  Image as ImageIcon,
  Calendar,
  MessageSquare,
  FileText,
  Video,
  ShoppingBag,
  Star,
  Settings,
  LogOut,
  Package,
} from "lucide-react";
import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export default async function AdminLayout({
  children,
}: {
  children: ReactNode;
}) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/login");
  }

  const { data: profile } = await supabase
    .from("profiles")
    .select("role")
    .eq("id", user.id)
    .single();

  if (profile?.role !== "admin") {
    redirect("/"); // Or a generic unauthorized page
  }

  const navItems = [
    { label: "Dashboard", href: "/admin", icon: LayoutDashboard },
    { label: "Portfolio", href: "/admin/portfolio", icon: ImageIcon },
    { label: "Bookings", href: "/admin/bookings", icon: Calendar },
    { label: "Messages", href: "/admin/messages", icon: MessageSquare },
    { label: "Blog", href: "/admin/blog", icon: FileText },
    { label: "Films", href: "/admin/films", icon: Video },
    { label: "Store", href: "/admin/store", icon: ShoppingBag },
    { label: "Packages", href: "/admin/packages", icon: Package },
    { label: "Testimonials", href: "/admin/testimonials", icon: Star },
    { label: "Settings", href: "/admin/settings", icon: Settings },
  ];

  return (
    <div className="flex h-screen bg-[#0A0A0A] text-brand-text">
      {/* Sidebar */}
      <aside className="w-64 border-r border-brand-border bg-surface flex flex-col hidden md:flex">
        <div className="p-6 border-b border-brand-border">
          <Link href="/admin" className="font-heading text-xl text-gold">
            Brifford Admin
          </Link>
        </div>
        <nav className="flex-1 overflow-y-auto p-4 space-y-1">
          {navItems.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center gap-3 px-3 py-2 text-sm text-brand-text-secondary hover:text-gold hover:bg-gold/10 rounded-md transition-colors"
            >
              <item.icon size={18} />
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="p-4 border-t border-brand-border">
          <form action="/auth/signout" method="post">
            <button
              type="submit"
              className="flex items-center gap-3 px-3 py-2 text-sm text-brand-text-secondary hover:text-red-400 hover:bg-red-400/10 rounded-md transition-colors w-full"
            >
              <LogOut size={18} />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto bg-[#0A0A0A]">
        {children}
      </main>
    </div>
  );
}
