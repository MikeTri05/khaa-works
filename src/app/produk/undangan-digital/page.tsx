import type { Viewport } from "next";
import Kaki from "@/components/merek/kaki";
import Kepala from "@/components/merek/kepala";
import DaftarPaket from "@/components/undangan/daftar-paket";
import DaftarTemplate from "@/components/undangan/daftar-template";
import PembukaUndangan from "@/components/undangan/pembuka-undangan";
import { metadataHalaman } from "@/lib/metadata";
import { linkWa } from "@/lib/wa";

export const metadata = metadataHalaman(
  "Undangan Digital",
  "Undangan pernikahan digital dengan nama tamu di setiap link, RSVP, dan amplop digital. Lima template, mulai Rp49.000.",
  "/produk/undangan-digital",
);

export const viewport: Viewport = { themeColor: "#0f0d0a" };

export default function HalamanUndangan() {
  return (
    <div className="bg-malam text-gading">
      <Kepala hargaHref="#paket" tema="malam" />
      <main>
        <PembukaUndangan />
        <DaftarTemplate />
        <DaftarPaket />
      </main>
      <footer className="bg-malam-muda px-5 pb-9 pt-[clamp(64px,8vw,104px)] md:px-[5vw] xl:px-[72px]">
        <div className="mx-auto max-w-[1216px]">
          <div className="mb-[clamp(56px,7vw,88px)] flex flex-wrap items-center justify-between gap-x-14 gap-y-8">
            <h2 className="max-w-[760px] flex-1 basis-[min(420px,100%)] text-balance font-klasik text-[clamp(40px,4.8vw,66px)] font-medium leading-[1.04] lining-nums">
              Biasanya jadi 1 sampai 2 hari setelah data lengkap
            </h2>
            <a
              href={linkWa("Halo Khaa Works, saya mau pesan undangan digital.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[14px] bg-emas px-8 py-[17px] text-lg font-semibold text-malam hover:bg-emas-muda"
            >
              Pesan lewat WhatsApp
            </a>
          </div>
          <Kaki tema="malam" />
        </div>
      </footer>
    </div>
  );
}
