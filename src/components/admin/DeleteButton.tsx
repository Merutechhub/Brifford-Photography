"use client";

import { Trash2 } from "lucide-react";

interface DeleteButtonProps {
  id: string;
  itemName: string;
}

export default function DeleteButton({ id, itemName }: DeleteButtonProps) {
  return (
    <button
      type="submit"
      className="p-2 text-brand-text-secondary hover:text-red-400 hover:bg-red-500/10 rounded-lg transition-colors"
      title="Delete"
      onClick={(e) => {
        if (!confirm(`Are you sure you want to delete "${itemName}"?`)) {
          e.preventDefault();
        }
      }}
    >
      <Trash2 size={18} />
    </button>
  );
}
