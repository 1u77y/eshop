"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, Trash2, ShoppingBag, ArrowRight } from "lucide-react";
import { useCart, selectSubtotal } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";

export default function CartPage() {
  const { items, updateQty, removeItem } = useCart();
  const subtotal = useCart(selectSubtotal);
  const currency = items[0]?.currency ?? "EUR";

  if (items.length === 0) {
    return (
      <div className="mx-auto flex max-w-7xl flex-col items-center justify-center px-4 pb-24 pt-40 text-center sm:px-6">
        <div className="flex h-20 w-20 items-center justify-center rounded-full bg-white/5">
          <ShoppingBag className="h-9 w-9 text-zinc-500" />
        </div>
        <h1 className="mt-6 font-display text-3xl font-bold text-white">
          Votre panier est vide
        </h1>
        <p className="mt-2 text-zinc-400">
          Parcourez la boutique et trouvez votre prochain compagnon de cuisine.
        </p>
        <Link
          href="/products"
          className="mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-7 py-3.5 font-semibold text-zinc-950 transition hover:bg-brand-400"
        >
          Découvrir la boutique
          <ArrowRight className="h-5 w-5" />
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
      <h1 className="font-display text-4xl font-bold text-white sm:text-5xl">
        Votre panier
      </h1>

      <div className="mt-12 grid gap-12 lg:grid-cols-3">
        <div className="space-y-4 lg:col-span-2">
          <AnimatePresence initial={false}>
            {items.map((item) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: 40 }}
                className="flex gap-5 rounded-3xl border border-white/10 bg-white/[0.02] p-4"
              >
                <Link
                  href={`/products/${item.slug}`}
                  className="relative h-28 w-28 shrink-0 overflow-hidden rounded-2xl bg-white/5"
                >
                  <Image
                    src={item.image}
                    alt={item.name}
                    fill
                    sizes="112px"
                    className="object-cover"
                  />
                </Link>
                <div className="flex flex-1 flex-col">
                  <div className="flex items-start justify-between gap-4">
                    <Link
                      href={`/products/${item.slug}`}
                      className="font-display text-lg font-semibold text-white hover:text-brand-300"
                    >
                      {item.name}
                    </Link>
                    <button
                      onClick={() => removeItem(item.id)}
                      className="text-zinc-500 transition hover:text-red-400"
                      aria-label="Retirer"
                    >
                      <Trash2 className="h-5 w-5" />
                    </button>
                  </div>
                  <p className="mt-1 text-brand-400">
                    {formatPrice(item.priceCents, item.currency)}
                  </p>

                  <div className="mt-auto flex items-center justify-between">
                    <div className="flex items-center gap-1 rounded-lg border border-white/10">
                      <button
                        onClick={() => updateQty(item.id, item.quantity - 1)}
                        className="flex h-9 w-9 items-center justify-center text-zinc-300 transition hover:text-white"
                        aria-label="Diminuer"
                      >
                        <Minus className="h-4 w-4" />
                      </button>
                      <span className="w-8 text-center text-white">
                        {item.quantity}
                      </span>
                      <button
                        onClick={() => updateQty(item.id, item.quantity + 1)}
                        className="flex h-9 w-9 items-center justify-center text-zinc-300 transition hover:text-white"
                        aria-label="Augmenter"
                      >
                        <Plus className="h-4 w-4" />
                      </button>
                    </div>
                    <span className="font-semibold text-white">
                      {formatPrice(item.priceCents * item.quantity, item.currency)}
                    </span>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>

        {/* Summary */}
        <div className="h-fit rounded-3xl border border-white/10 bg-white/[0.02] p-6 lg:sticky lg:top-28">
          <h2 className="font-display text-xl font-semibold text-white">
            Récapitulatif
          </h2>
          <div className="mt-6 space-y-3 text-sm">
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
            <div className="my-3 border-t border-white/10" />
            <div className="flex justify-between text-lg font-bold text-white">
              <span>Total</span>
              <span>{formatPrice(subtotal, currency)}</span>
            </div>
          </div>
          <Link
            href="/checkout"
            className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-brand-500 py-3.5 font-semibold text-zinc-950 transition hover:bg-brand-400"
          >
            Passer la commande
            <ArrowRight className="h-5 w-5" />
          </Link>
          <Link
            href="/products"
            className="mt-3 block text-center text-sm text-zinc-400 transition hover:text-white"
          >
            Continuer mes achats
          </Link>
        </div>
      </div>
    </div>
  );
}
