"use client";

import { Trash2 } from "lucide-react";
import { deleteFilm } from "@/actions/films";
import { useRouter } from "next/navigation";
import { useState } from "react";

export default function FilmDeleteButton({
  filmId,
  filmTitle,
}: {
  filmId: string;
  filmTitle: string;
}) {
  const router = useRouter();
  const [deleting, setDeleting] = useState(false);

  const handleDelete = async () => {
    if (!confirm(`Delete "${filmTitle}"? This cannot be undone.`)) return;
    setDeleting(true);
    const result = await deleteFilm(filmId);
    if (result.error) {
      alert(result.error);
      setDeleting(false);
    } else {
      router.refresh();
    }
  };

  return (
    <button
      onClick={handleDelete}
      disabled={deleting}
      className="p-2 text-brand-text-muted hover:text-red-400 hover:bg-red-400/10 rounded-lg transition-colors disabled:opacity-50"
      title="Delete"
    >
      <Trash2 size={16} />
    </button>
  );
}
