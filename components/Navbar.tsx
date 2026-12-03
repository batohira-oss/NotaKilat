"use client";
import Link from "next/link";
import { useEffect, useState } from "react";
import { Menu, X } from "lucide-react";
import { supabase, isSupabaseConfigured } from "@/lib/supabaseClient";

const links = [
  ["/", "Beranda"],
  ["/nota", "Buat Nota"],
  ["/kategori", "Kategori"],
  ["/upgrade", "Harga"],
  ["/akun", "Akun"]
];

export default function Navbar() {
  const [open, setOpen] = useState(false);
  const [email, setEmail] = useState<string | null>(null);

  useEffect(() => {
    if (!isSupabaseConfigured) return;
    supabase.auth.getUser().then(({ data }) => setEmail(data.user?.email || null));
  }, []);

  const logout = async () => {
    await supabase.auth.signOut();
    window.location.href = "/";
  };

  return (
    <header className="no-print sticky top-0 z-50 border-b border-earth-200 bg-earth-50/90 backdrop-blur">
      <nav className="mx-auto flex max-w-6xl items-center justify-between px-4 py-4">
        <Link href="/" className="flex items-center gap-2 font-bold text-earth-800">
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-earth-600 text-white">N</span>
          NotaKilat
        </Link>
        <div className="hidden items-center gap-5 md:flex">
          {links.map(([href, label]) => (
            <Link key={href} href={href} className="text-sm font-medium text-earth-700 hover:text-earth-900">{label}</Link>
          ))}
          {email ? (
            <button onClick={logout} className="text-sm font-medium text-earth-700">Keluar</button>
          ) : (
            <Link href="/masuk" className="rounded-full bg-earth-600 px-5 py-2 text-sm font-semibold text-white">Masuk</Link>
          )}
        </div>
        <button className="md:hidden" onClick={() => setOpen(!open)} aria-label="Menu">
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>
      {open && (
        <div className="border-t border-earth-200 bg-white px-4 py-4 md:hidden">
          {links.map(([href, label]) => (
            <Link key={href} href={href} onClick={() => setOpen(false)} className="block py-2 text-earth-700">{label}</Link>
          ))}
          {email ? (
            <button onClick={logout} className="block py-2 text-earth-700">Keluar</button>
          ) : (
            <Link href="/masuk" onClick={() => setOpen(false)} className="block py-2 text-earth-700">Masuk</Link>
          )}
        </div>
      )}
    </header>
  );
}
