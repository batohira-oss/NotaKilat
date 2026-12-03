"use client";
import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";
import { formatRupiah } from "@/lib/format";

export default function AkunPage() {
  const router = useRouter();
  const [profile, setProfile] = useState<any>(null);
  const [invoices, setInvoices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    (async () => {
      if (!isSupabaseConfigured) { setLoading(false); return; }
      const { data: { user } } = await supabase.auth.getUser();
      if (!user) { router.push("/masuk"); return; }
      const { data: p } = await supabase.from("profiles").select("*").eq("id", user.id).single();
      const { data: inv } = await supabase.from("invoices").select("*").order("created_at", { ascending: false }).limit(50);
      setProfile(p);
      setInvoices(inv || []);
      setLoading(false);
    })();
  }, [router]);

  const logout = async () => {
    await supabase.auth.signOut();
    router.push("/");
    router.refresh();
  };

  if (loading) return <section className="mx-auto max-w-6xl px-4 py-16">Memuat...</section>;
  if (!isSupabaseConfigured) return <section className="mx-auto max-w-6xl px-4 py-16">Supabase belum dikonfigurasi. Isi file .env.local lalu restart server.</section>;
  if (!profile) return <section className="mx-auto max-w-6xl px-4 py-16">Profil tidak ditemukan. Pastikan schema.sql sudah dijalankan.</section>;

  return (
    <section className="mx-auto max-w-6xl px-4 py-12">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div><h1 className="text-3xl font-bold">Akun Saya</h1><p className="text-earth-700">{profile.email}</p></div>
        <div className="flex gap-3">
          {profile.role === "admin" && <Link href="/admin" className="rounded-full bg-earth-800 px-5 py-2 font-semibold text-white">Admin</Link>}
          <button onClick={logout} className="rounded-full border border-earth-300 px-5 py-2 font-semibold">Keluar</button>
        </div>
      </div>
      <div className="mt-8 grid gap-6 md:grid-cols-3">
        <div className="rounded-2xl border border-earth-200 bg-white p-6"><div className="text-sm text-earth-700">Paket</div><div className="mt-2 text-2xl font-bold capitalize">{profile.plan}</div></div>
        <div className="rounded-2xl border border-earth-200 bg-white p-6"><div className="text-sm text-earth-700">Kuota nota</div><div className="mt-2 text-2xl font-bold">{profile.notes_limit} / bulan</div></div>
        <div className="rounded-2xl border border-earth-200 bg-white p-6"><Link href="/upgrade" className="inline-block rounded-full bg-earth-600 px-5 py-2 font-semibold text-white">Upgrade Premium</Link></div>
      </div>
      <h2 className="mt-12 text-2xl font-bold">Riwayat Nota</h2>
      <div className="mt-6 space-y-4">
        {invoices.length === 0 && <p className="text-earth-700">Belum ada nota tersimpan.</p>}
        {invoices.map((inv) => (
          <div key={inv.id} className="rounded-2xl border border-earth-200 bg-white p-5">
            <div className="flex justify-between"><span className="font-semibold">{inv.invoice_number}</span><span>{formatRupiah(Number(inv.total))}</span></div>
            <div className="mt-1 text-sm text-earth-700">{inv.category_slug} - {new Date(inv.created_at).toLocaleString("id-ID")}</div>
          </div>
        ))}
      </div>
    </section>
  );
}
