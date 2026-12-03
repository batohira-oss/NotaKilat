"use client";
import { useEffect, useState, useCallback } from "react";
import { useRouter } from "next/navigation";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

export default function AdminPage() {
  const router = useRouter();
  const [ready, setReady] = useState(false);
  const [payments, setPayments] = useState<any[]>([]);
  const [qris, setQris] = useState("");
  const [message, setMessage] = useState("");

  const token = async () => (await supabase.auth.getSession()).data.session?.access_token || "";

  const loadPayments = useCallback(async () => {
    const res = await fetch("/api/admin/payments", { headers: { Authorization: `Bearer ${await token()}` } });
    const json = await res.json();
    if (res.ok) setPayments(json.payments || []);
  }, []);

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured) return;
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/masuk"); return; }
      const { data: p } = await supabase.from("profiles").select("role").eq("id", user.id).single();
      if (p?.role !== "admin") { router.push("/"); return; }
      const { data: s } = await supabase.from("app_settings").select("value").eq("key", "qris_image").maybeSingle();
      setQris(s?.value || "");
      await loadPayments();
      setReady(true);
    })();
  }, [router, loadPayments]);

  const saveQris = async () => {
    const res = await fetch("/api/admin/settings", {
      method: "POST",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${await token()}` },
      body: JSON.stringify({ qrisImage: qris })
    });
    setMessage(res.ok ? "QRIS disimpan." : "Gagal menyimpan QRIS.");
  };

  const setStatus = async (id: string, status: string) => {
    await fetch("/api/admin/payments", {
      method: "PATCH",
      headers: { "Content-Type": "application/json", Authorization: `Bearer ${await token()}` },
      body: JSON.stringify({ id, status })
    });
    await loadPayments();
  };

  if (!ready) return <section className="mx-auto max-w-6xl px-4 py-16">Memuat atau tidak punya akses admin...</section>;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <h1 className="text-3xl font-bold">Dashboard Admin</h1>
      <div className="mt-8 rounded-2xl border border-earth-200 bg-white p-6">
        <h2 className="font-semibold">Gambar QRIS</h2>
        <p className="mt-2 text-sm text-earth-700">Tempel URL gambar QRIS Anda (misalnya dari Supabase Storage yang public).</p>
        <input className="mt-4 w-full rounded-xl border border-earth-200 px-4 py-2.5" placeholder="https://.../qris.png" value={qris} onChange={(e) => setQris(e.target.value)} />
        <button onClick={saveQris} className="mt-4 rounded-full bg-earth-600 px-5 py-2 font-semibold text-white">Simpan QRIS</button>
        {message && <p className="mt-3 text-sm text-green-700">{message}</p>}
      </div>
      <h2 className="mt-12 text-2xl font-bold">Pembayaran</h2>
      <div className="mt-6 space-y-4">
        {payments.length === 0 && <p className="text-earth-700">Belum ada pembayaran.</p>}
        {payments.map((p) => (
          <div key={p.id} className="flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-earth-200 bg-white p-5">
            <div>
              <div className="font-semibold">{p.plan}</div>
              <div className="text-sm text-earth-700">Rp{Number(p.amount).toLocaleString("id-ID")} - {p.status}</div>
            </div>
            <div className="flex gap-2">
              <button onClick={() => setStatus(p.id, "paid")} className="rounded-full bg-green-600 px-4 py-2 text-sm font-semibold text-white">Tandai Lunas</button>
              <button onClick={() => setStatus(p.id, "failed")} className="rounded-full border border-earth-300 px-4 py-2 text-sm font-semibold">Tolak</button>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
