import Link from "next/link";
import { categories } from "@/lib/categories";

export default function CategoryLinks({ current }: { current: string }) {
  return (
    <div className="flex flex-wrap gap-2">
      {categories.filter((c) => c.slug !== current).map((c) => (
        <Link key={c.slug} href={`/nota-${c.slug}`} className="rounded-full border border-earth-200 bg-white px-4 py-2 text-sm text-earth-700">
          Nota {c.name}
        </Link>
      ))}
    </div>
  );
}
