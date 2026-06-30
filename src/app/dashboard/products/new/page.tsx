import { ProductForm } from "@/components/dashboard/product-form";
import { createProduct } from "@/app/dashboard/actions";

export default function NewProductPage() {
  return (
    <div>
      <h1 className="font-display text-3xl font-bold text-white">
        Nouveau produit
      </h1>
      <p className="mt-1 text-zinc-400">
        Ajoutez un produit au catalogue de la boutique.
      </p>
      <div className="mt-8">
        <ProductForm action={createProduct} />
      </div>
    </div>
  );
}
