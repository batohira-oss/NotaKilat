import CategoryGrid from "@/components/CategoryGrid";
import { categories } from "@/lib/categories";

export const metadata = {
  title: "Semua Kategori Nota UMKM",
  description: "Pilih kategori usaha dan buat nota digital sesuai kebutuhan."
};

export default function Page() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-16">
      <h1 className="text-4xl font-bold">Semua kategori usaha</h1>
      <div className="mt-10"><CategoryGrid categories={categories} /></div>
    </section>
  );
}
