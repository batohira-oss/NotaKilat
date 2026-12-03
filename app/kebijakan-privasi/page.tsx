export const metadata = {
  title: "Kebijakan Privasi",
  description: "Kebijakan privasi NotaKilat."
};

export default function Page() {
  return (
    <section className="mx-auto max-w-3xl px-4 py-16">
      <h1 className="text-4xl font-bold">Kebijakan Privasi</h1>
      <p className="mt-6 text-earth-700">Generator nota dapat dipakai tanpa akun, dan data yang Anda isi diproses di browser Anda. Jika Anda membuat akun dan menyimpan nota, kami menyimpan email, data profil, dan nota Anda di basis data Supabase.</p>
      <p className="mt-6 text-earth-700">Pembayaran Premium diproses oleh penyedia pembayaran pihak ketiga (Midtrans). Kami tidak menyimpan data kartu atau dompet digital Anda.</p>
      <p className="mt-6 text-earth-700">Anda dapat meminta penghapusan akun dan data melalui halaman Kontak.</p>
    </section>
  );
}
