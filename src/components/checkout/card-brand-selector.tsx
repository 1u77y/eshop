"use client";

import type { CardBrandChoice } from "@/lib/payment-demo";

const OPTIONS: { id: CardBrandChoice; label: string; hint: string }[] = [
  { id: "auto", label: "Auto", hint: "Détection automatique" },
  { id: "visa", label: "Visa", hint: "Commence par 4" },
  { id: "mastercard", label: "Mastercard", hint: "51–55 ou 22–27" },
  { id: "amex", label: "Amex", hint: "34 ou 37" },
];

export function CardBrandSelector({
  value,
  onChange,
  detected,
}: {
  value: CardBrandChoice;
  onChange: (brand: CardBrandChoice) => void;
  detected: string;
}) {
  return (
    <div>
      <label className="text-sm text-zinc-400">Type de carte</label>
      <div className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4">
        {OPTIONS.map((option) => {
          const selected = value === option.id;
          return (
            <button
              key={option.id}
              type="button"
              onClick={() => onChange(option.id)}
              className={`rounded-xl border px-3 py-3 text-left transition ${
                selected
                  ? "border-brand-500/60 bg-brand-500/10 text-white"
                  : "border-white/10 bg-white/[0.03] text-zinc-300 hover:border-white/20"
              }`}
            >
              <span className="block text-sm font-semibold">{option.label}</span>
              <span className="mt-0.5 block text-[11px] text-zinc-500">
                {option.hint}
              </span>
            </button>
          );
        })}
      </div>
      {value === "auto" && detected !== "Carte" && (
        <p className="mt-2 text-xs text-brand-400">
          Détecté : {detected}
        </p>
      )}
    </div>
  );
}
