import Link from "next/link";
import { redirect } from "next/navigation";
import { ChefHat, LayoutDashboard, PackagePlus, LogOut, Store } from "lucide-react";
import { auth } from "@/auth";
import { signOutAction } from "./actions";

export default async function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const session = await auth();
  if (!session?.user) redirect("/login");

  return (
    <div className="flex min-h-screen bg-zinc-950">
      <aside className="hidden w-64 shrink-0 flex-col border-r border-white/10 p-5 lg:flex">
        <Link
          href="/dashboard"
          className="flex items-center gap-2 text-lg font-bold text-white"
        >
          <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-brand-500 text-zinc-950">
            <ChefHat className="h-5 w-5" />
          </span>
          <span className="font-display">Admin</span>
        </Link>

        <nav className="mt-8 flex-1 space-y-1">
          <NavItem href="/dashboard" icon={LayoutDashboard} label="Produits" />
          <NavItem
            href="/dashboard/products/new"
            icon={PackagePlus}
            label="Nouveau produit"
          />
          <NavItem href="/" icon={Store} label="Voir la boutique" />
        </nav>

        <div className="border-t border-white/10 pt-4">
          <p className="px-3 text-sm text-zinc-400">
            {session.user.name ?? session.user.email}
          </p>
          <p className="px-3 text-xs text-zinc-600">{session.user.email}</p>
          <form action={signOutAction} className="mt-3">
            <button
              type="submit"
              className="flex w-full items-center gap-2 rounded-lg px-3 py-2 text-sm text-zinc-400 transition hover:bg-white/5 hover:text-white"
            >
              <LogOut className="h-4 w-4" />
              Déconnexion
            </button>
          </form>
        </div>
      </aside>

      <div className="flex-1">
        {/* Mobile top bar */}
        <div className="flex items-center justify-between border-b border-white/10 p-4 lg:hidden">
          <Link href="/dashboard" className="font-display font-bold text-white">
            Admin
          </Link>
          <form action={signOutAction}>
            <button className="text-sm text-zinc-400">Déconnexion</button>
          </form>
        </div>
        <div className="p-6 lg:p-10">{children}</div>
      </div>
    </div>
  );
}

function NavItem({
  href,
  icon: Icon,
  label,
}: {
  href: string;
  icon: React.ComponentType<{ className?: string }>;
  label: string;
}) {
  return (
    <Link
      href={href}
      className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-medium text-zinc-400 transition hover:bg-white/5 hover:text-white"
    >
      <Icon className="h-5 w-5" />
      {label}
    </Link>
  );
}
