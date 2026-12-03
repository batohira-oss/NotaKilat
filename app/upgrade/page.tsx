"use client";
import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

const plans = [
  { id: "premium_1bulan", name: "Premium 1 Bulan", price: 29000, limit: 100 },
  { id: "premium_3bulan", name: "Premium 3 Bulan", price: 79000, limit: 100 },
  { id: "premium_1tahun", name: "Premium 1 Tahun", price: 249000, limit: 100 }
];

export default function UpgradePage() {
  const router = useRouter();
  const [qris, setQris] = useState<string | null>(null);
  const [selected, setSelected] = useState(plans[0]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured) return;
      const { data } = await supabase.from("app_settings").select("value").eq("key", "qris_image").maybeSingle();
      setQris(data?.value || null);
    })();
  }, []);

  const pay = async () => {
    setError("");
    if (!isSupabaseConfigured) { setError("Supabase belum dikonfigurasi."); return; }
    const { data: { session } } = await supabase.auth.getSession();
    if (!session) { router.push("/masuk"); return; }
    setLoading(true);
    const res = await fetch("/api/payment/create", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${session.access_token}` },
      body: JSON.stringify({ plan: selected.id })
    });
    const json = await res.json();
    setLoading(false);
    if (!res.ok) { setError(json.error || "Gagal membuat pembayaran."); return; }
    if (json.redirect_url) window.location.href = json.redirect_url;
  };

  return (
    <section className="mx-auto max-w-4xl px-4 py-12">
      <h1 className="text-4xl font-bold">Paket dan Harga</h1>
      <p className="mt-4 text-earth-700">Akun gratis menyimpan 10 nota per bulan. Premium memberi kuota 100 nota per bulan. Semua harga dalam Rupiah (IDR).</p>
      <div className="mt-10 grid gap-6 md:grid-cols-3">
        {plans.map((p) => (
          <button key={p.id} onClick={() => setSelected(p)} className={`rounded-2xl border bg-white p-6 text-left ${selected.id === p.id ? "border-earth-600 ring-2 ring-earth-300" : "border-earth-200"}`}>
            <div className="font-semibold">{p.name}</div>
            <div className="mt-2 text-2xl font-bold">Rp{p.price.toLocaleString("id-ID")}</div>
            <div className="mt-2 text-sm text-earth-700">Kuota {p.limit} nota/bulan</div>
          </button>
        ))}
      </div>
      <div className="mt-10 rounded-2xl border border-earth-200 bg-white p-6">
        <h2 className="text-lg font-semibold">Pembayaran QRIS</h2>
        {qris && (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={qris} alt="QRIS pembayaran" className="mt-4 w-56 rounded-xl border border-earth-200" />
        )}
        <button onClick={pay} disabled={loading} className="mt-6 rounded-full bg-earth-600 px-6 py-3 font-semibold text-white">
          {loading ? "Memproses..." : `Bayar ${selected.name} dengan QRIS`}
        </button>
        {error && <p className="mt-3 text-sm text-red-600">{error}</p>}
        <p className="mt-4 text-sm text-earth-700">Anda perlu masuk untuk membayar. Setelah pembayaran QRIS terverifikasi otomatis, paket Premium aktif.</p>
      </div>
    </section>
  );
}
