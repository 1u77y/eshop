"use client";

import { useState, useTransition } from "react";
import { Loader2, Trash2 } from "lucide-react";
import { deleteProduct } from "@/app/dashboard/actions";

export function DeleteProductButton({ id }: { id: string }) {
  const [confirming, setConfirming] = useState(false);
  const [isPending, startTransition] = useTransition();

  if (confirming) {
    return (
      <span className="flex items-center gap-2 text-sm">
        <button
          onClick={() => startTransition(() => deleteProduct(id))}
          disabled={isPending}
          className="rounded-lg bg-red-500/15 px-3 py-1.5 font-medium text-red-300 transition hover:bg-red-500/25"
        >
          {isPending ? (
            <Loader2 className="h-4 w-4 animate-spin" />
          ) : (
            "Confirmer"
          )}
        </button>
        <button
          onClick={() => setConfirming(false)}
          className="text-zinc-500 hover:text-white"
        >
          Annuler
        </button>
      </span>
    );
  }

  return (
    <button
      onClick={() => setConfirming(true)}
      aria-label="Supprimer"
      className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-500 transition hover:bg-red-500/10 hover:text-red-400"
    >
      <Trash2 className="h-4 w-4" />
    </button>
  );
}
