import Link from "next/link";

export default function Hero() {
  return (
    <section className="mx-auto max-w-6xl px-4 pb-10 pt-16">
      <div className="grid items-center gap-10 md:grid-cols-2">
        <div>
          <span className="inline-block rounded-full bg-earth-100 px-4 py-1 text-sm text-earth-700">Generator nota untuk UMKM Indonesia</span>
          <h1 className="mt-6 text-4xl font-bold leading-tight md:text-5xl">Buat Nota Usaha dalam Hitungan Detik.</h1>
          <p className="mt-5 text-lg text-earth-700">Generator nota gratis untuk laundry, bengkel, toko, katering, dan berbagai jenis UMKM lainnya.</p>
          <div className="mt-8 flex flex-wrap gap-4">
            <Link href="#generator" className="rounded-full bg-earth-600 px-6 py-3 font-semibold text-white">Buat Nota Sekarang</Link>
            <Link href="/upgrade" className="rounded-full border border-earth-300 px-6 py-3 font-semibold text-earth-700">Lihat Harga</Link>
          </div>
        </div>
        <div className="rounded-3xl border border-earth-200 bg-white p-6">
          <div className="rounded-2xl bg-earth-100 p-6">
            <div className="flex justify-between">
              <div>
                <div className="text-sm text-earth-700">Contoh nota</div>
                <div className="text-xl font-bold">Laundry Bersih</div>
              </div>
              <div className="h-fit rounded-full bg-earth-600 px-3 py-1 text-xs text-white">Lunas</div>
            </div>
            <div className="mt-6 space-y-3 text-sm">
              <div className="flex justify-between"><span>Cuci kering 3 kg</span><span>Rp45.000</span></div>
              <div className="flex justify-between"><span>Setrika 2 kg</span><span>Rp30.000</span></div>
              <div className="flex justify-between border-t border-earth-200 pt-3 font-semibold"><span>Total</span><span>Rp75.000</span></div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
