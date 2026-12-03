import Link from "next/link";
import type { CategoryConfig } from "@/lib/types";

export default function CategoryGrid({ categories }: { categories: CategoryConfig[] }) {
  return (
    <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      {categories.map((c) => (
        <Link key={c.slug} href={`/nota-${c.slug}`} className="rounded-2xl border border-earth-200 bg-white p-6 hover:border-earth-400">
          <h3 className="font-semibold">Nota {c.name}</h3>
          <p className="mt-2 text-sm text-earth-700">{c.intro}</p>
          <span className="mt-4 inline-block text-sm font-semibold text-earth-700">Buat nota</span>
        </Link>
      ))}
    </div>
  );
}
