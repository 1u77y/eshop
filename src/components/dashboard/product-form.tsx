"use client";

import { useFormStatus } from "react-dom";
import Link from "next/link";
import { Loader2, Save } from "lucide-react";

export type ProductFormValues = {
  name?: string;
  slug?: string;
  tagline?: string | null;
  description?: string;
  price?: string;
  compareAt?: string;
  currency?: string;
  images?: string;
  features?: string;
  category?: string;
  stock?: number;
  rating?: number;
  reviewCount?: number;
  featured?: boolean;
  published?: boolean;
};

function SubmitButton() {
  const { pending } = useFormStatus();
  return (
    <button
      type="submit"
      disabled={pending}
      className="inline-flex items-center gap-2 rounded-xl bg-brand-500 px-6 py-3 font-semibold text-zinc-950 transition hover:bg-brand-400 disabled:opacity-60"
    >
      {pending ? (
        <Loader2 className="h-5 w-5 animate-spin" />
      ) : (
        <Save className="h-5 w-5" />
      )}
      Enregistrer
    </button>
  );
}

export function ProductForm({
  action,
  values = {},
}: {
  action: (formData: FormData) => void | Promise<void>;
  values?: ProductFormValues;
}) {
  return (
    <form action={action} className="max-w-3xl space-y-6">
      <div className="grid gap-5 sm:grid-cols-2">
        <Input name="name" label="Nom *" defaultValue={values.name} required full />
        <Input
          name="slug"
          label="Slug (optionnel — généré depuis le nom)"
          defaultValue={values.slug}
          full
        />
        <Input
          name="tagline"
          label="Accroche"
          defaultValue={values.tagline ?? ""}
          full
        />
        <Textarea
          name="description"
          label="Description *"
          defaultValue={values.description}
          required
        />
        <Input
          name="price"
          label="Prix (€) *"
          type="number"
          step="0.01"
          defaultValue={values.price}
          required
        />
        <Input
          name="compareAt"
          label="Prix barré (€)"
          type="number"
          step="0.01"
          defaultValue={values.compareAt}
        />
        <Input
          name="currency"
          label="Devise"
          defaultValue={values.currency ?? "EUR"}
        />
        <Input
          name="category"
          label="Catégorie"
          defaultValue={values.category ?? "Thermomix"}
        />
        <Input
          name="stock"
          label="Stock"
          type="number"
          defaultValue={values.stock?.toString() ?? "10"}
        />
        <Input
          name="rating"
          label="Note (0-5)"
          type="number"
          step="0.1"
          defaultValue={values.rating?.toString() ?? "5"}
        />
        <Input
          name="reviewCount"
          label="Nombre d'avis"
          type="number"
          defaultValue={values.reviewCount?.toString() ?? "0"}
        />
        <Textarea
          name="images"
          label="Images (une URL par ligne)"
          defaultValue={values.images}
          placeholder="https://images.unsplash.com/..."
        />
        <Textarea
          name="features"
          label="Caractéristiques (une par ligne)"
          defaultValue={values.features}
          placeholder={"Balance intégrée\nÉcran tactile HD"}
        />
      </div>

      <div className="flex flex-wrap gap-6">
        <Checkbox name="featured" label="Mis en avant" defaultChecked={values.featured} />
        <Checkbox
          name="published"
          label="Publié"
          defaultChecked={values.published ?? true}
        />
      </div>

      <div className="flex items-center gap-3 border-t border-white/10 pt-6">
        <SubmitButton />
        <Link
          href="/dashboard"
          className="rounded-xl px-5 py-3 text-sm text-zinc-400 transition hover:text-white"
        >
          Annuler
        </Link>
      </div>
    </form>
  );
}

function Input({
  name,
  label,
  full,
  ...props
}: {
  name: string;
  label: string;
  full?: boolean;
} & React.InputHTMLAttributes<HTMLInputElement>) {
  return (
    <div className={full ? "sm:col-span-2" : ""}>
      <label htmlFor={name} className="text-sm text-zinc-400">
        {label}
      </label>
      <input
        id={name}
        name={name}
        {...props}
        className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-zinc-600 outline-none focus:border-brand-500/50"
      />
    </div>
  );
}

function Textarea({
  name,
  label,
  ...props
}: {
  name: string;
  label: string;
} & React.TextareaHTMLAttributes<HTMLTextAreaElement>) {
  return (
    <div className="sm:col-span-2">
      <label htmlFor={name} className="text-sm text-zinc-400">
        {label}
      </label>
      <textarea
        id={name}
        name={name}
        rows={4}
        {...props}
        className="mt-1.5 w-full rounded-xl border border-white/10 bg-white/5 px-4 py-2.5 text-white placeholder:text-zinc-600 outline-none focus:border-brand-500/50"
      />
    </div>
  );
}

function Checkbox({
  name,
  label,
  defaultChecked,
}: {
  name: string;
  label: string;
  defaultChecked?: boolean;
}) {
  return (
    <label className="flex cursor-pointer items-center gap-2 text-sm text-zinc-300">
      <input
        type="checkbox"
        name={name}
        defaultChecked={defaultChecked}
        className="h-4 w-4 rounded border-white/20 bg-white/5 accent-brand-500"
      />
      {label}
    </label>
  );
}
