"use server";

import { prisma } from "@/lib/prisma";

export type CheckoutItemInput = { id: string; quantity: number };

export type ShippingInput = {
  email: string;
  fullName: string;
  address: string;
  city: string;
  postalCode: string;
  country: string;
};

function generateReference() {
  const part = () =>
    Math.random().toString(36).slice(2, 6).toUpperCase();
  return `TC-${part()}-${part()}`;
}

/**
 * Demo checkout: NO real payment is processed and NO card data is involved.
 * Totals are recomputed server-side from authoritative DB prices.
 */
export async function createDemoOrder(
  shipping: ShippingInput,
  items: CheckoutItemInput[],
) {
  if (!items.length) {
    return { ok: false as const, error: "Votre panier est vide." };
  }

  const ids = items.map((i) => i.id);
  const products = await prisma.product.findMany({
    where: { id: { in: ids } },
  });

  if (products.length === 0) {
    return { ok: false as const, error: "Produits introuvables." };
  }

  let subtotalCents = 0;
  const snapshot = items
    .map((item) => {
      const product = products.find((p) => p.id === item.id);
      if (!product) return null;
      const qty = Math.max(1, Math.floor(item.quantity));
      subtotalCents += product.priceCents * qty;
      return {
        id: product.id,
        name: product.name,
        priceCents: product.priceCents,
        quantity: qty,
      };
    })
    .filter(Boolean);

  const shippingCents = 0; // free shipping
  const totalCents = subtotalCents + shippingCents;
  const currency = products[0]?.currency ?? "EUR";

  const order = await prisma.order.create({
    data: {
      reference: generateReference(),
      email: shipping.email,
      fullName: shipping.fullName,
      address: shipping.address,
      city: shipping.city,
      postalCode: shipping.postalCode,
      country: shipping.country,
      items: snapshot as object,
      subtotalCents,
      shippingCents,
      totalCents,
      currency,
      status: "PENDING", // demo — no real payment captured
    },
  });

  return { ok: true as const, reference: order.reference };
}
