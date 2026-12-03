import type { Metadata } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "https://notakilat.id";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: "NotaKilat - Buat Nota Usaha dalam Hitungan Detik", template: "%s | NotaKilat" },
  description: "Generator nota digital untuk UMKM Indonesia: laundry, bengkel, toko, katering, dan lainnya. Cetak, unduh PDF/PNG, dan bagikan via WhatsApp.",
  openGraph: { type: "website", locale: "id_ID", siteName: "NotaKilat", url: siteUrl },
  robots: { index: true, follow: true }
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="id">
      <body className="flex min-h-screen flex-col">
        <Navbar />
        <main className="flex-1">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
