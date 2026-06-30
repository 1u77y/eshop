import { prisma } from "./prisma";

export async function getProducts() {
  try {
    return await prisma.product.findMany({
      where: { published: true },
      orderBy: { createdAt: "desc" },
    });
  } catch (error) {
    console.warn("[products] DB unavailable, returning empty list:", error);
    return [];
  }
}

export async function getFeaturedProducts() {
  try {
    return await prisma.product.findMany({
      where: { published: true, featured: true },
      orderBy: { createdAt: "desc" },
      take: 3,
    });
  } catch (error) {
    console.warn("[products] DB unavailable, returning empty list:", error);
    return [];
  }
}

export async function getProductBySlug(slug: string) {
  try {
    return await prisma.product.findUnique({ where: { slug } });
  } catch (error) {
    console.warn("[products] DB unavailable:", error);
    return null;
  }
}

export async function getAllProductSlugs() {
  try {
    return await prisma.product.findMany({
      where: { published: true },
      select: { slug: true, updatedAt: true },
    });
  } catch (error) {
    console.warn("[products] DB unavailable, no slugs:", error);
    return [];
  }
}

export type ProductDTO = Awaited<ReturnType<typeof getProducts>>[number];
