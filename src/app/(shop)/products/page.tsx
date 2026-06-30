import type { Metadata } from "next";
import { ProductCard } from "@/components/product-card";
import { Reveal } from "@/components/motion/reveal";
import { getProducts } from "@/lib/products";

export const metadata: Metadata = {
  title: "Boutique",
  description:
    "Découvrez toute la gamme Thermomix : robots cuiseurs multifonctions et accessoires premium. Livraison offerte et garantie 6 ans.",
  openGraph: {
    title: "Boutique Mixéo — Gamme Thermomix",
    description: "Toute la gamme de robots cuiseurs Thermomix multifonctions premium.",
  },
};

// Render at request time against the live DB. The Docker image is built before
// Postgres is reachable, so prerendering here would bake an empty "Aucun produit"
// page into the image. Dynamic rendering guarantees products always show.
export const dynamic = "force-dynamic";

export default async function ProductsPage() {
  const products = await getProducts();

  return (
    <div className="mx-auto max-w-7xl px-4 pb-24 pt-32 sm:px-6 sm:pt-40">
      <Reveal className="max-w-2xl">
        <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
          Boutique
        </p>
        <h1 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
          Toute la gamme <span className="text-gradient">Thermomix</span>
        </h1>
        <p className="mt-4 text-zinc-400">
          {products.length} produit{products.length > 1 ? "s" : ""} disponible
          {products.length > 1 ? "s" : ""}. Livraison offerte dès aujourd&apos;hui.
        </p>
      </Reveal>

      {products.length === 0 ? (
        <div className="mt-16 rounded-3xl border border-dashed border-white/10 p-16 text-center text-zinc-500">
          Aucun produit pour le moment. Revenez bientôt !
        </div>
      ) : (
        <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
        </div>
      )}
    </div>
  );
}
