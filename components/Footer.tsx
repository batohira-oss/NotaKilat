import Link from "next/link";

export default function Footer() {
  return (
    <footer className="no-print border-t border-earth-200 bg-white">
      <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 md:grid-cols-4">
        <div>
          <div className="font-bold text-earth-800">NotaKilat</div>
          <p className="mt-3 text-sm text-earth-700">Generator nota digital untuk UMKM Indonesia.</p>
        </div>
        <div>
          <h3 className="font-semibold">Produk</h3>
          <ul className="mt-3 space-y-2 text-sm text-earth-700">
            <li><Link href="/nota">Buat Nota</Link></li>
            <li><Link href="/kategori">Kategori</Link></li>
            <li><Link href="/upgrade">Harga</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Perusahaan</h3>
          <ul className="mt-3 space-y-2 text-sm text-earth-700">
            <li><Link href="/tentang">Tentang</Link></li>
            <li><Link href="/kontak">Kontak</Link></li>
          </ul>
        </div>
        <div>
          <h3 className="font-semibold">Legal</h3>
          <ul className="mt-3 space-y-2 text-sm text-earth-700">
            <li><Link href="/kebijakan-privasi">Kebijakan Privasi</Link></li>
            <li><Link href="/syarat-ketentuan">Syarat dan Ketentuan</Link></li>
          </ul>
        </div>
      </div>
      <div className="border-t border-earth-200 py-6 text-center text-sm text-earth-700">
        &copy; {new Date().getFullYear()} NotaKilat
      </div>
    </footer>
  );
}
