import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import KotakKamar from "@/components/merek/kotak-kamar";
import { ALAMAT_KOS } from "@/lib/situs";
import { linkWa } from "@/lib/wa";

const KOTAK = "blok block aspect-square overflow-hidden rounded-[19%] outline-offset-4 focus-visible:outline-3 focus-visible:outline-white";
const UKURAN = "(min-width: 1024px) 170px, 30vw";

function arah(dx: number, dy: number, jeda: number): CSSProperties {
  return { "--dx": `${dx}px`, "--dy": `${dy}px`, animationDelay: `${jeda}ms` } as CSSProperties;
}

// Huruf K dari logo: enam kotak, masing-masing membawa ke produk aslinya
export default function BlokK() {
  return (
    <div className="grid w-full max-w-[520px] grid-cols-3 gap-[clamp(10px,1.2vw,16px)] justify-self-center">
      <Link
        href="/produk/undangan-digital"
        aria-label="Undangan Digital, template Surat dan Scrapbook"
        className={`${KOTAK} col-start-1 row-start-1 bg-[#f6efe3]`}
        style={arah(-60, -50, 0)}
      >
        <Image src="/produk/undangan/amplop.webp" alt="" width={640} height={640} sizes={UKURAN} loading="eager" className="h-full w-full object-cover" />
      </Link>

      <a
        href={linkWa("Halo Khaa Works, saya mau pesan.")}
        target="_blank"
        rel="noopener noreferrer"
        className={`${KOTAK} col-start-1 row-start-2 bg-white text-tinta`}
        style={arah(-80, 0, 80)}
      >
        <span className="flex h-full items-end p-[13%] text-[clamp(12px,1.25vw,17px)] font-semibold leading-[1.3]">
          Halo Khaa Works, saya mau pesan.
        </span>
      </a>

      <a href={ALAMAT_KOS} aria-label="Khaa Kos, status kamar" className={`${KOTAK} col-start-1 row-start-3`} style={arah(-60, 60, 160)}>
        <KotakKamar />
      </a>

      <a
        href="#produk"
        aria-label="Lihat semua produk"
        className={`${KOTAK} col-start-2 row-start-2 bg-lime`}
        style={arah(0, 0, 340)}
      >
        <span className="grid h-full place-items-center">
          <svg aria-hidden="true" className="w-[46%]" viewBox="0 0 24 24" fill="none" stroke="#141224" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round">
            <path d="M12 4v15M5.5 12.8 12 19.3l6.5-6.5" />
          </svg>
        </span>
      </a>

      <Link
        href="/produk/undangan-digital"
        aria-label="Undangan Digital, template Tionghoa"
        className={`${KOTAK} col-start-3 row-start-1 bg-[#a3121b]`}
        style={arah(60, -50, 200)}
      >
        <Image src="/produk/undangan/ganda.webp" alt="" width={640} height={640} sizes={UKURAN} loading="eager" className="h-full w-full object-cover" />
      </Link>

      <a
        href={ALAMAT_KOS}
        aria-label="Khaa Kos, contoh kamar yang telat bayar"
        className={`${KOTAK} col-start-3 row-start-3 bg-bata text-tinta`}
        style={arah(60, 60, 260)}
      >
        <span className="flex h-full flex-col justify-between p-[13%]">
          <span className="font-judul text-[clamp(26px,3.4vw,48px)] font-bold leading-none tracking-[-0.03em]">03</span>
          <span className="text-[clamp(12px,1.25vw,17px)] font-semibold leading-[1.3]">
            Sari
            <br />
            Telat bayar
          </span>
        </span>
      </a>
    </div>
  );
}
