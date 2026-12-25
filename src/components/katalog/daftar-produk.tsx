"use client";

import Link from "next/link";
import { useState } from "react";
import KotakProduk from "@/components/katalog/kotak-produk";
import { TIKTOK } from "@/lib/situs";
import type { JenisProduk, Produk } from "@/lib/skema-produk";

type Saringan = "semua" | "segera" | JenisProduk;

const NAMA_JENIS: Record<JenisProduk, string> = {
  dibuatkan: "Dibuatkan",
  aplikasi: "Aplikasi",
  unduhan: "File unduhan",
  karya: "Karya",
};

function cocok(p: Produk, s: Saringan) {
  if (s === "semua") return true;
  if (s === "segera") return p.status === "segera";
  return p.jenis === s;
}

export default function DaftarProduk({ produk }: { produk: Produk[] }) {
  const [saringan, setSaringan] = useState<Saringan>("semua");

  const semuaPilihan: { id: Saringan; nama: string }[] = [
    { id: "semua", nama: "Semua" },
    ...(Object.keys(NAMA_JENIS) as JenisProduk[]).map((id) => ({ id, nama: NAMA_JENIS[id] })),
    { id: "segera", nama: "Segera hadir" },
  ];
  // Pilihan yang belum punya produk tidak ditampilkan
  const pilihan = semuaPilihan.filter((s) => produk.some((p) => cocok(p, s.id)));
  const tampil = produk.filter((p) => cocok(p, saringan));

  return (
    <>
      <div className="bg-tinta px-5 pb-[clamp(40px,5vw,64px)] pt-9 md:px-[5vw] xl:px-[72px]">
        <div role="group" aria-label="Saring produk" className="mx-auto flex max-w-[1216px] flex-wrap gap-2.5">
          {pilihan.map((s) => {
            const aktif = s.id === saringan;
            return (
              <button
                key={s.id}
                type="button"
                aria-pressed={aktif}
                onClick={() => setSaringan(s.id)}
                className={`min-h-[46px] cursor-pointer rounded-[13px] border-[1.5px] px-5 text-base font-semibold ${
                  aktif ? "border-lime bg-lime text-tinta" : "border-tepi text-white hover:bg-white/10"
                }`}
              >
                {s.nama}
              </button>
            );
          })}
        </div>
      </div>

      <div className="px-5 pb-[clamp(72px,9vw,120px)] pt-[clamp(44px,5vw,72px)] md:px-[5vw] xl:px-[72px]">
        <p className="sr-only" role="status">
          {tampil.length} produk ditampilkan
        </p>
        <ul className="mx-auto grid max-w-[1216px] grid-cols-[repeat(auto-fill,minmax(min(270px,100%),1fr))] gap-x-8 gap-y-14">
          {tampil.map((p, i) => (
            <li key={p.slug} className="flex flex-col">
              <span className="block overflow-hidden rounded-[19%]">
                <KotakProduk kotak={p.kotak} ukuran="(min-width: 700px) 300px, 90vw" langsung={i < 4} />
              </span>
              <p className="mt-6 text-redup">
                {NAMA_JENIS[p.jenis]}
                {p.status === "segera" && ", segera hadir"}
              </p>
              <h2 className="mt-0.5 font-judul text-[28px] font-bold leading-[1.15] tracking-[-0.025em]">{p.nama}</h2>
              <p className="mb-5 mt-2.5 text-pretty">{p.ringkas}</p>
              <div className="mt-auto flex min-h-[88px] flex-col items-start gap-2">
                {p.status === "tersedia" && p.ajakan ? (
                  <>
                    <Link href={p.ajakan.href} className="rounded-[13px] bg-ungu px-[22px] py-[11px] font-semibold text-white hover:bg-ungu-tua">
                      {p.ajakan.label}
                    </Link>
                    {p.harga && <p className="font-semibold">{p.harga}</p>}
                  </>
                ) : (
                  <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="py-[11px] font-semibold text-ungu underline underline-offset-4 hover:text-ungu-tua">
                    Ikuti kabarnya di TikTok
                  </a>
                )}
              </div>
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}
