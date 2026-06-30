"use client";

import { useCallback, useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { Loader2, Shield } from "lucide-react";
import { useCart } from "@/lib/cart-store";
import { createDemoOrder } from "../actions";
import { PaymentLoader } from "@/components/checkout/payment-loader";
import {
  ThreeDSChallenge,
  DEMO_OTP_CODE,
} from "@/components/checkout/three-ds-challenge";
import {
  clearPendingCheckout,
  loadPendingCheckout,
  type PendingCheckout,
} from "@/lib/payment-demo";

export default function ThreeDSPage() {
  const router = useRouter();
  const { clear } = useCart();
  const [pending, setPending] = useState<PendingCheckout | null | undefined>(
    undefined,
  );
  const [otp, setOtp] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);
  const [showLoader, setShowLoader] = useState(false);

  useEffect(() => {
    setPending(loadPendingCheckout());
  }, []);

  const finalizeOrder = useCallback(async () => {
    if (!pending) return;

    const result = await createDemoOrder(pending.shipping, pending.items);
    clearPendingCheckout();

    if (!result.ok) {
      setError(result.error);
      setSubmitting(false);
      setShowLoader(false);
      return;
    }

    clear();
    router.push(`/checkout/confirmation?ref=${result.reference}`);
  }, [pending, clear, router]);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);

    if (otp.replace(/\D/g, "").length !== 6) {
      setError("Veuillez saisir le code à 6 chiffres reçu par SMS.");
      return;
    }

    if (otp !== DEMO_OTP_CODE) {
      setError(
        "Code incorrect. Vérifiez le SMS reçu de votre banque et réessayez.",
      );
      return;
    }

    setSubmitting(true);
    setShowLoader(true);
  }

  if (pending === undefined) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#eceef2]">
        <Loader2 className="h-8 w-8 animate-spin text-[#1a1f71]" />
      </div>
    );
  }

  if (pending === null) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#eceef2] px-4">
        <div className="w-full max-w-md rounded-sm border border-[#c8cdd6] bg-white p-8 text-center shadow-lg">
          <Shield className="mx-auto h-12 w-12 text-[#9ca3af]" />
          <h1 className="mt-4 text-lg font-semibold text-[#1f2937]">
            Session expirée
          </h1>
          <p className="mt-2 text-sm text-[#6b7280]">
            L&apos;authentification n&apos;est plus valide. Reprenez votre
            paiement.
          </p>
          <Link
            href="/checkout"
            className="mt-6 inline-block rounded bg-[#1a1f71] px-6 py-2.5 text-sm font-semibold text-white hover:bg-[#141854]"
          >
            Retour au paiement
          </Link>
        </div>
      </div>
    );
  }

  return (
    <>
      <PaymentLoader
        visible={showLoader}
        onComplete={finalizeOrder}
        durationMs={2200}
      />

      <ThreeDSChallenge
        pending={pending}
        otp={otp}
        error={error}
        submitting={submitting}
        onOtpChange={setOtp}
        onSubmit={handleSubmit}
      />
    </>
  );
}
