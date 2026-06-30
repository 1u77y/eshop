"use client";

import { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "motion/react";
import { Minus, Plus, Star, Truck, ShieldCheck, RefreshCw } from "lucide-react";
import type { ProductDTO } from "@/lib/products";
import { AddToCartButton } from "./add-to-cart-button";
import { formatPrice } from "@/lib/utils";

const easing = [0.22, 1, 0.36, 1] as const;

export function ProductDetail({ product }: { product: ProductDTO }) {
  const [activeImage, setActiveImage] = useState(0);
  const [qty, setQty] = useState(1);

  const images = product.images.length > 0 ? product.images : [""];
  const discount =
    product.compareAtCents && product.compareAtCents > product.priceCents
      ? Math.round((1 - product.priceCents / product.compareAtCents) * 100)
      : null;

  return (
    <div className="grid gap-12 lg:grid-cols-2">
      {/* Gallery */}
      <div>
        <motion.div
          initial={{ opacity: 0, scale: 0.97 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, ease: easing }}
          className="relative aspect-square overflow-hidden rounded-3xl border border-white/10 bg-zinc-900"
        >
          <AnimatePresence mode="wait">
            <motion.div
              key={activeImage}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.3 }}
              className="absolute inset-0"
            >
              <Image
                src={images[activeImage]}
                alt={product.name}
                fill
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
            </motion.div>
          </AnimatePresence>
          {discount && (
            <span className="absolute left-5 top-5 rounded-full bg-brand-500 px-3 py-1 text-sm font-bold text-zinc-950">
              -{discount}%
            </span>
          )}
        </motion.div>

        {images.length > 1 && (
          <div className="mt-4 grid grid-cols-4 gap-3">
            {images.map((img, i) => (
              <button
                key={i}
                onClick={() => setActiveImage(i)}
                className={`relative aspect-square overflow-hidden rounded-xl border transition ${
                  i === activeImage
                    ? "border-brand-500"
                    : "border-white/10 opacity-60 hover:opacity-100"
                }`}
              >
                <Image
                  src={img}
                  alt={`${product.name} ${i + 1}`}
                  fill
                  sizes="120px"
                  className="object-cover"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Info */}
      <div>
        <div className="flex items-center gap-1 text-amber-400">
          {[...Array(5)].map((_, i) => (
            <Star key={i} className="h-4 w-4 fill-current" />
          ))}
          <span className="ml-1 text-sm text-zinc-400">
            {product.rating} · {product.reviewCount} avis
          </span>
        </div>

        <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
          {product.name}
        </h1>
        {product.tagline && (
          <p className="mt-3 text-lg text-zinc-400">{product.tagline}</p>
        )}

        <div className="mt-6 flex items-baseline gap-3">
          <span className="text-4xl font-bold text-white">
            {formatPrice(product.priceCents, product.currency)}
          </span>
          {product.compareAtCents && (
            <span className="text-xl text-zinc-500 line-through">
              {formatPrice(product.compareAtCents, product.currency)}
            </span>
          )}
        </div>

        <p className="mt-6 whitespace-pre-line leading-relaxed text-zinc-300">
          {product.description}
        </p>

        {product.features.length > 0 && (
          <ul className="mt-6 grid gap-2 sm:grid-cols-2">
            {product.features.map((feature) => (
              <li
                key={feature}
                className="flex items-center gap-2 text-sm text-zinc-300"
              >
                <span className="flex h-5 w-5 items-center justify-center rounded-full bg-brand-500/15 text-brand-400">
                  ✓
                </span>
                {feature}
              </li>
            ))}
          </ul>
        )}

        {/* Quantity + Add to cart */}
        <div className="mt-8 flex flex-wrap items-center gap-4">
          <div className="flex items-center gap-2 rounded-xl border border-white/10 bg-white/5 p-1.5">
            <button
              onClick={() => setQty((q) => Math.max(1, q - 1))}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Diminuer"
            >
              <Minus className="h-4 w-4" />
            </button>
            <span className="w-8 text-center text-lg font-semibold text-white">
              {qty}
            </span>
            <button
              onClick={() => setQty((q) => q + 1)}
              className="flex h-10 w-10 items-center justify-center rounded-lg text-zinc-300 transition hover:bg-white/10 hover:text-white"
              aria-label="Augmenter"
            >
              <Plus className="h-4 w-4" />
            </button>
          </div>

          <AddToCartButton
            quantity={qty}
            product={{
              id: product.id,
              slug: product.slug,
              name: product.name,
              priceCents: product.priceCents,
              currency: product.currency,
              image: images[0],
            }}
            className="flex-1 py-3.5"
          />
        </div>

        {/* Reassurance */}
        <div className="mt-8 grid gap-4 border-t border-white/10 pt-8 sm:grid-cols-3">
          {[
            { icon: Truck, label: "Livraison offerte" },
            { icon: ShieldCheck, label: "Garantie 6 ans" },
            { icon: RefreshCw, label: "Retour sous 30j" },
          ].map((item) => (
            <div key={item.label} className="flex items-center gap-3">
              <item.icon className="h-5 w-5 text-brand-400" />
              <span className="text-sm text-zinc-300">{item.label}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
