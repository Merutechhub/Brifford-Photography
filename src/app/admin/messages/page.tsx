import { createClient } from "@/lib/supabase/server";
import { getContactMessages, markMessageRead, archiveMessage } from "@/actions/contact";
import { redirect } from "next/navigation";
import { Clock, CheckCircle, Mail, MailOpen, Trash2 } from "lucide-react";
import { revalidatePath } from "next/cache";

export default async function AdminMessagesPage() {
  const supabase = await createClient();
  const { data: { user } } = await supabase.auth.getUser();

  if (!user) {
    redirect("/admin/login");
  }

  const { data: messages, error } = await getContactMessages();
  
  // Filter out archived messages for the main view
  const activeMessages = messages?.filter(m => !m.is_archived) || [];

  async function handleToggleRead(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    const isRead = formData.get("is_read") === "true";
    await markMessageRead(id, !isRead);
    revalidatePath("/admin/messages");
  }

  async function handleArchive(formData: FormData) {
    "use server";
    const id = formData.get("id") as string;
    await archiveMessage(id);
    revalidatePath("/admin/messages");
  }

  return (
    <div className="p-8 max-w-7xl mx-auto">
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="heading-display text-3xl">Messages</h1>
          <p className="text-brand-text-muted mt-1">
            Read and manage contact form submissions.
          </p>
        </div>
      </div>

      <div className="space-y-4">
        {error && (
          <div className="p-4 bg-red-500/10 text-red-400 rounded-xl text-sm border border-red-500/20">
            {error}
          </div>
        )}
        
        {activeMessages.length === 0 ? (
          <div className="bg-surface border border-brand-border rounded-xl p-12 text-center text-brand-text-muted">
            <Mail size={48} className="mx-auto mb-4 opacity-20" />
            <p>Inbox is zero. No new messages.</p>
          </div>
        ) : (
          activeMessages.map((msg) => (
            <div 
              key={msg.id} 
              className={`bg-surface border rounded-xl overflow-hidden transition-colors ${
                !msg.is_read ? 'border-gold/50 shadow-[0_0_15px_rgba(212,175,55,0.1)]' : 'border-brand-border'
              }`}
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-4">
                  <div>
                    <h3 className="font-heading text-lg flex items-center gap-2">
                      {!msg.is_read && <span className="w-2 h-2 rounded-full bg-gold"></span>}
                      {msg.name}
                    </h3>
                    <div className="flex items-center gap-4 text-sm text-brand-text-secondary mt-1">
                      <a href={`mailto:${msg.email}`} className="hover:text-gold transition-colors">{msg.email}</a>
                      {msg.phone && (
                        <a href={`tel:${msg.phone}`} className="hover:text-gold transition-colors">{msg.phone}</a>
                      )}
                    </div>
                  </div>
                  <div className="text-sm text-brand-text-muted flex items-center gap-1">
                    <Clock size={14} />
                    {new Date(msg.created_at).toLocaleString()}
                  </div>
                </div>
                
                {msg.subject && (
                  <div className="text-sm font-medium text-brand-text-secondary mb-2 uppercase tracking-wider">
                    Subject: {msg.subject}
                  </div>
                )}
                
                <div className="bg-surface-elevated p-4 rounded-lg text-brand-text text-sm whitespace-pre-wrap">
                  {msg.message}
                </div>
              </div>
              
              <div className="px-6 py-3 bg-surface-elevated/50 border-t border-brand-border flex justify-end gap-3">
                <form action={handleToggleRead}>
                  <input type="hidden" name="id" value={msg.id} />
                  <input type="hidden" name="is_read" value={String(msg.is_read)} />
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-3 py-1.5 text-sm text-brand-text-secondary hover:text-gold transition-colors"
                  >
                    {msg.is_read ? <Mail size={16} /> : <MailOpen size={16} />}
                    {msg.is_read ? "Mark Unread" : "Mark Read"}
                  </button>
                </form>
                <form action={handleArchive}>
                  <input type="hidden" name="id" value={msg.id} />
                  <button
                    type="submit"
                    className="flex items-center gap-2 px-3 py-1.5 text-sm text-brand-text-secondary hover:text-red-400 transition-colors"
                  >
                    <Trash2 size={16} />
                    Archive
                  </button>
                </form>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
}
