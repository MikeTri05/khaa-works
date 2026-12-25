import { paketUndangan } from "@/data/undangan";
import { rupiah } from "@/lib/format";
import { ALAMAT_KOS } from "@/lib/situs";
import { skemaDaftarProduk } from "@/lib/skema-produk";

// =====================================================
// UBAH DI SINI untuk menambah atau mengubah produk.
// Kalau ada isian yang salah, pnpm build akan berhenti dan menyebutkan sebabnya.
//
// jenis : dibuatkan | aplikasi | unduhan | karya (dipajang, tidak dijual)
// status: tersedia | segera
// =====================================================
export const daftarProduk = skemaDaftarProduk.parse([
  {
    slug: "undangan-digital",
    nama: "Undangan Digital",
    jenis: "dibuatkan",
    status: "tersedia",
    ringkas: "Undangan pernikahan dengan nama tamu di setiap link, RSVP, dan amplop digital.",
    harga: `Mulai ${rupiah(Math.min(...paketUndangan.map((p) => p.harga)))}`,
    ajakan: { label: "Lihat dan pesan", href: "/produk/undangan-digital" },
    kotak: { jenis: "gambar", src: "/produk/undangan/amplop.webp" },
  },
  {
    slug: "khaa-kos",
    nama: "Khaa Kos",
    jenis: "aplikasi",
    status: "tersedia",
    ringkas: "Catatan kamar, penghuni, dan tagihan kos dalam satu layar.",
    harga: "Gratis sampai 5 kamar",
    ajakan: { label: "Coba gratis", href: ALAMAT_KOS },
    kotak: { jenis: "kamar" },
  },
  {
    slug: "dompetku",
    nama: "DompetKu",
    jenis: "aplikasi",
    status: "segera",
    ringkas: "Catatan pemasukan dan pengeluaran bulanan di HP, tetap jalan tanpa internet.",
    kotak: { jenis: "gambar", src: "/produk/dompetku.webp" },
  },
  {
    slug: "sistem-booking",
    nama: "Sistem Booking",
    jenis: "aplikasi",
    status: "segera",
    ringkas: "Catatan booking dan antrian pelanggan untuk pemilik usaha.",
    kotak: { jenis: "antrian" },
  },
]);

export const produkSegera = daftarProduk.filter((p) => p.status === "segera");
