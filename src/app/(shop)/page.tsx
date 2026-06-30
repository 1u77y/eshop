import Link from "next/link";
import {
  Scale,
  Flame,
  Blend,
  Timer,
  Wifi,
  ShieldCheck,
  ArrowRight,
  Quote,
} from "lucide-react";
import { Hero } from "@/components/home/hero";
import { ProductCard } from "@/components/product-card";
import { Reveal, StaggerGroup, StaggerItem } from "@/components/motion/reveal";
import { getFeaturedProducts } from "@/lib/products";

const features = [
  {
    icon: Scale,
    title: "Balance intégrée",
    desc: "Pesez vos ingrédients au gramme près, directement dans le bol.",
  },
  {
    icon: Flame,
    title: "Cuisson précise",
    desc: "De 37°C à 160°C, contrôlez la température au degré.",
  },
  {
    icon: Blend,
    title: "Mixage puissant",
    desc: "10 vitesses + fonction Turbo pour tout mixer, hacher, pétrir.",
  },
  {
    icon: Timer,
    title: "Cuisson guidée",
    desc: "Suivez les recettes pas à pas sur l'écran tactile HD.",
  },
  {
    icon: Wifi,
    title: "Connecté",
    desc: "80 000+ recettes synchronisées et mises à jour automatiques.",
  },
  {
    icon: ShieldCheck,
    title: "Garantie 6 ans",
    desc: "Une fabrication premium pensée pour durer des années.",
  },
];

const stats = [
  { value: "12 000+", label: "Clients satisfaits" },
  { value: "80 000+", label: "Recettes guidées" },
  { value: "4,9/5", label: "Note moyenne" },
  { value: "6 ans", label: "De garantie" },
];

const reviews = [
  {
    name: "Camille L.",
    text: "Je ne cuisine plus sans. Les repas sont prêts en 20 minutes et toute la famille adore. Un vrai gain de temps au quotidien.",
    role: "Maman de 3 enfants",
  },
  {
    name: "Thomas R.",
    text: "La qualité de fabrication est bluffante. L'écran est ultra réactif et les recettes guidées sont parfaites pour un débutant comme moi.",
    role: "Amateur de cuisine",
  },
  {
    name: "Sophie M.",
    text: "Le meilleur investissement de ma cuisine. Il remplace presque tous mes appareils. Je recommande les yeux fermés.",
    role: "Cliente vérifiée",
  },
];

// Render at request time so featured products reflect the live DB. Prerendering
// at build (before Postgres is up) would bake an empty selection into the image.
export const dynamic = "force-dynamic";

export default async function HomePage() {
  const featured = await getFeaturedProducts();

  return (
    <>
      <Hero />

      {/* Marquee trust bar */}
      <div className="border-y border-white/10 bg-white/[0.02] py-6">
        <div className="flex overflow-hidden">
          <div className="flex shrink-0 animate-marquee items-center gap-16 pr-16">
            {[...Array(2)].flatMap((_, dup) =>
              [
                "Livraison offerte",
                "Paiement en 4× sans frais",
                "Garantie 6 ans",
                "Retours sous 30 jours",
                "+80 000 recettes",
                "Service client 7j/7",
              ].map((text) => (
                <span
                  key={`${dup}-${text}`}
                  className="whitespace-nowrap text-lg font-medium text-zinc-500"
                >
                  ✦ {text}
                </span>
              )),
            )}
          </div>
        </div>
      </div>

      {/* Features */}
      <section id="features" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Tout-en-un
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Un appareil, <span className="text-gradient">mille possibilités</span>
          </h2>
          <p className="mt-4 text-zinc-400">
            Le Thermomix réunit toutes les fonctions dont vous avez besoin pour
            cuisiner plus vite, plus sainement et avec plaisir.
          </p>
        </Reveal>

        <StaggerGroup className="mt-16 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {features.map((feature) => (
            <StaggerItem key={feature.title}>
              <div className="group h-full rounded-3xl border border-white/10 bg-white/[0.02] p-8 transition hover:border-brand-500/30 hover:bg-white/[0.04]">
                <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-brand-500/10 text-brand-400 transition group-hover:bg-brand-500 group-hover:text-zinc-950">
                  <feature.icon className="h-6 w-6" />
                </div>
                <h3 className="mt-5 font-display text-xl font-semibold text-white">
                  {feature.title}
                </h3>
                <p className="mt-2 text-zinc-400">{feature.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* Stats */}
      <section className="border-y border-white/10 bg-gradient-to-b from-white/[0.02] to-transparent">
        <div className="mx-auto grid max-w-7xl grid-cols-2 gap-8 px-4 py-16 sm:px-6 lg:grid-cols-4">
          {stats.map((stat, i) => (
            <Reveal key={stat.label} delay={i * 0.1} className="text-center">
              <p className="font-display text-4xl font-bold text-gradient sm:text-5xl">
                {stat.value}
              </p>
              <p className="mt-2 text-sm text-zinc-400">{stat.label}</p>
            </Reveal>
          ))}
        </div>
      </section>

      {/* Featured products */}
      {featured.length > 0 && (
        <section className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
          <Reveal className="flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
                Notre sélection
              </p>
              <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
                Les plus populaires
              </h2>
            </div>
            <Link
              href="/products"
              className="group inline-flex items-center gap-2 text-sm font-semibold text-white"
            >
              Voir toute la boutique
              <ArrowRight className="h-4 w-4 transition-transform group-hover:translate-x-1" />
            </Link>
          </Reveal>

          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {featured.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </section>
      )}

      {/* Reviews */}
      <section id="reviews" className="mx-auto max-w-7xl px-4 py-24 sm:px-6">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-widest text-brand-400">
            Ils adorent
          </p>
          <h2 className="mt-3 font-display text-4xl font-bold text-white sm:text-5xl">
            Plébiscité par nos clients
          </h2>
        </Reveal>

        <StaggerGroup className="mt-16 grid gap-6 lg:grid-cols-3">
          {reviews.map((review) => (
            <StaggerItem key={review.name}>
              <div className="h-full rounded-3xl border border-white/10 bg-white/[0.02] p-8">
                <Quote className="h-8 w-8 text-brand-500/40" />
                <p className="mt-4 text-zinc-300">{review.text}</p>
                <div className="mt-6 flex items-center gap-3">
                  <div className="h-10 w-10 rounded-full bg-gradient-to-br from-brand-400 to-cyan-500" />
                  <div>
                    <p className="font-semibold text-white">{review.name}</p>
                    <p className="text-sm text-zinc-500">{review.role}</p>
                  </div>
                </div>
              </div>
            </StaggerItem>
          ))}
        </StaggerGroup>
      </section>

      {/* CTA */}
      <section className="mx-auto max-w-7xl px-4 pb-24 sm:px-6">
        <Reveal>
          <div className="relative overflow-hidden rounded-[2.5rem] border border-white/10 bg-gradient-to-br from-brand-600/20 via-zinc-950 to-cyan-600/10 px-8 py-16 text-center sm:px-16">
            <div className="pointer-events-none absolute -left-20 -top-20 h-80 w-80 rounded-full bg-brand-500/20 blur-[100px]" />
            <h2 className="relative font-display text-4xl font-bold text-white sm:text-5xl">
              Prêt à révolutionner votre cuisine ?
            </h2>
            <p className="relative mx-auto mt-4 max-w-xl text-zinc-300">
              Rejoignez des milliers de foyers qui cuisinent mieux, plus vite et
              avec plus de plaisir grâce à votre Thermomix.
            </p>
            <Link
              href="/products"
              className="relative mt-8 inline-flex items-center gap-2 rounded-xl bg-brand-500 px-8 py-4 font-semibold text-zinc-950 transition hover:bg-brand-400"
            >
              Commander maintenant
              <ArrowRight className="h-5 w-5" />
            </Link>
          </div>
        </Reveal>
      </section>
    </>
  );
}
