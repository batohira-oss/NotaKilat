"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

export default function DaftarPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(""); setMessage("");
    if (!isSupabaseConfigured) {
      setError("Supabase belum dikonfigurasi. Isi file .env.local terlebih dahulu.");
      return;
    }
    setLoading(true);
    const { error } = await supabase.auth.signUp({ email, password, options: { emailRedirectTo: `${location.origin}/masuk` } });
    if (error) { setError(error.message); return; }
    setMessage("Pendaftaran berhasil. Cek email untuk verifikasi (jika diaktifkan), lalu masuk.");
    setLoading(false);
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-3xl font-bold">Daftar</h1>
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border border-earth-200 bg-white p-6">
        <input className="w-full rounded-xl border border-earth-200 px-4 py-2.5" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full rounded-xl border border-earth-200 px-4 py-2.5" placeholder="Password (min. 6 karakter)" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        {message && <p className="text-sm text-green-700">{message}</p>}
        <button disabled={loading} className="w-full rounded-xl bg-earth-600 py-3 font-semibold text-white">{loading ? "Memproses..." : "Daftar"}</button>
        <p className="text-center text-sm text-earth-700">Sudah punya akun? <Link href="/masuk" className="font-semibold underline">Masuk</Link></p>
      </form>
    </section>
  );
}
