import Link from "next/link";
import { ChefHat } from "lucide-react";

const columns = [
  {
    title: "Produit",
    links: [
      { href: "/products", label: "Boutique" },
      { href: "/#features", label: "Fonctionnalités" },
      { href: "/#reviews", label: "Avis clients" },
    ],
  },
  {
    title: "Aide",
    links: [
      { href: "#", label: "Livraison & retours" },
      { href: "#", label: "Garantie 6 ans" },
      { href: "#", label: "Nous contacter" },
    ],
  },
  {
    title: "Société",
    links: [
      { href: "#", label: "À propos" },
      { href: "#", label: "Mentions légales" },
      { href: "#", label: "Confidentialité" },
    ],
  },
];

export function Footer() {
  return (
    <footer className="border-t border-white/10 bg-zinc-950">
      <div className="mx-auto max-w-7xl px-4 py-16 sm:px-6">
        <div className="grid gap-12 md:grid-cols-2 lg:grid-cols-5">
          <div className="lg:col-span-2">
            <Link
              href="/"
              className="flex items-center gap-2 text-lg font-bold text-white"
            >
              <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-zinc-950">
                <ChefHat className="h-5 w-5" />
              </span>
              <span className="font-display">Mixéo</span>
            </Link>
            <p className="mt-4 max-w-xs text-sm text-zinc-400">
              Le robot cuiseur multifonction qui transforme votre façon de
              cuisiner. Conçu pour durer, pensé pour vous simplifier la vie.
            </p>
          </div>

          {columns.map((col) => (
            <div key={col.title}>
              <h3 className="text-sm font-semibold text-white">{col.title}</h3>
              <ul className="mt-4 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <Link
                      href={link.href}
                      className="text-sm text-zinc-400 transition hover:text-white"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-sm text-zinc-500 sm:flex-row">
          <p>© {new Date().getFullYear()} Mixéo. Tous droits réservés.</p>
          <p>Conçu avec passion en France 🇫🇷</p>
        </div>
      </div>
    </footer>
  );
}
