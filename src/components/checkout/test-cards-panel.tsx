"use client";

import { useState } from "react";
import { ChevronDown, Copy, Check } from "lucide-react";
import { DEMO_TEST_CARDS } from "@/lib/payment-demo";

export function TestCardsPanel({
  onApply,
}: {
  onApply: (card: (typeof DEMO_TEST_CARDS)[number]) => void;
}) {
  const [open, setOpen] = useState(false);
  const [copied, setCopied] = useState<string | null>(null);

  async function copy(text: string, id: string) {
    await navigator.clipboard.writeText(text);
    setCopied(id);
    window.setTimeout(() => setCopied(null), 1500);
  }

  return (
    <section className="hidden rounded-3xl border border-dashed border-brand-500/30 bg-brand-500/[0.04] p-6">
      <button
        type="button"
        onClick={() => setOpen((v) => !v)}
        className="flex w-full items-center justify-between text-left"
      >
        <div>
          <h2 className="font-display text-lg font-semibold text-brand-300">
            Cartes de test
          </h2>
          <p className="mt-1 text-sm text-zinc-400">
            Utilisez ces numéros pour simuler un paiement avec ou sans VBV.
          </p>
        </div>
        <ChevronDown
          className={`h-5 w-5 shrink-0 text-zinc-400 transition ${open ? "rotate-180" : ""}`}
        />
      </button>

      {open && (
        <div className="mt-5 space-y-3">
          {DEMO_TEST_CARDS.map((card) => {
            const id = card.number.replace(/\s/g, "");
            return (
              <div
                key={id}
                className="rounded-2xl border border-white/10 bg-black/20 p-4"
              >
                <div className="flex flex-wrap items-start justify-between gap-3">
                  <div>
                    <p className="font-medium text-white">{card.label}</p>
                    <p className="mt-1 font-mono text-sm text-zinc-300">
                      {card.number}
                    </p>
                    <p className="mt-1 text-xs text-zinc-500">
                      Exp. {card.expiry} · CVC {card.cvc}
                      {card.vbv ? ` · OTP ${card.otp}` : " · Sans 3D Secure"}
                    </p>
                  </div>
                  <div className="flex gap-2">
                    <button
                      type="button"
                      onClick={() => copy(card.number, id)}
                      className="inline-flex items-center gap-1 rounded-lg border border-white/10 px-2.5 py-1.5 text-xs text-zinc-300 hover:bg-white/5"
                    >
                      {copied === id ? (
                        <Check className="h-3.5 w-3.5 text-brand-400" />
                      ) : (
                        <Copy className="h-3.5 w-3.5" />
                      )}
                      Copier
                    </button>
                    <button
                      type="button"
                      onClick={() => onApply(card)}
                      className="rounded-lg bg-brand-500/20 px-2.5 py-1.5 text-xs font-medium text-brand-300 hover:bg-brand-500/30"
                    >
                      Remplir
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
          <p className="text-xs text-zinc-500">
            Code OTP valide pour toutes les cartes VBV :{" "}
            <span className="font-mono text-zinc-400">123456</span>
          </p>
        </div>
      )}
    </section>
  );
}
