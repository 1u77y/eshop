"use client";

import Link from "next/link";
import Image from "next/image";
import { motion } from "motion/react";
import { Star, ArrowRight } from "lucide-react";
import type { ProductDTO } from "@/lib/products";
import { formatPrice } from "@/lib/utils";

export function ProductCard({ product }: { product: ProductDTO }) {
  const discount =
    product.compareAtCents && product.compareAtCents > product.priceCents
      ? Math.round(
          (1 - product.priceCents / product.compareAtCents) * 100,
        )
      : null;

  return (
    <motion.div
      whileHover={{ y: -6 }}
      transition={{ type: "spring", stiffness: 300, damping: 22 }}
      className="group relative flex flex-col overflow-hidden rounded-3xl border border-white/10 bg-white/[0.02]"
    >
      <Link href={`/products/${product.slug}`} className="relative block">
        <div className="relative aspect-[4/3] overflow-hidden bg-zinc-900">
          <Image
            src={product.images[0]}
            alt={product.name}
            fill
            sizes="(max-width: 768px) 100vw, 33vw"
            className="object-cover transition-transform duration-700 group-hover:scale-110"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-zinc-950/60 to-transparent opacity-0 transition-opacity group-hover:opacity-100" />
          {discount && (
            <span className="absolute left-4 top-4 rounded-full bg-brand-500 px-3 py-1 text-xs font-bold text-zinc-950">
              -{discount}%
            </span>
          )}
        </div>
      </Link>

      <div className="flex flex-1 flex-col p-5">
        <div className="mb-2 flex items-center gap-1 text-amber-400">
          <Star className="h-4 w-4 fill-current" />
          <span className="text-sm font-medium text-white">{product.rating}</span>
          <span className="text-sm text-zinc-500">
            ({product.reviewCount} avis)
          </span>
        </div>

        <Link href={`/products/${product.slug}`}>
          <h3 className="font-display text-lg font-semibold text-white transition-colors group-hover:text-brand-300">
            {product.name}
          </h3>
        </Link>
        {product.tagline && (
          <p className="mt-1 line-clamp-2 text-sm text-zinc-400">
            {product.tagline}
          </p>
        )}

        <div className="mt-4 flex items-end justify-between">
          <div>
            <div className="flex items-baseline gap-2">
              <span className="text-xl font-bold text-white">
                {formatPrice(product.priceCents, product.currency)}
              </span>
              {product.compareAtCents && (
                <span className="text-sm text-zinc-500 line-through">
                  {formatPrice(product.compareAtCents, product.currency)}
                </span>
              )}
            </div>
          </div>
          <Link
            href={`/products/${product.slug}`}
            className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/5 text-white transition group-hover:border-brand-500/50 group-hover:bg-brand-500 group-hover:text-zinc-950"
            aria-label={`Voir ${product.name}`}
          >
            <ArrowRight className="h-5 w-5" />
          </Link>
        </div>
      </div>
    </motion.div>
  );
}
