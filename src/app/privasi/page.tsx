import HalamanDokumen from "@/components/merek/halaman-dokumen";
import { metadataHalaman } from "@/lib/metadata";
import { ALAMAT_KOS } from "@/lib/situs";
import { linkWa } from "@/lib/wa";

export const metadata = metadataHalaman(
  "Kebijakan Privasi",
  "Data apa yang disimpan Khaa Works, untuk apa dipakai, siapa yang bisa melihatnya, dan cara menghapusnya.",
  "/privasi",
);

export default function HalamanPrivasi() {
  return (
    <HalamanDokumen
      judul="Kebijakan Privasi"
      berlaku="29 Desember 2026"
      singkatnya={[
        "Situs ini tidak meminta data dan tidak memasang cookie.",
        "Data undangan hanya dipakai untuk membuat dan menjalankan undanganmu.",
        "Kami tidak menjual data dan tidak memakainya untuk iklan.",
        "Kamu bisa meminta datamu dihapus kapan saja lewat WhatsApp.",
      ]}
    >
      <h2>Cakupan</h2>
      <p>
        Halaman ini berlaku untuk situs khaaworks.com dan layanan Undangan Digital. Khaa Kos punya aturannya sendiri di{" "}
        <a href={`${ALAMAT_KOS}/privasi`}>Kebijakan Privasi Khaa Kos</a>.
      </p>

      <h2>Saat kamu membuka situs ini</h2>
      <p>
        Situs ini tidak punya formulir, akun, atau cookie. Penyedia hosting kami, Vercel, dapat mencatat data teknis seperti
        alamat IP untuk menjalankan dan mengamankan situs. Kami juga memakai Vercel Web Analytics untuk menghitung jumlah
        kunjungan dan halaman yang dibuka. Statistik ini tanpa cookie dan tidak dipakai untuk mengenali siapa kamu. Nama yang kamu ketik di contoh undangan hanya tampil di layarmu dan
        tidak dikirim ke kami.
      </p>

      <h2>Saat kamu memesan undangan</h2>
      <p>Pemesanan berlangsung lewat WhatsApp. Untuk membuat undangan, kami menyimpan data yang kamu kirim:</p>
      <ul>
        <li>Nama kedua mempelai dan orang tua, jadwal, serta lokasi acara.</li>
        <li>Foto dan musik.</li>
        <li>Nomor rekening dan alamat kado, kalau kamu memakai fitur amplop digital.</li>
        <li>Nama tamu dan nomor WhatsApp mereka, kalau kamu mengirimkannya.</li>
      </ul>

      <h2>Saat tamu membuka undangan</h2>
      <p>
        Kami menyimpan jawaban kehadiran, jumlah orang, dan ucapan yang diisi tamu. Untuk undangan dengan QR check-in, waktu
        kedatangan tamu juga dicatat.
      </p>

      <h2>Siapa yang bisa melihat</h2>
      <ul>
        <li>
          Undangan yang sudah tayang tidak memakai password. Siapa pun yang mendapat link-nya bisa melihat isinya, termasuk foto,
          nomor rekening, dan ucapan tamu. Bagikan link hanya kepada orang yang kamu undang.
        </li>
        <li>Daftar tamu dan jawaban kehadiran dibuka oleh Khaa Works untuk mengurus undanganmu dan menyiapkan rekapnya untukmu.</li>
        <li>
          Untuk undangan dengan QR check-in, penerima tamu yang memegang PIN bisa melihat nama tamu dan waktu kedatangannya.
        </li>
      </ul>

      <h2>Layanan yang kami pakai</h2>
      <ul>
        <li>Supabase untuk menyimpan data dan foto undangan, dengan server di Singapura.</li>
        <li>Vercel untuk menjalankan situs dan menghitung kunjungan.</li>
        <li>WhatsApp untuk pemesanan dan komunikasi.</li>
      </ul>

      <h2>Menyimpan dan menghapus data</h2>
      <p>
        Undangan tidak bisa dibuka lagi setelah masa aktif paketnya habis. Kamu bisa meminta salinan, perbaikan, atau penghapusan
        data kapan saja. Undangan dihapus beserta foto, daftar tamu, dan ucapannya, lalu tidak bisa dikembalikan.
      </p>
      <p>Tamu juga boleh meminta nama, jawaban, atau ucapannya dihapus.</p>

      <h2>Kalau terjadi kebocoran</h2>
      <p>
        Kalau data pribadimu bocor, kami memberi tahu kamu secara tertulis paling lambat 3&nbsp;×&nbsp;24&nbsp;jam, termasuk data apa yang
        terdampak dan apa yang kami lakukan.
      </p>

      <h2>Hubungi kami</h2>
      <p>
        Kirim pertanyaan atau permintaan soal data lewat{" "}
        <a href={linkWa("Halo Khaa Works, saya mau bertanya soal data saya.")} target="_blank" rel="noopener noreferrer">
          WhatsApp Khaa Works
        </a>
        .
      </p>
    </HalamanDokumen>
  );
}
