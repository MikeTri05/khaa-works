import type { Metadata } from "next";
import Link from "next/link";
import Kepala from "@/components/merek/kepala";

export const metadata: Metadata = { title: "Halaman tidak ditemukan" };

export default function TidakDitemukan() {
  return (
    <div className="flex min-h-dvh flex-col bg-tinta text-white">
      <Kepala />
      <main className="grid flex-1 place-items-center px-5 py-16">
        <div className="max-w-[560px]">
          <p className="w-max rounded-[19%] bg-bata px-6 py-5 font-judul text-5xl font-bold leading-none tracking-[-0.03em] text-tinta">404</p>
          <h1 className="mt-8 font-judul text-[clamp(38px,6vw,60px)] font-bold leading-none tracking-[-0.035em]">Kotak ini kosong</h1>
          <p className="mt-5 text-lg text-lembut">Alamat yang kamu buka tidak ada. Mungkin salah ketik, atau halamannya sudah dipindah.</p>
          <div className="mt-8 flex flex-wrap gap-3.5">
            <Link href="/produk" className="rounded-[14px] bg-lime px-7 py-[15px] font-semibold text-tinta hover:brightness-95">
              Lihat semua produk
            </Link>
            <Link href="/" className="rounded-[14px] border-[1.5px] border-tepi px-[26px] py-[13.5px] font-semibold hover:bg-white/10">
              Ke beranda
            </Link>
          </div>
        </div>
      </main>
    </div>
  );
}
