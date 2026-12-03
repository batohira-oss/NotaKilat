import Link from "next/link";
import Hero from "@/components/Hero";
import CategoryGrid from "@/components/CategoryGrid";
import Generator from "@/components/Generator";
import { categories } from "@/lib/categories";
import { websiteSchema } from "@/lib/schema";

const steps = [
  ["1. Pilih kategori", "Buka halaman kategori usaha Anda atau pakai generator umum."],
  ["2. Isi data nota", "Masukkan data usaha, pelanggan, item, dan pembayaran."],
  ["3. Cetak atau bagikan", "Unduh PNG/PDF, cetak, atau kirim ringkasan lewat WhatsApp."]
];
const perks = [
  ["Cepat", "Nota selesai dalam hitungan detik, tanpa login untuk mencoba."],
  ["Sesuai usaha", "Setiap kategori punya kolom khusus yang relevan."],
  ["Hitung otomatis", "Subtotal, diskon, pajak, total, dan kembalian dihitung sendiri."]
];
const faqs = [
  ["Apakah NotaKilat gratis?", "Generator bisa dipakai gratis. Akun gratis dapat menyimpan 10 nota per bulan, dan paket Premium memberi kuota lebih besar."],
  ["Apakah harus login?", "Tidak untuk membuat, mencetak, dan mengunduh nota. Login hanya diperlukan untuk menyimpan nota dan melihat riwayat."],
  ["Bagaimana pembayaran Premium?", "Pembayaran menggunakan QRIS. Setelah pembayaran terverifikasi, Premium aktif."]
];

export default function HomePage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(websiteSchema()) }} />
      <Hero />
      <section id="kategori" className="mx-auto max-w-6xl px-4 py-16">
        <h2 className="text-3xl font-bold">20 kategori usaha</h2>
        <p className="mt-3 max-w-2xl text-earth-700">Satu mesin generator, kolom khusus untuk setiap jenis usaha.</p>
        <div className="mt-8"><CategoryGrid categories={categories} /></div>
      </section>
      <section id="generator" className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-3xl font-bold">Generator nota umum</h2>
        <div className="mt-8"><Generator /></div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-3xl font-bold">Cara menggunakan</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {steps.map(([t, d]) => (
            <div key={t} className="rounded-2xl border border-earth-200 bg-white p-6">
              <h3 className="font-semibold">{t}</h3><p className="mt-2 text-sm text-earth-700">{d}</p>
            </div>
          ))}
        </div>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-16">
        <h2 className="text-3xl font-bold">Keunggulan NotaKilat</h2>
        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {perks.map(([t, d]) => (
            <div key={t} className="rounded-2xl bg-earth-100 p-6">
              <h3 className="font-semibold">{t}</h3><p className="mt-2 text-sm text-earth-700">{d}</p>
            </div>
          ))}
        </div>
        <Link href="/upgrade" className="mt-8 inline-block font-semibold text-earth-700 underline">Lihat paket dan harga</Link>
      </section>
      <section className="mx-auto max-w-6xl px-4 pb-20">
        <h2 className="text-3xl font-bold">FAQ</h2>
        <div className="mt-8 space-y-4">
          {faqs.map(([q, a]) => (
            <details key={q} className="rounded-xl border border-earth-200 bg-white p-5">
              <summary className="cursor-pointer font-semibold">{q}</summary>
              <p className="mt-3 text-earth-700">{a}</p>
            </details>
          ))}
        </div>
      </section>
    </>
  );
}
