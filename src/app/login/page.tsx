import Link from "next/link";
import type { Metadata } from "next";
import { ChefHat } from "lucide-react";
import { LoginForm } from "./login-form";

export const metadata: Metadata = {
  title: "Connexion admin",
  robots: { index: false, follow: false },
};

export default function LoginPage() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-zinc-950 px-4 py-16">
      {/* Ambient gradient glows */}
      <div className="pointer-events-none absolute -left-40 top-0 h-96 w-96 rounded-full bg-emerald-500/20 blur-[120px]" />
      <div className="pointer-events-none absolute -right-40 bottom-0 h-96 w-96 rounded-full bg-cyan-500/10 blur-[120px]" />

      <div className="relative w-full max-w-md">
        <div className="mb-8 text-center">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-xl font-bold text-white"
          >
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-emerald-500 text-zinc-950">
              <ChefHat className="h-6 w-6" />
            </span>
            Mixéo
          </Link>
        </div>

        <div className="rounded-3xl border border-white/10 bg-white/[0.03] p-8 shadow-2xl backdrop-blur-xl">
          <div className="mb-6">
            <h1 className="text-2xl font-bold text-white">Espace administrateur</h1>
            <p className="mt-1 text-sm text-zinc-400">
              Connectez-vous pour gérer les produits.
            </p>
          </div>

          <LoginForm />

          <p className="mt-6 rounded-lg bg-white/[0.03] px-4 py-3 text-center text-xs text-zinc-500">
            Identifiants : <span className="text-zinc-300">admin@thermo.shop</span> /{" "}
            <span className="text-zinc-300">admin1234</span>
          </p>
        </div>
      </div>
    </main>
  );
}
