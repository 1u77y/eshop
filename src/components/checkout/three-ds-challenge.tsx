"use client";

import Link from "next/link";
import { motion } from "motion/react";
import { Loader2, Lock } from "lucide-react";
import { formatPrice } from "@/lib/utils";
import {
  DEMO_OTP_CODE,
  getBrandLabel,
  maskCardNumber,
  type PendingCheckout,
} from "@/lib/payment-demo";
import { getThreeDSTheme } from "@/lib/three-ds-theme";
import {
  CardBrandBadge,
  ThreeDSBrandLogo,
} from "@/components/checkout/three-ds-brand-logos";

type ThreeDSChallengeProps = {
  pending: PendingCheckout;
  otp: string;
  error: string | null;
  submitting: boolean;
  onOtpChange: (value: string) => void;
  onSubmit: (e: React.FormEvent) => void;
};

export function ThreeDSChallenge({
  pending,
  otp,
  error,
  submitting,
  onOtpChange,
  onSubmit,
}: ThreeDSChallengeProps) {
  const theme = getThreeDSTheme(pending.cardBrand);
  const darkHeader =
    pending.cardBrand === "mastercard" || pending.cardBrand === "amex";
  const headerTextClass = darkHeader ? "text-white" : "text-[#1a1f71]";
  const headerSubClass = darkHeader ? "text-white/80" : "text-[#5a6278]";

  return (
    <div
      className={`fixed inset-0 z-50 overflow-y-auto ${theme.pageBg} font-sans`}
    >
      <div className="flex min-h-full items-start justify-center px-4 py-8 sm:items-center sm:py-12">
        <div
          className={`w-full max-w-md overflow-hidden rounded-sm border border-[#c8cdd6] shadow-[0_8px_30px_rgba(0,0,0,0.12)] ${theme.cardBg}`}
        >
          {/* En-tête marque */}
          <div className={`px-5 py-4 ${theme.headerBg} ${theme.headerBorder}`}>
            <div className="flex items-center justify-between gap-3">
              <ThreeDSBrandLogo brand={pending.cardBrand} />
              <CardBrandBadge brand={pending.cardBrand} />
            </div>
            <h1
              className={`mt-3 font-[Arial,Helvetica,sans-serif] text-base font-semibold ${headerTextClass}`}
            >
              {theme.title}
            </h1>
            <p className={`mt-1 text-xs leading-relaxed ${headerSubClass}`}>
              {theme.subtitle}
            </p>
          </div>

          {/* Corps */}
          <div className="px-5 py-5 text-[#2d3340]">
            <div className="rounded border border-[#d9dde5] bg-[#f8f9fb] p-4 text-xs">
              <div className="flex justify-between gap-4">
                <span className="text-[#6b7280]">{theme.merchantLabel}</span>
                <span className="text-right font-medium text-[#1f2937]">
                  E-Shop
                </span>
              </div>
              <div className="mt-2 flex justify-between gap-4">
                <span className="text-[#6b7280]">Montant</span>
                <span className="font-semibold text-[#1f2937]">
                  {formatPrice(pending.amountCents, pending.currency)}
                </span>
              </div>
              <div className="mt-2 flex justify-between gap-4">
                <span className="text-[#6b7280]">Carte {getBrandLabel(pending.cardBrand)}</span>
                <span className="font-mono text-[#1f2937]">
                  {maskCardNumber(`0000${pending.cardLast4}`)}
                </span>
              </div>
              <div className="mt-2 flex justify-between gap-4">
                <span className="text-[#6b7280]">Date</span>
                <span className="text-[#1f2937]">
                  {new Date().toLocaleDateString("fr-FR", {
                    day: "2-digit",
                    month: "2-digit",
                    year: "numeric",
                    hour: "2-digit",
                    minute: "2-digit",
                  })}
                </span>
              </div>
            </div>

            <form onSubmit={onSubmit} className="mt-5">
              <label
                htmlFor="otp"
                className="block text-xs font-semibold text-[#374151]"
              >
                {theme.otpLabel}
              </label>
              <p className="mt-1 text-[11px] leading-relaxed text-[#6b7280]">
                {theme.otpHint}
              </p>
              <input
                id="otp"
                inputMode="numeric"
                autoComplete="one-time-code"
                placeholder="• • • • • •"
                maxLength={6}
                value={otp}
                onChange={(e) =>
                  onOtpChange(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                className={`mt-3 w-full rounded border border-[#c8cdd6] bg-white px-4 py-3 text-center font-mono text-xl tracking-[0.4em] text-[#1f2937] outline-none ring-0 placeholder:text-[#b0b8c4] ${theme.inputFocusClass}`}
              />

              {error && (
                <p className="mt-3 rounded border border-[#f5c2c7] bg-[#f8d7da] px-3 py-2 text-xs text-[#842029]">
                  {error}
                </p>
              )}

              <motion.button
                whileTap={{ scale: 0.99 }}
                type="submit"
                disabled={submitting || otp.length !== 6}
                className={`mt-4 flex w-full items-center justify-center gap-2 rounded px-4 py-3 text-sm font-semibold transition disabled:cursor-not-allowed disabled:opacity-50 ${theme.buttonClass}`}
              >
                {submitting ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />
                    Vérification en cours…
                  </>
                ) : (
                  <>
                    <Lock className="h-4 w-4" />
                    Soumettre
                  </>
                )}
              </motion.button>
            </form>

            <Link
              href="/checkout"
              className={`mt-4 block text-center text-xs underline-offset-2 hover:underline ${theme.cancelClass}`}
            >
              Annuler l&apos;authentification
            </Link>
          </div>

          {/* Pied de page marque */}
          <div className="border-t border-[#e5e7eb] bg-[#f8f9fb] px-5 py-3">
            <p className="text-center text-[10px] leading-relaxed text-[#6b7280]">
              {theme.footerText}
            </p>
            <p className="mt-1 text-center text-[10px] text-[#9ca3af]">
              Ne communiquez jamais votre code à un tiers.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}

export { DEMO_OTP_CODE };
