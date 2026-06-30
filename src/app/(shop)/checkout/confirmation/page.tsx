import Link from "next/link";
import type { Metadata } from "next";
import { CheckCircle2, Package, ArrowRight } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";

export const metadata: Metadata = {
  title: "Commande confirmée",
  robots: { index: false, follow: false },
};

type OrderItem = { name: string; priceCents: number; quantity: number };

export default async function ConfirmationPage({
  searchParams,
}: {
  searchParams: Promise<{ ref?: string }>;
}) {
  const { ref } = await searchParams;
  const order = ref
    ? await prisma.order.findUnique({ where: { reference: ref } })
    : null;

  return (
    <div className="mx-auto max-w-2xl px-4 pb-24 pt-32 text-center sm:px-6 sm:pt-40">
      <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-full bg-brand-500/15">
        <CheckCircle2 className="h-11 w-11 text-brand-400" />
      </div>
      <h1 className="mt-6 font-display text-4xl font-bold text-white">
        Merci pour votre commande !
      </h1>
      <p className="mt-3 text-zinc-400">
        Votre commande a bien été enregistrée. Un email de
        confirmation (fictif) vous serait envoyé dans un vrai parcours.
      </p>

      {order ? (
        <div className="mt-10 rounded-3xl border border-white/10 bg-white/[0.02] p-6 text-left">
          <div className="flex items-center justify-between border-b border-white/10 pb-4">
            <div className="flex items-center gap-2 text-zinc-400">
              <Package className="h-5 w-5" />
              Référence
            </div>
            <span className="font-mono font-semibold text-white">
              {order.reference}
            </span>
          </div>

          <div className="space-y-3 py-4">
            {(order.items as OrderItem[]).map((item, i) => (
              <div key={i} className="flex justify-between text-sm">
                <span className="text-zinc-300">
                  {item.name}{" "}
                  <span className="text-zinc-500">×{item.quantity}</span>
                </span>
                <span className="text-white">
                  {formatPrice(
                    item.priceCents * item.quantity,
                    order.currency,
                  )}
                </span>
              </div>
            ))}
          </div>

          <div className="flex justify-between border-t border-white/10 pt-4 text-lg font-bold text-white">
            <span>Total</span>
            <span>{formatPrice(order.totalCents, order.currency)}</span>
          </div>

          <p className="mt-4 text-sm text-zinc-400">
            Livraison à : {order.fullName}, {order.address}, {order.postalCode}{" "}
            {order.city}, {order.country}
          </p>
        </div>
      ) : (
        <p className="mt-8 text-zinc-500">Référence de commande introuvable.</p>
      )}

      <Link
        href="/products"
        className="mt-10 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-7 py-3.5 font-semibold text-zinc-950 transition hover:bg-brand-400"
      >
        Continuer mes achats
        <ArrowRight className="h-5 w-5" />
      </Link>
    </div>
  );
}
