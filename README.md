# NotaKilat

Generator nota digital untuk UMKM Indonesia: 20 kategori usaha, login email, kuota gratis 10 nota/bulan, halaman upgrade, QRIS Midtrans, dan dashboard admin.

## Menjalankan di VS Code (Windows)

1. Ekstrak ZIP, lalu buka foldernya di VS Code (File > Open Folder). Pastikan yang dibuka adalah folder yang berisi `package.json`.
2. Buka Terminal (Ctrl + `) lalu jalankan:

```bash
npm install
npm run dev
```

3. Buka http://localhost:3000.

Tanpa mengisi Supabase pun, halaman utama, 20 kategori, generator, PNG/PDF, cetak, WhatsApp, dan SEO sudah bisa dicoba. Login, simpan nota, dan pembayaran baru aktif setelah env diisi.

## Aktifkan login dan penyimpanan (Supabase)

1. Buat project di supabase.com.
2. SQL Editor > New query > tempel isi `supabase/schema.sql` > Run.
3. Buka Project Settings > API, lalu salin ke `.env.local`:
   - `NEXT_PUBLIC_SUPABASE_URL`
   - `NEXT_PUBLIC_SUPABASE_ANON_KEY`
   - `SUPABASE_SERVICE_ROLE_KEY` (rahasia, jangan dibagikan)
4. Authentication > Providers: pastikan Email aktif. Saat uji lokal, Anda boleh mematikan Confirm email agar tidak perlu verifikasi.
5. Restart server (Ctrl + C, lalu `npm run dev`).
6. Daftar di /daftar, lalu jadikan diri Anda admin lewat SQL:

```sql
update public.profiles set role = 'admin' where email = 'email-anda@example.com';
```

7. Buka /admin.

## Aktifkan QRIS otomatis (Midtrans)

1. Setelah akun Midtrans disetujui, isi `MIDTRANS_SERVER_KEY` dan `MIDTRANS_CLIENT_KEY` di env.
2. Atur Payment Notification URL di dashboard Midtrans ke `https://DOMAIN-ANDA/api/payment/webhook`.
3. Webhook memverifikasi signature, lalu otomatis mengubah pembayaran menjadi `paid` dan mengaktifkan Premium.

QRIS statis (foto) bisa ditempel lewat /admin, tetapi tidak bisa memicu pengecekan otomatis. Gunakan tombol QRIS dinamis untuk verifikasi otomatis.

## Deploy ke Vercel

1. Upload proyek ke GitHub, lalu import di vercel.com.
2. Isi environment variables yang sama dengan `.env.local`, dan set `NEXT_PUBLIC_SITE_URL` ke URL Vercel Anda.
3. Deploy. Anda bisa memakai link `.vercel.app` untuk pendaftaran Midtrans, lalu sambungkan domain sendiri nanti.

## Menambah kategori

Tambahkan satu objek di `lib/categories.ts`. Halaman, SEO, sitemap, dan form akan mengikuti otomatis.

## Catatan

- URL kategori `/nota-laundry` dipetakan lewat `rewrites` di `next.config.mjs` ke `app/nota/[category]`.
- Peringatan "Next.js is outdated" hanya informasi dan tidak menghentikan aplikasi.
