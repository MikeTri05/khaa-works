import Link from "next/link";
import HalamanDokumen from "@/components/merek/halaman-dokumen";
import { metadataHalaman } from "@/lib/metadata";
import { ALAMAT_KOS } from "@/lib/situs";
import { linkWa } from "@/lib/wa";

export const metadata = metadataHalaman(
  "Syarat Pemesanan",
  "Aturan pemesanan Undangan Digital Khaa Works: harga, pengerjaan, revisi, masa aktif, dan pembatalan.",
  "/syarat",
);

export default function HalamanSyarat() {
  return (
    <HalamanDokumen
      judul="Syarat Pemesanan"
      berlaku="29 Desember 2026"
      singkatnya={[
        "Harga sesuai paket yang tertulis di situs saat kamu memesan.",
        "Undangan biasanya jadi 1 sampai 2 hari setelah data lengkap.",
        "Batal sebelum dikerjakan, uangmu kembali penuh.",
        "Kesalahan dari kami diperbaiki tanpa biaya.",
      ]}
    >
      <h2>Cakupan</h2>
      <p>
        Syarat ini berlaku untuk pemesanan Undangan Digital. Pemakaian Khaa Kos mengikuti{" "}
        <a href={`${ALAMAT_KOS}/syarat`}>Syarat dan Ketentuan Khaa Kos</a>.
      </p>

      <h2>Harga dan pembayaran</h2>
      <ul>
        <li>
          Harga dan isi paket tertulis di <Link href="/produk/undangan-digital#paket">halaman Undangan Digital</Link>. Yang berlaku
          adalah harga saat kamu memesan.
        </li>
        <li>Pembayaran lewat transfer bank atau e-wallet. Rekening tujuan dan waktunya kami kirim di WhatsApp sebelum pengerjaan dimulai.</li>
      </ul>

      <h2>Pengerjaan</h2>
      <ul>
        <li>Pengerjaan dimulai setelah data acara, foto, dan daftar tamu lengkap kami terima.</li>
        <li>Undangan biasanya jadi dalam 1 sampai 2 hari. Kalau butuh lebih lama, kami beri tahu di awal.</li>
        <li>Periksa nama, tanggal, lokasi, dan nomor rekening sebelum link dibagikan ke tamu.</li>
      </ul>

      <h2>Revisi dan masa aktif</h2>
      <ul>
        <li>Jam, lokasi, foto, dan nomor rekening bisa diubah selama undangan masih aktif.</li>
        <li>Masa aktif mengikuti paket: Basic 3 bulan, Premium 6 bulan, Eksklusif 12 bulan.</li>
        <li>Setelah masa aktif habis, undangan tidak bisa dibuka lagi.</li>
      </ul>

      <h2>Pembatalan dan pengembalian uang</h2>
      <ul>
        <li>Batal sebelum pengerjaan dimulai: uang kembali penuh.</li>
        <li>Batal setelah pengerjaan dimulai: uang kembali dikurangi bagian yang sudah dikerjakan. Jumlahnya kami sepakati bersama di WhatsApp.</li>
        <li>Kalau kesalahan berasal dari kami, kami perbaiki tanpa biaya. Kalau tidak bisa diperbaiki, uangmu kembali.</li>
      </ul>

      <h2>Foto, musik, dan data tamu</h2>
      <p>
        Pastikan kamu boleh memakai foto dan musik yang dikirim, dan tamu tidak keberatan namanya dicantumkan. Cara kami menjaga
        data dijelaskan di <Link href="/privasi">Kebijakan Privasi</Link>.
      </p>

      <h2>Gangguan layanan</h2>
      <p>
        Undangan berjalan di layanan internet pihak lain, jadi gangguan sesekali bisa terjadi. Kalau undanganmu tidak bisa dibuka,
        hubungi kami dan kami tangani secepatnya.
      </p>

      <h2>Perubahan syarat</h2>
      <p>
        Syarat ini bisa diperbarui untuk pesanan berikutnya. Pesanan yang sudah berjalan tetap memakai syarat saat kamu memesan.
        Syarat ini mengikuti hukum yang berlaku di Indonesia.
      </p>

      <h2>Hubungi kami</h2>
      <p>
        Ada yang kurang jelas? Tanyakan lewat{" "}
        <a href={linkWa("Halo Khaa Works, saya mau bertanya soal syarat pemesanan.")} target="_blank" rel="noopener noreferrer">
          WhatsApp Khaa Works
        </a>{" "}
        sebelum memesan.
      </p>
    </HalamanDokumen>
  );
}
