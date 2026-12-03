import { notFound } from "next/navigation";
import type { Metadata } from "next";
import Generator from "@/components/Generator";
import CategoryLinks from "@/components/CategoryLinks";
import { categories, getCategory } from "@/lib/categories";
import { categorySchema } from "@/lib/schema";

export function generateStaticParams() {
  return categories.map((c) => ({ category: c.slug }));
}

export function generateMetadata({ params }: { params: { category: string } }): Metadata {
  const c = getCategory(params.category);
  if (!c) return {};
  const url = `/nota-${c.slug}`;
  return {
    title: c.metaTitle,
    description: c.metaDescription,
    alternates: { canonical: url },
    openGraph: { title: c.metaTitle, description: c.metaDescription, url }
  };
}

export default function Page({ params }: { params: { category: string } }) {
  const c = getCategory(params.category);
  if (!c) notFound();
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(categorySchema(c)) }} />
      <section className="mx-auto max-w-6xl px-4 py-12">
        <h1 className="text-4xl font-bold">{c.h1}</h1>
        <p className="mt-4 max-w-3xl text-earth-700">{c.intro}</p>
        <div className="mt-10"><Generator category={c} /></div>
        <h2 className="mt-16 text-2xl font-bold">FAQ {c.name}</h2>
        <div className="mt-6 space-y-4">
          {c.faq.map((i) => (
            <details key={i.q} className="rounded-xl border border-earth-200 bg-white p-5">
              <summary className="cursor-pointer font-semibold">{i.q}</summary>
              <p className="mt-3 text-earth-700">{i.a}</p>
            </details>
          ))}
        </div>
        <h2 className="mt-16 text-2xl font-bold">Kategori lainnya</h2>
        <div className="mt-4"><CategoryLinks current={c.slug} /></div>
      </section>
    </>
  );
}
