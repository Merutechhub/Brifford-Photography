"use client";

import { useState, useTransition } from "react";
import { Trash2 } from "lucide-react";

interface ClearStoreButtonProps {
  action: () => Promise<void>;
  count: number;
}

export default function ClearStoreButton({ action, count }: ClearStoreButtonProps) {
  const [showConfirm, setShowConfirm] = useState(false);
  const [isPending, startTransition] = useTransition();

  const handleClear = () => {
    startTransition(async () => {
      await action();
      setShowConfirm(false);
    });
  };

  if (showConfirm) {
    return (
      <div className="flex items-center gap-2">
        <span className="text-xs text-red-400">
          Delete all {count} product{count !== 1 ? "s" : ""}?
        </span>
        <button
          onClick={handleClear}
          disabled={isPending}
          className="px-3 py-1.5 text-xs font-medium bg-red-500/20 text-red-400 border border-red-500/30 rounded-lg hover:bg-red-500/30 transition-colors disabled:opacity-50"
        >
          {isPending ? "Clearing…" : "Yes, clear all"}
        </button>
        <button
          onClick={() => setShowConfirm(false)}
          disabled={isPending}
          className="px-3 py-1.5 text-xs font-medium text-brand-text-secondary border border-brand-border rounded-lg hover:text-brand-text transition-colors disabled:opacity-50"
        >
          Cancel
        </button>
      </div>
    );
  }

  return (
    <button
      onClick={() => setShowConfirm(true)}
      className="flex items-center gap-2 px-4 py-2 text-sm text-red-400 border border-red-500/20 rounded-lg hover:bg-red-500/10 hover:border-red-500/30 transition-colors"
    >
      <Trash2 size={16} />
      Clear Store
    </button>
  );
}
