import { createClient } from "@/lib/supabase/server";
import { getBookings, updateBookingStatus } from "@/actions/bookings";
import { redirect } from "next/navigation";
import { Clock, CheckCircle, XCircle, Search } from "lucide-react";
import { revalidatePath } from "next/cache";

export default async function AdminBookingsPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: bookings, error } = await getBookings();

  async function handleStatusChange(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    const status = formData.get("status") as string;
    await updateBookingStatus(id, status);
    revalidatePath("/admin/bookings");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="heading-display text-3xl">Bookings</h1>
          <p className="text-brand-text-muted mt-1">
            Manage your incoming booking requests.
          </p>
        </div>
      </div>

      <div className="bg-surface border border-brand-border rounded-xl overflow-hidden">
        {error && (
          <div className="p-4 bg-red-500/10 text-red-400 text-sm border-b border-red-500/20">
            {error}
          </div>
        )}
        
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-surface-elevated border-b border-brand-border">
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Client</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Service & Date</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Package</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Status</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-brand-border">
              {bookings?.length === 0 ? (
                <tr>
                  <td colSpan={5} className="px-6 py-8 text-center text-brand-text-muted">
                    No bookings found.
                  </td>
                </tr>
              ) : (
                bookings?.map((booking: any) => (
                  <tr key={booking.id} className="hover:bg-surface-elevated/50 transition-colors">
                    <td className="px-6 py-4 align-top">
                      <div className="font-medium text-brand-text">{booking.client_name}</div>
                      <div className="text-sm text-brand-text-secondary mt-1">{booking.email}</div>
                      <div className="text-sm text-brand-text-secondary">{booking.phone}</div>
                    </td>
                    <td className="px-6 py-4 align-top">
                      <div className="font-medium text-brand-text capitalize">{booking.service_type}</div>
                      <div className="flex items-center gap-1 text-sm text-brand-text-secondary mt-1">
                        <Clock size={14} />
                        {booking.date ? new Date(booking.date).toLocaleDateString() : 'TBD'}
                      </div>
                      {booking.location && (
                        <div className="text-sm text-brand-text-muted mt-1 truncate max-w-[200px]" title={booking.location}>
                          {booking.location}
                        </div>
                      )}
                    </td>
                    <td className="px-6 py-4 align-top text-sm">
                      {booking.packages ? (
                        <>
                          <div className="font-medium">{booking.packages.name}</div>
                          <div className="text-brand-text-muted mt-1">{booking.packages.currency} {booking.packages.price.toLocaleString()}</div>
                        </>
                      ) : (
                        <span className="text-brand-text-muted italic">Custom / None</span>
                      )}
                    </td>
                    <td className="px-6 py-4 align-top">
                      <span
                        className={`inline-block px-3 py-1 text-xs rounded-full font-medium ${
                          booking.status === "pending"
                            ? "bg-yellow-500/10 text-yellow-500"
                            : booking.status === "approved"
                            ? "bg-emerald-500/10 text-emerald-500"
                            : booking.status === "rejected"
                            ? "bg-red-500/10 text-red-400"
                            : "bg-brand-border text-brand-text-muted"
                        }`}
                      >
                        {booking.status}
                      </span>
                    </td>
                    <td className="px-6 py-4 align-top text-right">
                      <form action={handleStatusChange} className="inline-flex gap-2">
                        <input type="hidden" name="id" value={booking.id} />
                        {booking.status !== "approved" && (
                          <button
                            type="submit"
                            name="status"
                            value="approved"
                            className="p-2 text-emerald-400 hover:bg-emerald-500/10 rounded-lg transition-colors title='Approve'"
                          >
                            <CheckCircle size={18} />
                          </button>
                        )}
                        {booking.status !== "rejected" && (
                          <button
                            type="submit"
                            name="status"
                            value="rejected"
                            className="p-2 text-red-400 hover:bg-red-500/10 rounded-lg transition-colors title='Reject'"
                          >
                            <XCircle size={18} />
                          </button>
                        )}
                      </form>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
