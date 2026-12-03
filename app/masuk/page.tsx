"use client";
import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

export default function MasukPage() {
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
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    if (error) { setError(error.message); return; }
    router.push("/akun");
    router.refresh();
    setLoading(false);
  };

  return (
    <section className="mx-auto max-w-md px-4 py-16">
      <h1 className="text-3xl font-bold">Masuk</h1>
      <form onSubmit={submit} className="mt-8 space-y-4 rounded-2xl border border-earth-200 bg-white p-6">
        <input className="w-full rounded-xl border border-earth-200 px-4 py-2.5" placeholder="Email" type="email" value={email} onChange={(e) => setEmail(e.target.value)} required />
        <input className="w-full rounded-xl border border-earth-200 px-4 py-2.5" placeholder="Password" type="password" value={password} onChange={(e) => setPassword(e.target.value)} required minLength={6} />
        {error && <p className="text-sm text-red-600">{error}</p>}
        {message && <p className="text-sm text-green-700">{message}</p>}
        <button disabled={loading} className="w-full rounded-xl bg-earth-600 py-3 font-semibold text-white">{loading ? "Memproses..." : "Masuk"}</button>
        <p className="text-center text-sm text-earth-700">Belum punya akun? <Link href="/daftar" className="font-semibold underline">Daftar</Link></p>
      </form>
    </section>
  );
}
