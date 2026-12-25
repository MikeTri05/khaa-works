import { ALAMAT_UNDANGAN } from "@/lib/situs";

// Kalau harga berubah, ubah juga di repo Undangan-Digital (src/app/page.tsx).
export const paketUndangan = [
  {
    nama: "Basic",
    harga: 49000,
    catatan: "Untuk undangan simpel dan cepat.",
    singkat: "Nama tamu, RSVP, amplop digital, peta. Aktif 3 bulan.",
    isi: [
      "Satu template pilihan",
      "Nama tamu di setiap link",
      "RSVP dan buku ucapan",
      "Amplop digital",
      "Peta lokasi dan simpan ke kalender",
      "Aktif 3 bulan",
    ],
    utama: false,
  },
  {
    nama: "Premium",
    harga: 99000,
    catatan: "Paling lengkap untuk kebanyakan pasangan.",
    singkat: "Tambah galeri, musik, kisah cinta, rekap tamu. Aktif 6 bulan.",
    isi: [
      "Semua fitur Basic",
      "Galeri foto berjalan",
      "Musik latar pilihan",
      "Kisah cinta dan live streaming",
      "Rekap tamu dan RSVP",
      "Aktif 6 bulan",
    ],
    utama: true,
  },
  {
    nama: "Eksklusif",
    harga: 149000,
    catatan: "Untuk acara besar dengan banyak tamu.",
    singkat: "Tambah QR check-in dan rekap kehadiran. Aktif 12 bulan.",
    isi: [
      "Semua fitur Premium",
      "QR check-in untuk setiap tamu",
      "Halaman pemindai penerima tamu",
      "Rekap kehadiran langsung",
      "Revisi prioritas",
      "Aktif 12 bulan",
    ],
    utama: false,
  },
];

const demo = (slug: string) => `${ALAMAT_UNDANGAN}/u/${slug}?to=Tamu%20Undangan`;

export const templateUndangan = [
  { id: "elegan", nama: "Elegan Klasik", isi: "Gelap dan emas dengan huruf serif klasik.", demo: demo("demo-elegan-klasik") },
  { id: "surat", nama: "Surat & Scrapbook", isi: "Amplop bersegel, foto polaroid, dan kartu balasan.", demo: demo("demo-floral") },
  { id: "nias", nama: "Nias", isi: "Mahkota Ni'ohulayo dan motif Nias yang bermakna.", demo: demo("demo-nias") },
  { id: "tionghoa", nama: "Tionghoa", isi: "Pintu istana yang terbuka, lentera, dan angpao digital.", demo: demo("demo-tionghoa") },
  { id: "story", nama: "Story", isi: "Ketuk untuk lanjut, seperti Instagram Story.", demo: demo("demo-story") },
] as const;
