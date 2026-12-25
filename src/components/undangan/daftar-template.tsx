import Image from "next/image";
import type { ReactNode } from "react";
import { templateUndangan } from "@/data/undangan";
import { sambung, tari } from "@/lib/huruf-undangan";

const LAYAR = "aspect-[600/1245] w-full rounded-[26px]";

function Foto({ berkas, alt }: { berkas: string; alt: string }) {
  return (
    <Image
      src={`/produk/undangan/${berkas}.webp`}
      alt={alt}
      width={600}
      height={1245}
      sizes="240px"
      className={`${LAYAR} object-cover shadow-[0_0_0_1px_#5b4a28]`}
    />
  );
}

// Elegan dan Story digambar ulang tanpa foto, karena foto latar aslinya belum jelas izinnya
const PRATINJAU: Record<(typeof templateUndangan)[number]["id"], ReactNode> = {
  elegan: (
    <div aria-hidden="true" className={`${LAYAR} bg-malam p-4 shadow-[0_0_0_1px_#5b4a28]`}>
      <div className="flex h-full flex-col items-center justify-center gap-[18px] rounded-[14px] border border-[#7a6538] text-center text-[#f0d68c]">
        <span className="text-xs tracking-[0.12em]">The Wedding of</span>
        <span className={`${sambung.className} text-[44px] leading-[1.05]`}>
          Pria &amp;
          <br />
          Wanita
        </span>
        <span className="mt-10 rounded-full border border-[#a98a4b] px-4 py-2 text-xs">Buka undangan</span>
      </div>
    </div>
  ),
  surat: <Foto berkas="surat" alt="Amplop krem dengan segel merah" />,
  nias: <Foto berkas="nias" alt="Mahkota emas di latar hitam" />,
  tionghoa: <Foto berkas="tionghoa" alt="Pintu istana merah dengan aksara kebahagiaan ganda" />,
  story: (
    <div aria-hidden="true" className={`${LAYAR} flex flex-col bg-[#3a271c] p-3.5 text-white`}>
      <div className="flex gap-1">
        {["bg-white", "bg-[#8a776b]", "bg-[#8a776b]", "bg-[#8a776b]"].map((w, i) => (
          <span key={i} className={`h-[3px] flex-1 rounded-sm ${w}`} />
        ))}
      </div>
      <div className="mt-auto pb-[26px] text-center">
        <span className="inline-block -rotate-[4deg] rounded-[10px] bg-white px-3.5 py-[7px] text-sm font-semibold text-tinta">Kamu diundang!</span>
        <p className={`${tari.className} mt-5 text-[32px] leading-[1.1]`}>Pria &amp; Wanita</p>
        <p className="mt-3.5 text-[13px]">Ketuk untuk membuka</p>
      </div>
    </div>
  ),
};

export default function DaftarTemplate() {
  return (
    <section className="bg-malam-muda py-[clamp(64px,8vw,104px)]">
      <div className="px-5 md:px-[5vw] xl:px-[72px]">
        <h2 className="mx-auto max-w-[1216px] font-klasik text-[clamp(42px,4.6vw,64px)] font-medium leading-[1.02]">Lima template, lima suasana</h2>
      </div>
      <div className="mt-11 md:px-[5vw] xl:px-[72px]">
        <ul className="mx-auto grid max-w-[1216px] auto-cols-[minmax(212px,1fr)] grid-flow-col gap-[22px] overflow-x-auto px-5 pb-5 pt-0.5 md:px-0.5">
          {templateUndangan.map((t) => (
            <li key={t.id} className="flex flex-col">
              {PRATINJAU[t.id]}
              <h3 className="mt-5 text-lg font-semibold">{t.nama}</h3>
              <p className="mb-2 mt-1 text-base leading-normal text-gading-redup">{t.isi}</p>
              <a
                href={t.demo}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`Buka demo template ${t.nama}`}
                className="mt-auto self-start py-2 font-semibold text-emas underline underline-offset-4 hover:text-emas-muda"
              >
                Buka demo
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
