#!/bin/sh
set -e

echo "→ Application du schéma Prisma..."
npx prisma db push --skip-generate

echo "→ Seed de la base (admin + produits)..."
npx prisma db seed || echo "⚠ Seed ignoré (déjà appliqué ou erreur non bloquante)"

echo "→ Démarrage de Next.js sur le port 3000..."
exec npx next start -H 0.0.0.0 -p 3000
