import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";
import { getDashboardStats } from "@/actions/settings";
import { Calendar, MessageSquare, Image as ImageIcon, Star, Clock } from "lucide-react";
import Link from "next/link";

export default async function AdminDashboardPage() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const stats = await getDashboardStats();

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="heading-display text-3xl">Dashboard</h1>
          <p className="text-brand-text-muted mt-1">
            Welcome back. Here's what's happening today.
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-12">
        {/* Bookings Stat */}
        <div className="bg-surface border border-brand-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-brand-text-secondary font-medium">Bookings</h3>
            <div className="w-10 h-10 rounded-full bg-gold/10 flex items-center justify-center text-gold">
              <Calendar size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-heading font-semibold">
              {stats.pendingBookings}
            </span>
            <span className="text-sm text-brand-text-muted">pending</span>
          </div>
          <p className="text-xs text-brand-text-muted mt-1">
            {stats.totalBookings} total bookings
          </p>
        </div>

        {/* Messages Stat */}
        <div className="bg-surface border border-brand-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-brand-text-secondary font-medium">Messages</h3>
            <div className="w-10 h-10 rounded-full bg-blue-500/10 flex items-center justify-center text-blue-400">
              <MessageSquare size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-heading font-semibold">
              {stats.unreadMessages}
            </span>
            <span className="text-sm text-brand-text-muted">unread</span>
          </div>
          <p className="text-xs text-brand-text-muted mt-1">
            {stats.totalMessages} total messages
          </p>
        </div>

        {/* Projects Stat */}
        <div className="bg-surface border border-brand-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-brand-text-secondary font-medium">Portfolio</h3>
            <div className="w-10 h-10 rounded-full bg-emerald-500/10 flex items-center justify-center text-emerald-400">
              <ImageIcon size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-heading font-semibold">
              {stats.publishedProjects}
            </span>
            <span className="text-sm text-brand-text-muted">published projects</span>
          </div>
        </div>

        {/* Testimonials Stat */}
        <div className="bg-surface border border-brand-border rounded-xl p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-brand-text-secondary font-medium">Testimonials</h3>
            <div className="w-10 h-10 rounded-full bg-purple-500/10 flex items-center justify-center text-purple-400">
              <Star size={20} />
            </div>
          </div>
          <div className="flex items-baseline gap-2">
            <span className="text-3xl font-heading font-semibold">
              {stats.pendingTestimonials}
            </span>
            <span className="text-sm text-brand-text-muted">pending review</span>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <div className="bg-surface border border-brand-border rounded-xl overflow-hidden">
            <div className="p-6 border-b border-brand-border flex justify-between items-center">
              <h2 className="font-heading text-xl">Recent Bookings</h2>
              <Link
                href="/admin/bookings"
                className="text-sm text-gold hover:underline"
              >
                View All
              </Link>
            </div>
            <div className="divide-y divide-brand-border">
              {stats.recentBookings?.length === 0 ? (
                <div className="p-8 text-center text-brand-text-muted">
                  No recent bookings.
                </div>
              ) : (
                stats.recentBookings?.map((booking) => (
                  <div
                    key={booking.id}
                    className="p-6 flex items-center justify-between hover:bg-surface-elevated transition-colors"
                  >
                    <div>
                      <p className="font-medium text-brand-text mb-1">
                        Booking #{booking.id.slice(0, 8)}
                      </p>
                      <div className="flex items-center gap-3 text-sm text-brand-text-muted">
                        <span className="flex items-center gap-1">
                          <Clock size={14} />
                          {new Date(booking.created_at).toLocaleDateString()}
                        </span>
                      </div>
                    </div>
                    <div>
                      <span
                        className={`inline-block px-3 py-1 text-xs rounded-full font-medium ${
                          booking.status === "pending"
                            ? "bg-yellow-500/10 text-yellow-500"
                            : booking.status === "approved"
                            ? "bg-emerald-500/10 text-emerald-500"
                            : "bg-brand-border text-brand-text-muted"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
