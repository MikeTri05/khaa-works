# Khaa Works

Situs resmi Khaa Works untuk khaaworks.com. Next.js, TypeScript, dan Tailwind CSS. Semua halaman statis, tanpa database.

## Menjalankan

1. `pnpm install`
2. Salin `.env.example` menjadi `.env.local`, lalu isi nomor WhatsApp usaha.
3. `pnpm dev`, lalu buka http://localhost:3000

Sebelum push, jalankan `pnpm lint` dan `pnpm build`.

## Mengubah isi

| Yang diubah | Berkas |
| --- | --- |
| Menambah atau mengubah produk di katalog | `src/data/produk.ts` |
| Harga, isi paket, dan template undangan | `src/data/undangan.ts` |
| Tanya jawab di beranda | `src/data/tanya-jawab.ts` |
| Alamat situs dan TikTok | `src/lib/situs.ts` |
| Warna | `src/app/globals.css` |

Harga undangan juga tertulis di repo Undangan-Digital. Ubah keduanya bersamaan.

## Di Vercel

Isi `NEXT_PUBLIC_WA_ADMIN` di Environment Variables. Tanpa nomor yang benar, build sengaja berhenti supaya tombol pesan tidak tayang dalam keadaan rusak.
