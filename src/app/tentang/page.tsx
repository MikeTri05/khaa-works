import Link from "next/link";
import KotakProduk from "@/components/katalog/kotak-produk";
import Kaki from "@/components/merek/kaki";
import Kepala from "@/components/merek/kepala";
import { daftarProduk } from "@/data/produk";
import { metadataHalaman } from "@/lib/metadata";
import { TIKTOK } from "@/lib/situs";
import { linkWa, PESAN_UMUM } from "@/lib/wa";

export const metadata = metadataHalaman(
  "Tentang",
  "Khaa Works dibuat dan dijalankan oleh Michael Zai dari Medan. Kenali cara kerjanya dan cara menghubunginya.",
  "/tentang",
);

const CARA_KERJA = [
  { judul: "Harga ditulis di depan", isi: "Paket dan isinya bisa dibaca sebelum kamu menghubungi kami." },
  { judul: "Bisa dicoba dulu", isi: "Semua template undangan punya demo, dan Khaa Kos gratis sampai 5 kamar." },
  { judul: "Datamu bukan dagangan", isi: "Kami tidak menjual data dan tidak memakainya untuk iklan." },
];

export default function HalamanTentang() {
  return (
    <>
      <div className="bg-tinta text-white">
        <Kepala />
        <section className="px-5 pb-[clamp(56px,7vw,100px)] pt-[clamp(44px,6vw,80px)] md:px-[5vw] xl:px-[72px]">
          <div className="mx-auto max-w-[1216px]">
            <h1 className="max-w-[900px] text-balance font-judul text-[clamp(42px,5.6vw,78px)] font-bold leading-none tracking-[-0.035em]">
              Kamu chat langsung dengan pembuatnya
            </h1>
            <p className="mt-7 max-w-[600px] text-pretty text-[clamp(18px,1.5vw,20px)] text-lembut">
              Khaa Works dibuat dan dijalankan oleh Michael Zai dari Medan. Yang membalas pesanmu, mengerjakan undanganmu, dan
              memperbaiki aplikasinya adalah orang yang sama.
            </p>
          </div>
        </section>
      </div>

      <main>
        <section className="px-5 py-[clamp(56px,7vw,100px)] md:px-[5vw] xl:px-[72px]">
          <div className="mx-auto max-w-[1216px]">
            <h2 className="font-judul text-[clamp(32px,3.6vw,48px)] font-bold leading-[1.05] tracking-[-0.03em]">Cara kami bekerja</h2>
            <ul className="mt-10 grid gap-x-14 gap-y-9 md:grid-cols-3">
              {CARA_KERJA.map((c) => (
                <li key={c.judul} className="border-t-2 border-tinta pt-5">
                  <h3 className="font-judul text-[22px] font-bold leading-tight">{c.judul}</h3>
                  <p className="mt-2 text-pretty text-redup">{c.isi}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-white px-5 py-[clamp(56px,7vw,100px)] md:px-[5vw] xl:px-[72px]">
          <div className="mx-auto max-w-[1216px]">
            <div className="flex flex-wrap items-end justify-between gap-x-10 gap-y-3">
              <h2 className="font-judul text-[clamp(32px,3.6vw,48px)] font-bold leading-[1.05] tracking-[-0.03em]">Yang sudah dan sedang dibuat</h2>
              <Link href="/produk" className="py-2.5 font-semibold text-ungu underline underline-offset-4 hover:text-ungu-tua">
                Buka katalog
              </Link>
            </div>
            <ul className="mt-10 grid grid-cols-2 gap-x-6 gap-y-9 md:grid-cols-4">
              {daftarProduk.map((p) => (
                <li key={p.slug}>
                  <span className="block overflow-hidden rounded-[19%]">
                    <KotakProduk kotak={p.kotak} ukuran="(min-width: 768px) 280px, 45vw" />
                  </span>
                  <h3 className="mt-4 font-semibold leading-snug">{p.nama}</h3>
                  <p className="text-redup">{p.status === "segera" ? "Segera hadir" : "Sudah bisa dipakai"}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>
      </main>

      <footer className="bg-tinta px-5 pb-9 pt-[clamp(56px,7vw,100px)] text-white md:px-[5vw] xl:px-[72px]">
        <div className="mx-auto max-w-[1216px]">
          <div className="mb-[clamp(56px,7vw,88px)]">
            <h2 className="font-judul text-[clamp(38px,4.8vw,66px)] font-bold leading-none tracking-[-0.035em]">Hubungi Khaa Works</h2>
            <div className="mt-8 flex flex-wrap gap-3.5">
              <a
                href={linkWa(PESAN_UMUM)}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[14px] bg-lime px-7 py-[15px] font-semibold text-tinta hover:brightness-95"
              >
                Chat WhatsApp
              </a>
              <a
                href={TIKTOK}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-[14px] border-[1.5px] border-tepi px-[26px] py-[13.5px] font-semibold hover:bg-white/10"
              >
                TikTok @khaa.works
              </a>
            </div>
          </div>
          <Kaki />
        </div>
      </footer>
    </>
  );
}
