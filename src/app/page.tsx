import type { Metadata } from "next";
import Link from "next/link";
import BlokK from "@/components/beranda/blok-k";
import CaraMulai from "@/components/beranda/cara-mulai";
import Harga from "@/components/beranda/harga";
import KartuKos from "@/components/beranda/kartu-kos";
import KartuUndangan from "@/components/beranda/kartu-undangan";
import SegeraHadir from "@/components/beranda/segera-hadir";
import TanyaJawab from "@/components/beranda/tanya-jawab";
import Kaki from "@/components/merek/kaki";
import Kepala from "@/components/merek/kepala";
import { metadataHalaman } from "@/lib/metadata";
import { linkWa, PESAN_UMUM } from "@/lib/wa";

const JUDUL = "Khaa Works · Undangan digital, aplikasi kos, dan lainnya";

export const metadata: Metadata = {
  ...metadataHalaman(
    JUDUL,
    "Khaa Works membuat undangan digital, aplikasi pencatatan kos, dan produk digital lain yang langsung bisa dipakai dari HP.",
    "/",
  ),
  title: { absolute: JUDUL },
};

export default function Beranda() {
  return (
    <>
      <div className="bg-tinta">
        <Kepala />
        <section className="overflow-x-clip px-5 pb-[clamp(64px,8vw,116px)] pt-[clamp(44px,6vw,84px)] text-white md:px-[5vw] xl:px-[72px]">
          <div className="mx-auto grid max-w-[1216px] items-center gap-14 lg:grid-cols-2">
            <div>
              <h1 className="text-balance font-judul text-[clamp(46px,6.1vw,84px)] font-bold leading-[0.98] tracking-[-0.035em]">
                Urusan yang repot, beres dari HP.
              </h1>
              <p className="mt-7 max-w-[480px] text-pretty text-[clamp(18px,1.5vw,20px)] text-lembut">
                Khaa Works membuat undangan digital, catatan kos, dan produk lain yang langsung bisa dipakai tanpa belajar lama.
              </p>
              <div className="mt-9 flex flex-wrap gap-3.5">
                <a href="#produk" className="rounded-[14px] bg-lime px-7 py-[15px] font-semibold text-tinta hover:brightness-95">
                  Lihat produk
                </a>
                <a
                  href={linkWa(PESAN_UMUM)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="rounded-[14px] border-[1.5px] border-tepi px-[26px] py-[13.5px] font-semibold hover:bg-white/10"
                >
                  Chat WhatsApp
                </a>
              </div>
            </div>
            <BlokK />
          </div>
        </section>
      </div>

      <main>
        <section id="produk" className="scroll-mt-4 px-5 py-[clamp(64px,8vw,112px)] md:px-[5vw] xl:px-[72px]">
          <div className="mx-auto max-w-[1216px]">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-4">
              <h2 className="font-judul text-[clamp(34px,4vw,54px)] font-bold leading-[1.05] tracking-[-0.03em]">Pilih yang kamu perlukan</h2>
              <Link href="/produk" className="py-2.5 font-semibold text-ungu underline underline-offset-4 hover:text-ungu-tua">
                Buka katalog lengkap
              </Link>
            </div>
            <div className="mt-11 grid gap-6 lg:grid-cols-[1.21fr_1fr]">
              <KartuUndangan />
              <KartuKos />
              <SegeraHadir />
            </div>
          </div>
        </section>
        <CaraMulai />
        <Harga />
        <TanyaJawab />
      </main>

      <footer className="bg-tinta px-5 pb-9 pt-[clamp(64px,8vw,112px)] text-white md:px-[5vw] xl:px-[72px]">
        <div className="mx-auto max-w-[1216px]">
          <div className="mb-[clamp(56px,7vw,96px)] flex flex-wrap items-center justify-between gap-x-14 gap-y-8">
            <h2 className="font-judul text-[clamp(42px,5.6vw,76px)] font-bold leading-none tracking-[-0.035em]">Mulai dari satu chat.</h2>
            <a
              href={linkWa(PESAN_UMUM)}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[14px] bg-lime px-8 py-[17px] text-lg font-semibold text-tinta hover:brightness-95"
            >
              Chat WhatsApp
            </a>
          </div>
          <Kaki />
        </div>
      </footer>
    </>
  );
}
