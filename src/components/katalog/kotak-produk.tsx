import Image from "next/image";
import KotakKamar from "@/components/merek/kotak-kamar";
import type { Produk } from "@/lib/skema-produk";

// Satu kotak untuk setiap produk, bentuknya sama dengan kotak di logo.
// langsung: gambar di baris pertama dimuat tanpa menunggu digulir.
type Props = { kotak: Produk["kotak"]; ukuran: string; langsung?: boolean };

export default function KotakProduk({ kotak, ukuran, langsung = false }: Props) {
  if (kotak.jenis === "gambar") {
    return (
      <Image
        src={kotak.src}
        alt=""
        width={640}
        height={640}
        sizes={ukuran}
        loading={langsung ? "eager" : "lazy"}
        className="block aspect-square w-full object-cover"
      />
    );
  }

  if (kotak.jenis === "kamar") {
    return (
      <span className="block aspect-square w-full">
        <KotakKamar />
      </span>
    );
  }

  if (kotak.jenis === "antrian") {
    return (
      <svg viewBox="0 0 100 100" aria-hidden="true" className="block aspect-square w-full bg-bata">
        <g fill="#141224">
          <rect x="20" y="22" width="60" height="15" rx="4" />
          <rect x="20" y="42.5" width="60" height="15" rx="4" fillOpacity="0.45" />
          <rect x="20" y="63" width="60" height="15" rx="4" fillOpacity="0.2" />
        </g>
        <circle cx="28.5" cy="29.5" r="3.6" fill="#C6F432" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 100 100" aria-hidden="true" className="block aspect-square w-full bg-lime" fill="none" stroke="#141224" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
      <path d="M50 28v32M36 47l14 14 14-14M32 74h36" />
    </svg>
  );
}
