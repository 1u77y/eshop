import { notFound } from "next/navigation";
import { ProductForm } from "@/components/dashboard/product-form";
import { updateProduct } from "@/app/dashboard/actions";
import { prisma } from "@/lib/prisma";

export const dynamic = "force-dynamic";

export default async function EditProductPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const product = await prisma.product.findUnique({ where: { id } });
  if (!product) notFound();

  const updateWithId = updateProduct.bind(null, product.id);

  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-white">
        Modifier le produit
      </h1>
      <p className="mt-1 text-zinc-400">{product.name}</p>
      <div className="mt-8">
        <ProductForm
          action={updateWithId}
          values={{
            name: product.name,
            slug: product.slug,
            tagline: product.tagline,
            description: product.description,
            price: (product.priceCents / 100).toString(),
            compareAt: product.compareAtCents
              ? (product.compareAtCents / 100).toString()
              : "",
            currency: product.currency,
            category: product.category,
            stock: product.stock,
            rating: product.rating,
            reviewCount: product.reviewCount,
            images: product.images.join("\n"),
            features: product.features.join("\n"),
            featured: product.featured,
            published: product.published,
          }}
        />
      </div>
    </div>
  );
}
