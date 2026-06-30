"use client";

import Link from "next/link";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, ShoppingBag, Trash2, X } from "lucide-react";
import { useCart, selectSubtotal } from "@/lib/cart-store";
import { formatPrice } from "@/lib/utils";

export function CartDrawer() {
  const { items, isOpen, close, updateQty, removeItem } = useCart();
  const subtotal = useCart(selectSubtotal);
  const currency = items[0]?.currency ?? "EUR";

  return (
    <AnimatePresence>
      {isOpen && (
        <>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={close}
            className="fixed inset-0 z-[60] bg-black/60 backdrop-blur-sm"
          />
          <motion.aside
            initial={{ x: "100%" }}
            animate={{ x: 0 }}
            exit={{ x: "100%" }}
            transition={{ type: "spring", damping: 30, stiffness: 300 }}
            className="fixed right-0 top-0 z-[70] flex h-full w-full max-w-md flex-col border-l border-white/10 bg-zinc-950"
          >
            <div className="flex items-center justify-between border-b border-white/10 p-5">
              <h2 className="flex items-center gap-2 text-lg font-semibold text-white">
                <ShoppingBag className="h-5 w-5 text-brand-400" />
                Votre panier
              </h2>
              <button
                onClick={close}
                aria-label="Fermer"
                className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-white"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            {items.length === 0 ? (
              <div className="flex flex-1 flex-col items-center justify-center gap-4 p-8 text-center">
                <div className="flex h-16 w-16 items-center justify-center rounded-full bg-white/5">
                  <ShoppingBag className="h-7 w-7 text-zinc-500" />
                </div>
                <p className="text-zinc-400">Votre panier est vide.</p>
                <button
                  onClick={close}
                  className="rounded-xl bg-brand-500 px-5 py-2.5 text-sm font-semibold text-zinc-950 transition hover:bg-brand-400"
                >
                  Découvrir la boutique
                </button>
              </div>
            ) : (
              <>
                <div className="flex-1 space-y-4 overflow-y-auto p-5">
                  <AnimatePresence initial={false}>
                    {items.map((item) => (
                      <motion.div
                        key={item.id}
                        layout
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: "auto" }}
                        exit={{ opacity: 0, x: 40 }}
                        className="flex gap-4 rounded-2xl border border-white/10 bg-white/[0.02] p-3"
                      >
                        <div className="relative h-20 w-20 shrink-0 overflow-hidden rounded-xl bg-white/5">
                          <Image
                            src={item.image}
                            alt={item.name}
                            fill
                            sizes="80px"
                            className="object-cover"
                          />
                        </div>
                        <div className="flex flex-1 flex-col">
                          <div className="flex items-start justify-between gap-2">
                            <p className="text-sm font-medium text-white">
                              {item.name}
                            </p>
                            <button
                              onClick={() => removeItem(item.id)}
                              aria-label="Retirer"
                              className="text-zinc-500 transition hover:text-red-400"
                            >
                              <Trash2 className="h-4 w-4" />
                            </button>
                          </div>
                          <p className="mt-0.5 text-sm text-brand-400">
                            {formatPrice(item.priceCents, item.currency)}
                          </p>
                          <div className="mt-auto flex items-center gap-1 self-start rounded-lg border border-white/10">
                            <button
                              onClick={() => updateQty(item.id, item.quantity - 1)}
                              className="flex h-7 w-7 items-center justify-center text-zinc-300 transition hover:text-white"
                              aria-label="Diminuer"
                            >
                              <Minus className="h-3.5 w-3.5" />
                            </button>
                            <span className="w-6 text-center text-sm text-white">
                              {item.quantity}
                            </span>
                            <button
                              onClick={() => updateQty(item.id, item.quantity + 1)}
                              className="flex h-7 w-7 items-center justify-center text-zinc-300 transition hover:text-white"
                              aria-label="Augmenter"
                            >
                              <Plus className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      </motion.div>
                    ))}
                  </AnimatePresence>
                </div>

                <div className="border-t border-white/10 p-5">
                  <div className="mb-4 flex items-center justify-between">
                    <span className="text-zinc-400">Sous-total</span>
                    <span className="text-xl font-bold text-white">
                      {formatPrice(subtotal, currency)}
                    </span>
                  </div>
                  <Link
                    href="/checkout"
                    onClick={close}
                    className="block w-full rounded-xl bg-brand-500 py-3.5 text-center font-semibold text-zinc-950 transition hover:bg-brand-400"
                  >
                    Passer la commande
                  </Link>
                  <button
                    onClick={close}
                    className="mt-2 w-full rounded-xl py-2.5 text-center text-sm text-zinc-400 transition hover:text-white"
                  >
                    Continuer mes achats
                  </button>
                </div>
              </>
            )}
          </motion.aside>
        </>
      )}
    </AnimatePresence>
  );
}
