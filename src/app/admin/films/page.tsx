import Link from "next/link";
import Image from "next/image";
import { Plus, Film, Clock, Monitor, Edit2, Trash2, Eye, EyeOff } from "lucide-react";
import { getFilms, deleteFilm } from "@/actions/films";
import FilmDeleteButton from "./FilmDeleteButton";

export default async function AdminFilmsPage() {
  const { data: films, error } = await getFilms();

  return (
    <div className="p-8">
      {/* Header */}
      <div className="flex items-center justify-between mb-8">
        <div>
          <h1 className="heading-display text-3xl">Films</h1>
          <p className="text-brand-text-muted mt-1">
            Manage your cinematic films, documentaries, and wedding videos.
          </p>
        </div>
        <Link href="/admin/films/new" className="btn-primary">
          <Plus size={18} />
          <span>Add Film</span>
        </Link>
      </div>

      {error && (
        <div className="p-4 bg-red-500/10 text-red-400 rounded-lg text-sm border border-red-500/20 mb-6">
          {error}
        </div>
      )}

      {/* Films Table */}
      {films && films.length > 0 ? (
        <div className="bg-surface border border-brand-border rounded-xl overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-brand-border text-left">
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Film</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Genre</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Duration</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Price</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium">Status</th>
                <th className="px-6 py-4 text-xs uppercase tracking-wider text-brand-text-muted font-medium text-right">Actions</th>
              </tr>
            </thead>
            <tbody>
              {films.map((film: any) => (
                <tr key={film.id} className="border-b border-brand-border/50 hover:bg-surface-elevated transition-colors">
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-4">
                      <div className="relative w-12 h-16 rounded-md overflow-hidden border border-brand-border flex-shrink-0 bg-surface-elevated">
                        {film.poster_url ? (
                          <Image src={film.poster_url} alt={film.title} fill className="object-cover" unoptimized />
                        ) : (
                          <div className="w-full h-full flex items-center justify-center">
                            <Film size={18} className="text-brand-text-muted" />
                          </div>
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-brand-text">{film.title}</p>
                        <p className="text-brand-text-muted text-xs mt-0.5">{film.resolution || "HD"}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <span className="px-2 py-1 bg-gold/10 text-gold text-xs rounded-full border border-gold/20">
                      {film.genre || "—"}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-brand-text-secondary text-sm">
                    <div className="flex items-center gap-1.5">
                      <Clock size={14} className="text-brand-text-muted" />
                      {film.duration || "—"}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-brand-text text-sm font-medium">
                    KES {(film.price || 0).toLocaleString()}
                  </td>
                  <td className="px-6 py-4">
                    {film.is_published ? (
                      <span className="flex items-center gap-1.5 text-emerald-400 text-xs">
                        <Eye size={14} />
                        Published
                      </span>
                    ) : (
                      <span className="flex items-center gap-1.5 text-brand-text-muted text-xs">
                        <EyeOff size={14} />
                        Draft
                      </span>
                    )}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-end gap-2">
                      <Link
                        href={`/admin/films/${film.id}`}
                        className="p-2 text-brand-text-muted hover:text-gold hover:bg-gold/10 rounded-lg transition-colors"
                        title="Edit"
                      >
                        <Edit2 size={16} />
                      </Link>
                      <FilmDeleteButton filmId={film.id} filmTitle={film.title} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="bg-surface border border-brand-border rounded-xl p-16 text-center">
          <Film size={48} className="mx-auto text-brand-text-muted mb-4" />
          <h3 className="text-lg font-heading text-brand-text mb-2">No films yet</h3>
          <p className="text-brand-text-muted text-sm mb-6">
            Start by adding your first cinematic film.
          </p>
          <Link href="/admin/films/new" className="btn-primary inline-flex">
            <Plus size={18} />
            <span>Add Your First Film</span>
          </Link>
        </div>
      )}
    </div>
  );
}
