"use client";

import { useState } from "react";
import { motion } from "motion/react";
import { Check, ShoppingBag } from "lucide-react";
import { useCart, type CartItem } from "@/lib/cart-store";
import { cn } from "@/lib/utils";

type Props = {
  product: Omit<CartItem, "quantity">;
  quantity?: number;
  className?: string;
  label?: string;
};

export function AddToCartButton({
  product,
  quantity = 1,
  className,
  label = "Ajouter au panier",
}: Props) {
  const addItem = useCart((s) => s.addItem);
  const [added, setAdded] = useState(false);

  function handleClick() {
    addItem(product, quantity);
    setAdded(true);
    setTimeout(() => setAdded(false), 1600);
  }

  return (
    <motion.button
      whileTap={{ scale: 0.96 }}
      onClick={handleClick}
      className={cn(
        "inline-flex items-center justify-center gap-2 rounded-xl bg-brand-500 px-6 py-3 font-semibold text-zinc-950 transition-colors hover:bg-brand-400",
        className,
      )}
    >
      {added ? (
        <>
          <Check className="h-5 w-5" />
          Ajouté !
        </>
      ) : (
        <>
          <ShoppingBag className="h-5 w-5" />
          {label}
        </>
      )}
    </motion.button>
  );
}
