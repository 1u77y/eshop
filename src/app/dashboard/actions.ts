"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";
import { auth, signOut } from "@/auth";
import { prisma } from "@/lib/prisma";
import { slugify } from "@/lib/utils";

async function requireAuth() {
  const session = await auth();
  if (!session?.user) {
    throw new Error("Non autorisé");
  }
}

function parseList(value: FormDataEntryValue | null): string[] {
  if (!value) return [];
  return String(value)
    .split(/\r?\n/)
    .map((s) => s.trim())
    .filter(Boolean);
}

function eurosToCents(value: FormDataEntryValue | null): number {
  const n = parseFloat(String(value ?? "0").replace(",", "."));
  return Number.isFinite(n) ? Math.round(n * 100) : 0;
}

function buildData(formData: FormData) {
  const name = String(formData.get("name") ?? "").trim();
  const customSlug = String(formData.get("slug") ?? "").trim();
  const compareAtRaw = formData.get("compareAt");
  const compareAtCents = compareAtRaw
    ? eurosToCents(compareAtRaw)
    : null;

  return {
    name,
    slug: customSlug ? slugify(customSlug) : slugify(name),
    tagline: String(formData.get("tagline") ?? "").trim() || null,
    description: String(formData.get("description") ?? "").trim(),
    priceCents: eurosToCents(formData.get("price")),
    compareAtCents: compareAtCents && compareAtCents > 0 ? compareAtCents : null,
    currency: String(formData.get("currency") ?? "EUR"),
    images: parseList(formData.get("images")),
    features: parseList(formData.get("features")),
    category: String(formData.get("category") ?? "Thermomix").trim(),
    stock: parseInt(String(formData.get("stock") ?? "0"), 10) || 0,
    rating: parseFloat(String(formData.get("rating") ?? "5")) || 5,
    reviewCount: parseInt(String(formData.get("reviewCount") ?? "0"), 10) || 0,
    featured: formData.get("featured") === "on",
    published: formData.get("published") === "on",
  };
}

export async function createProduct(formData: FormData) {
  await requireAuth();
  const data = buildData(formData);
  if (!data.name || !data.description || data.priceCents <= 0) {
    throw new Error("Nom, description et prix sont requis.");
  }
  await prisma.product.create({ data });
  revalidatePath("/dashboard");
  revalidatePath("/products");
  revalidatePath("/");
  redirect("/dashboard");
}

export async function updateProduct(id: string, formData: FormData) {
  await requireAuth();
  const data = buildData(formData);
  await prisma.product.update({ where: { id }, data });
  revalidatePath("/dashboard");
  revalidatePath("/products");
  revalidatePath(`/products/${data.slug}`);
  revalidatePath("/");
  redirect("/dashboard");
}

export async function deleteProduct(id: string) {
  await requireAuth();
  await prisma.product.delete({ where: { id } });
  revalidatePath("/dashboard");
  revalidatePath("/products");
  revalidatePath("/");
}

export async function signOutAction() {
  await signOut({ redirectTo: "/login" });
}
