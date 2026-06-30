"use client";

import { useEffect, useRef, useState } from "react";
import { Loader2, ShieldCheck } from "lucide-react";

const STEPS = [
  "Vérification des informations bancaires…",
  "Connexion sécurisée à l'émetteur…",
  "Traitement du paiement…",
];

export function PaymentLoader({
  visible,
  onComplete,
  durationMs = 2400,
}: {
  visible: boolean;
  onComplete: () => void;
  durationMs?: number;
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const onCompleteRef = useRef(onComplete);
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!visible) {
      setStepIndex(0);
      return;
    }

    const stepInterval = window.setInterval(() => {
      setStepIndex((i) => Math.min(i + 1, STEPS.length - 1));
    }, durationMs / STEPS.length);

    const doneTimer = window.setTimeout(() => onCompleteRef.current(), durationMs);

    return () => {
      window.clearInterval(stepInterval);
      window.clearTimeout(doneTimer);
    };
  }, [visible, durationMs]);

  if (!visible) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 px-4 backdrop-blur-sm">
      <div
        role="status"
        aria-live="polite"
        className="w-full max-w-md rounded-3xl border border-white/10 bg-zinc-950 p-8 text-center shadow-2xl"
      >
        <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-brand-500/15">
          <Loader2 className="h-8 w-8 animate-spin text-brand-400" />
        </div>
        <h2 className="mt-5 font-display text-xl font-semibold text-white">
          Paiement en cours
        </h2>
        <p className="mt-2 text-sm text-zinc-400">{STEPS[stepIndex]}</p>
        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-zinc-500">
          <ShieldCheck className="h-4 w-4 text-brand-400" />
          Connexion chiffrée SSL
        </div>
        <div className="mt-6 h-1.5 overflow-hidden rounded-full bg-white/10">
          <div
            className="h-full rounded-full bg-brand-500 transition-all duration-500 ease-out"
            style={{
              width: `${((stepIndex + 1) / STEPS.length) * 100}%`,
            }}
          />
        </div>
      </div>
    </div>
  );
}
