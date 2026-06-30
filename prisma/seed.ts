import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

// Photos réelles de Thermomix (Wikimedia Commons, licences CC BY-SA / CC BY),
// téléchargées dans public/products/. Voir public/products/CREDITS.md.
const img = (file: string) => `/products/${file}`;

const products = [
  {
    slug: "thermomix-tm7",
    name: "Thermomix TM7",
    tagline: "Le robot cuiseur ultime, 20 fonctions en un seul appareil.",
    description:
      "Le Thermomix TM7 est la toute dernière génération du modèle phare de Vorwerk. Équipé d'un grand écran tactile, d'une balance de précision intégrée et d'un moteur encore plus puissant, il pèse, mixe, cuit, mijote, pétrit et cuit à la vapeur à votre place.\n\nAccédez à plus de 100 000 recettes guidées pas à pas via Cookidoo et laissez-vous porter. La cuisine n'a jamais été aussi simple ni aussi agréable.",
    features: [
      "Grand écran tactile",
      "Balance intégrée au gramme",
      "Cuisson 37°C à 160°C",
      "Mode mijotage & rissolage",
      "Cuisson vapeur Varoma",
      "Accès recettes Cookidoo",
    ],
    priceCents: 139900,
    compareAtCents: 149900,
    images: [img("tm7-a.jpg")],
    stock: 25,
    rating: 4.9,
    reviewCount: 1284,
    featured: true,
  },
  {
    slug: "thermomix-tm5",
    name: "Thermomix TM5",
    tagline: "La référence éprouvée, idéale pour débuter.",
    description:
      "Le Thermomix TM5 reprend l'essentiel des fonctions de cuisson multifonction dans un format éprouvé. Bol de 2,2 L, écran tactile et accès aux recettes guidées : un excellent point d'entrée dans l'univers Thermomix.",
    features: [
      "Écran tactile",
      "Bol inox 2,2 L",
      "12 fonctions intégrées",
      "Balance intégrée",
      "Cuisson vapeur Varoma",
    ],
    priceCents: 99900,
    compareAtCents: 109900,
    images: [img("tm5-a.jpg"), img("tm-classic.jpg")],
    stock: 40,
    rating: 4.7,
    reviewCount: 642,
    featured: true,
  },
  {
    slug: "thermomix-tm7-pack-famille",
    name: "Thermomix TM7 — Pack Famille",
    tagline: "Le TM7 avec tous ses accessoires premium.",
    description:
      "Le pack ultime pour les grandes tablées : le Thermomix TM7 accompagné du Varoma, du bol mixeur supplémentaire, du fouet et du livre de 100 recettes signature. De quoi régaler toute la famille.",
    features: [
      "Thermomix TM7 inclus",
      "Cuit-vapeur Varoma",
      "Bol mixeur supplémentaire",
      "Fouet & spatule",
      "Livre 100 recettes",
    ],
    priceCents: 169900,
    compareAtCents: 199900,
    images: [img("tm7-a.jpg"), img("tm5-a.jpg")],
    stock: 15,
    rating: 5.0,
    reviewCount: 318,
    featured: true,
  },
  {
    slug: "varoma-thermomix",
    name: "Varoma — Cuit-vapeur",
    tagline: "Cuisez à la vapeur sur 3 niveaux simultanément.",
    description:
      "Accessoire compatible avec les Thermomix TM5 et TM7. Le Varoma permet de cuire légumes, poissons et viandes sur plusieurs niveaux en même temps, tout en préparant une sauce dans le bol.",
    features: [
      "Compatible TM5 & TM7",
      "Cuisson sur plusieurs niveaux",
      "Sans BPA",
      "Passe au lave-vaisselle",
    ],
    priceCents: 5900,
    images: [img("tm5-a.jpg")],
    stock: 120,
    rating: 4.6,
    reviewCount: 205,
    featured: false,
  },
];

async function main() {
  const email = process.env.ADMIN_EMAIL ?? "admin@thermo.shop";
  const password = process.env.ADMIN_PASSWORD ?? "admin1234";
  const passwordHash = await bcrypt.hash(password, 10);

  await prisma.user.upsert({
    where: { email },
    update: { passwordHash },
    create: { email, name: "Administrateur", passwordHash, role: "ADMIN" },
  });
  console.log(`✓ Admin: ${email}`);

  for (const product of products) {
    await prisma.product.upsert({
      where: { slug: product.slug },
      update: product,
      create: product,
    });
    console.log(`✓ Produit: ${product.name}`);
  }
}

main()
  .then(() => prisma.$disconnect())
  .catch(async (e) => {
    console.error(e);
    await prisma.$disconnect();
    process.exit(1);
  });
