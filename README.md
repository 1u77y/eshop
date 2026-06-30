# Mixéo — Boutique e-commerce (Next.js)

Site e-commerce premium de vente de robots cuiseurs, rendu **côté serveur (SSR/ISR)**
pour un SEO optimal, avec animations soignées, panier, checkout de démonstration et
back-office protégé par authentification.

## Stack

- **Next.js 16** (App Router, SSR/ISR) + **React 19**
- **TypeScript** + **Tailwind CSS 4**
- **Motion** (Framer Motion) pour les animations
- **Zustand** pour le panier (persistant)
- **PostgreSQL** + **Prisma 6**
- **Auth.js v5** (NextAuth) — authentification par identifiants pour le dashboard

## Prérequis

- Node.js 18.18+ (testé sur Node 22)
- Une base **PostgreSQL** accessible

## Installation

```bash
npm install
```

## Configuration

Copiez `.env.example` vers `.env` puis renseignez vos valeurs :

```env
DATABASE_URL="postgresql://USER:PASSWORD@localhost:5432/thermomix?schema=public"
AUTH_SECRET="..."            # générez avec: npx auth secret
ADMIN_EMAIL="admin@thermo.shop"
ADMIN_PASSWORD="admin1234"
```

## Base de données

```bash
npm run db:push    # crée les tables à partir du schéma Prisma
npm run db:seed    # crée l'admin + des produits de démonstration
```

Utilitaires :

```bash
npm run db:studio  # interface visuelle Prisma Studio
```

## Lancement

```bash
npm run dev        # développement (http://localhost:3000)
npm run build      # build de production
npm start          # serveur de production
```

## Pages

| Route                    | Description                                 |
| ------------------------ | ------------------------------------------- |
| `/`                      | Accueil animé (hero, fonctions, avis, CTA)  |
| `/products`              | Catalogue (SSR/ISR)                         |
| `/products/[slug]`       | Fiche produit (SSR, JSON-LD, OpenGraph)     |
| `/cart`                  | Panier                                      |
| `/checkout`              | Tunnel de commande **démo** (voir plus bas) |
| `/checkout/confirmation` | Confirmation de commande                    |
| `/login`                 | Connexion administrateur                    |
| `/dashboard`             | Back-office produits (protégé)              |

Accès admin par défaut : `admin@thermo.shop` / `admin1234`.

## Paiement — note importante

Le tunnel de paiement est **purement front-end et en mode démonstration** :

- aucun paiement réel n'est traité ;
- **aucune donnée de carte n'est collectée, stockée ni transmise** (les champs
  carte sont cosmétiques et ne sont pas envoyés au serveur) ;
- une commande est enregistrée en base avec le statut `PENDING`.

Pour un vrai paiement, intégrez un processeur (ex. **Stripe**) qui gère lui-même
l'authentification 3-D Secure des cartes côté banque, dans une iframe sécurisée.

## SEO

- Rendu serveur (SSR/ISR) sur toutes les pages publiques
- `metadata` par page, Open Graph et Twitter Cards
- `sitemap.xml` et `robots.txt` générés dynamiquement
- Données structurées **Product JSON-LD** sur les fiches produit
