import Link from "next/link";
import Image from "next/image";
import { PackagePlus, Pencil, Eye, EyeOff, Star } from "lucide-react";
import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/utils";
import { DeleteProductButton } from "@/components/dashboard/delete-product-button";

export const dynamic = "force-dynamic";

export default async function DashboardPage() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "desc" },
  });

  return (
    <div>
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h1 className="font-display text-3xl font-bold text-white">Produits</h1>
          <p className="mt-1 text-zinc-400">
            {products.length} produit{products.length > 1 ? "s" : ""} au catalogue
          </p>
        </div>
        <Link
          href="/dashboard/products/new"
          className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-5 py-2.5 font-semibold text-zinc-950 transition hover:bg-brand-400"
        >
          <PackagePlus className="h-5 w-5" />
          Nouveau produit
        </Link>
      </div>

      {products.length === 0 ? (
        <div className="mt-10 rounded-3xl border border-dashed border-white/10 p-16 text-center text-zinc-500">
          Aucun produit. Créez votre premier produit.
        </div>
      ) : (
        <div className="mt-8 overflow-hidden rounded-3xl border border-white/10">
          <table className="w-full text-left text-sm">
            <thead className="bg-white/[0.03] text-zinc-400">
              <tr>
                <th className="px-5 py-4 font-medium">Produit</th>
                <th className="px-5 py-4 font-medium">Prix</th>
                <th className="hidden px-5 py-4 font-medium sm:table-cell">
                  Stock
                </th>
                <th className="hidden px-5 py-4 font-medium sm:table-cell">
                  Statut
                </th>
                <th className="px-5 py-4 text-right font-medium">Actions</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/10">
              {products.map((product) => (
                <tr key={product.id} className="transition hover:bg-white/[0.02]">
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-lg bg-white/5">
                        {product.images[0] && (
                          <Image
                            src={product.images[0]}
                            alt={product.name}
                            fill
                            sizes="48px"
                            className="object-cover"
                          />
                        )}
                      </div>
                      <div>
                        <p className="font-medium text-white">{product.name}</p>
                        <p className="flex items-center gap-1 text-xs text-zinc-500">
                          {product.featured && (
                            <Star className="h-3 w-3 fill-amber-400 text-amber-400" />
                          )}
                          /{product.slug}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-5 py-4 text-white">
                    {formatPrice(product.priceCents, product.currency)}
                  </td>
                  <td className="hidden px-5 py-4 text-zinc-300 sm:table-cell">
                    {product.stock}
                  </td>
                  <td className="hidden px-5 py-4 sm:table-cell">
                    {product.published ? (
                      <span className="inline-flex items-center gap-1 rounded-full bg-brand-500/15 px-2.5 py-1 text-xs text-brand-300">
                        <Eye className="h-3 w-3" /> Publié
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 rounded-full bg-white/5 px-2.5 py-1 text-xs text-zinc-400">
                        <EyeOff className="h-3 w-3" /> Brouillon
                      </span>
                    )}
                  </td>
                  <td className="px-5 py-4">
                    <div className="flex items-center justify-end gap-1">
                      <Link
                        href={`/dashboard/products/${product.id}/edit`}
                        className="flex h-9 w-9 items-center justify-center rounded-lg text-zinc-400 transition hover:bg-white/5 hover:text-white"
                        aria-label="Modifier"
                      >
                        <Pencil className="h-4 w-4" />
                      </Link>
                      <DeleteProductButton id={product.id} />
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
}
