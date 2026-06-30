"use client";

import { useCallback, useState } from "react";
import { useRouter } from "next/navigation";
import Link from "next/link";
import { motion } from "motion/react";
import { Loader2, Lock, CreditCard, ShieldCheck, ShieldOff } from "lucide-react";
import { useCart, selectSubtotal } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";
import { createDemoOrder, type ShippingInput } from "./actions";
import { CardBrandSelector } from "@/components/checkout/card-brand-selector";
import { PaymentLoader } from "@/components/checkout/payment-loader";
import { TestCardsPanel } from "@/components/checkout/test-cards-panel";
import {
  type CardBrandChoice,
  type DemoCard,
  detectCardBrand,
  formatCardNumber,
  getBrandLabel,
  normalizeCardNumber,
  requiresVbvAuthentication,
  resolveCardBrand,
  savePendingCheckout,
  validateCardNumber,
  validateCvc,
  validateExpiry,
} from "@/lib/payment-demo";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, clear } = useCart();
  const subtotal = useCart(selectSubtotal);
  const currency = items[0]?.currency ?? "EUR";

  const [brandChoice, setBrandChoice] = useState<CardBrandChoice>("auto");
  const [cardNumber, setCardNumber] = useState("");
  const [expiry, setExpiry] = useState("");
  const [cvc, setCvc] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [showLoader, setShowLoader] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [pendingShipping, setPendingShipping] = useState<ShippingInput | null>(
    null,
  );
  const [pendingVbv, setPendingVbv] = useState(false);

  const resolvedBrand = resolveCardBrand(cardNumber, brandChoice);
  const detectedLabel = getBrandLabel(detectCardBrand(cardNumber));
  const isVbv = cardNumber.replace(/\D/g, "").length >= 13
    ? requiresVbvAuthentication(cardNumber)
    : null;

  function applyTestCard(card: DemoCard) {
    setBrandChoice(card.brand);
    setCardNumber(card.number);
    setExpiry(card.expiry);
    setCvc(card.cvc);
    setError(null);
  }

  function handleExpiryChange(value: string) {
    const digits = value.replace(/\D/g, "").slice(0, 4);
    if (digits.length <= 2) {
      setExpiry(digits);
      return;
    }
    setExpiry(`${digits.slice(0, 2)}/${digits.slice(2)}`);
  }

  async function completeOrder(shipping: ShippingInput) {
    const payload = items.map((i) => ({ id: i.id, quantity: i.quantity }));
    const result = await createDemoOrder(shipping, payload);

    if (!result.ok) {
      setError(result.error);
      setSubmitting(false);
      setShowLoader(false);
      return;
    }

    clear();
    router.push(`/checkout/confirmation?ref=${result.reference}`);
  }

  const onLoaderComplete = useCallback(async () => {
    if (!pendingShipping) return;

    if (pendingVbv) {
      const n = normalizeCardNumber(cardNumber);
      savePendingCheckout({
        shipping: pendingShipping,
        items: items.map((i) => ({ id: i.id, quantity: i.quantity })),
        cardBrand: resolvedBrand,
        cardLast4: n.slice(-4),
        amountCents: subtotal,
        currency,
      });
      router.push("/checkout/3ds");
      return;
    }

    await completeOrder(pendingShipping);
  }, [
    pendingShipping,
    pendingVbv,
    cardNumber,
    items,
    resolvedBrand,
    subtotal,
    currency,
    router,
  ]);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError(null);

    const formData = new FormData(e.currentTarget);
    const shipping: ShippingInput = {
      email: String(formData.get("email") ?? ""),
      fullName: String(formData.get("fullName") ?? ""),
      address: String(formData.get("address") ?? ""),
      city: String(formData.get("city") ?? ""),
      postalCode: String(formData.get("postalCode") ?? ""),
      country: String(formData.get("country") ?? ""),
    };

    const brand = resolveCardBrand(cardNumber, brandChoice);

    const detected = detectCardBrand(cardNumber);
    if (
      brandChoice !== "auto" &&
      detected !== "unknown" &&
      detected !== brand
    ) {
      setError(
        `Le numéro saisi ne correspond pas au type ${getBrandLabel(brand)} sélectionné.`,
      );
      return;
    }

    if (!validateCardNumber(cardNumber, brand)) {
      setError("Numéro de carte invalide. Vérifiez le numéro saisi.");
      return;
    }

    if (!validateExpiry(expiry)) {
      setError("Date d'expiration invalide (format MM/AA, date future).");
      return;
    }

    if (!validateCvc(cvc, brand)) {
      setError(
        brand === "amex"
          ? "Le CVC American Express doit contenir 4 chiffres."
          : "Le CVC doit contenir 3 chiffres.",
      );
      return;
    }

    const vbv = requiresVbvAuthentication(cardNumber);
    setPendingShipping(shipping);
    setPendingVbv(vbv);
    setSubmitting(true);
    setShowLoader(true);
  }

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-2xl px-4 pb-24 pt-40 text-center sm:px-6">
        <h1 className="font-display text-3xl font-bold text-white">
          Aucun article à régler
        </h1>
        <p className="mt-2 text-zinc-400">
          Ajoutez des produits à votre panier avant de passer commande.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-block rounded-xl bg-brand-500 px-7 py-3.5 font-semibold text-zinc-950 transition hover:bg-brand-400"
        >
          Aller à la boutique
        </Link>
      </div>
    );
  }

  return (
    <>
      <PaymentLoader visible={showLoader} onComplete={onLoaderComplete} />

      <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
        <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
          Paiement
        </h1>

        <form
          onSubmit={handleSubmit}
          className="mt-10 grid gap-12 lg:grid-cols-3"
        >
          <div className="space-y-8 lg:col-span-2">
            <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="font-display text-xl font-semibold text-white">
                Livraison
              </h2>
              <div className="mt-5 grid gap-4 sm:grid-cols-2">
                <Field name="email" type="email" label="Email" full required />
                <Field name="fullName" label="Nom complet" full required />
                <Field name="address" label="Adresse" full required />
                <Field name="city" label="Ville" required />
                <Field name="postalCode" label="Code postal" required />
                <Field
                  name="country"
                  label="Pays"
                  defaultValue="France"
                  required
                />
              </div>
            </section>

            <section className="rounded-3xl border border-white/10 bg-white/[0.02] p-6">
              <h2 className="flex items-center gap-2 font-display text-xl font-semibold text-white">
                <CreditCard className="h-5 w-5 text-brand-400" />
                Carte bancaire
              </h2>

              <div className="mt-5 space-y-5">
                <CardBrandSelector
                  value={brandChoice}
                  onChange={setBrandChoice}
                  detected={detectedLabel}
                />

                <div>
                  <label className="text-sm text-zinc-400">Numéro de carte</label>
                  <div className="relative mt-1.5">
                    <input
                      inputMode="numeric"
                      autoComplete="off"
                      placeholder="4242 4242 4242 4242"
                      required
                      value={cardNumber}
                      onChange={(e) =>
                        setCardNumber(
                          formatCardNumber(e.target.value, resolvedBrand),
                        )
                      }
                      className="w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 pr-28 text-white placeholder:text-zinc-600 outline-none focus:border-brand-500/50"
                    />
                    <span className="absolute right-4 top-1/2 -translate-y-1/2 text-sm font-medium text-zinc-400">
                      {cardNumber ? getBrandLabel(resolvedBrand) : ""}
                    </span>
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="text-sm text-zinc-400">Expiration</label>
                    <input
                      placeholder="MM/AA"
                      autoComplete="off"
                      required
                      value={expiry}
                      onChange={(e) => handleExpiryChange(e.target.value)}
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-600 outline-none focus:border-brand-500/50"
                    />
                  </div>
                  <div>
                    <label className="text-sm text-zinc-400">CVC</label>
                    <input
                      placeholder={resolvedBrand === "amex" ? "1234" : "123"}
                      autoComplete="off"
                      required
                      inputMode="numeric"
                      maxLength={resolvedBrand === "amex" ? 4 : 3}
                      value={cvc}
                      onChange={(e) =>
                        setCvc(
                          e.target.value
                            .replace(/\D/g, "")
                            .slice(0, resolvedBrand === "amex" ? 4 : 3),
                        )
                      }
                      className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-600 outline-none focus:border-brand-500/50"
                    />
                  </div>
                </div>

                {isVbv !== null && (
                  <div
                    className={`flex items-center gap-2 rounded-xl px-4 py-3 text-sm ${
                      isVbv
                        ? "border border-blue-500/30 bg-blue-500/10 text-blue-200"
                        : "border border-white/10 bg-white/[0.03] text-zinc-400"
                    }`}
                  >
                    {isVbv ? (
                      <>
                        <ShieldCheck className="h-4 w-4 shrink-0" />
                        Carte VBV / 3D Secure — un code OTP vous sera demandé
                      </>
                    ) : (
                      <>
                        <ShieldOff className="h-4 w-4 shrink-0" />
                        Carte non VBV — paiement direct après vérification
                      </>
                    )}
                  </div>
                )}

                <p className="text-xs text-zinc-500">
                  Simulation front-end uniquement · aucune donnée bancaire
                  n&apos;est transmise au serveur.
                </p>
              </div>
            </section>

            <TestCardsPanel onApply={applyTestCard} />
          </div>

          <div className="h-fit rounded-3xl border border-white/10 bg-white/[0.02] p-6 lg:sticky lg:top-28">
            <h2 className="font-display text-xl font-semibold text-white">
              Votre commande
            </h2>
            <div className="mt-5 space-y-3">
              {items.map((item) => (
                <div
                  key={item.id}
                  className="flex items-center justify-between text-sm"
                >
                  <span className="text-zinc-300">
                    {item.name}{" "}
                    <span className="text-zinc-500">×{item.quantity}</span>
                  </span>
                  <span className="text-white">
                    {formatPrice(item.priceCents * item.quantity, item.currency)}
                  </span>
                </div>
              ))}
            </div>
            <div className="my-4 border-t border-white/10" />
            <div className="space-y-2 text-sm">
              <div className="flex justify-between text-zinc-400">
                <span>Sous-total</span>
                <span className="text-white">
                  {formatPrice(subtotal, currency)}
                </span>
              </div>
              <div className="flex justify-between text-zinc-400">
                <span>Livraison</span>
                <span className="text-brand-400">Offerte</span>
              </div>
            </div>
            <div className="my-4 border-t border-white/10" />
            <div className="flex justify-between text-lg font-bold text-white">
              <span>Total</span>
              <span>{formatPrice(subtotal, currency)}</span>
            </div>

            {error && (
              <p className="mt-4 rounded-lg bg-red-500/10 px-4 py-3 text-sm text-red-300">
                {error}
              </p>
            )}

            <motion.button
              whileTap={{ scale: 0.98 }}
              type="submit"
              disabled={submitting}
              className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 py-3.5 font-semibold text-zinc-950 transition hover:bg-brand-400 disabled:opacity-60"
            >
              {submitting ? (
                <>
                  <Loader2 className="h-5 w-5 animate-spin" />
                  Traitement…
                </>
              ) : (
                <>
                  <Lock className="h-5 w-5" />
                  Valider la commande
                </>
              )}
            </motion.button>
            <p className="mt-3 text-center text-xs text-zinc-500">
              Aucun débit ne sera effectué
            </p>
          </div>
        </form>
      </div>
    </>
  );
}

function Field({
  name,
  label,
  type = "text",
  full = false,
  required = false,
  defaultValue,
}: {
  name: string;
  label: string;
  type?: string;
  full?: boolean;
  required?: boolean;
  defaultValue?: string;
}) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="text-sm text-zinc-400">
        {label}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        defaultValue={defaultValue}
        className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-white placeholder:text-zinc-600 outline-none focus:border-brand-500/50"
      />
    </div>
  );
}
