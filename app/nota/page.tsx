import Generator from "@/components/Generator";

export const metadata = {
  title: "Buat Nota Usaha Online Gratis",
  description: "Buat nota usaha online, hitung total otomatis, lalu cetak atau unduh sebagai PDF dan PNG."
};

export default function Page() {
  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-4xl font-bold">Buat nota usaha</h1>
      <div className="mt-10"><Generator /></div>
    </section>
  );
}
