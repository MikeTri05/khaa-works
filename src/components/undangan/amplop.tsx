"use client";

import { segel, tangan } from "@/lib/huruf-undangan";

type Props = { nama: string; terbuka: boolean; onBuka: () => void };

// Diambil dari template Surat & Scrapbook di repo Undangan-Digital, diperkecil untuk contoh
export default function Amplop({ nama, terbuka, onBuka }: Props) {
  return (
    <div className="flex h-[590px] flex-col items-center overflow-hidden rounded-[36px] bg-[#f6efe3] bg-[radial-gradient(#e2d6c3_1px,transparent_1px)] [background-size:18px_18px] px-4 text-center">
      <div className="flex h-[184px] flex-col justify-end">
        <p className={`${tangan.className} text-[22px] leading-tight text-[#65744f]`}>Kepada Yth.</p>
        <p className={`${tangan.className} text-[32px] leading-[1.1] text-[#4a4036] [overflow-wrap:anywhere]`}>{nama}</p>
      </div>

      <div className="relative mt-[104px] h-[146px] w-[219px] shrink-0 [perspective:1000px]">
        <div className="absolute inset-0 rounded-md bg-[#e6d5bd] shadow-2xl shadow-[#4a4036]/30" />

        {/* surat di dalam amplop */}
        <div
          className={`absolute inset-x-3 bottom-2 top-2 z-10 flex flex-col items-center justify-center rounded-sm bg-[#fffdf8] px-3 shadow transition-transform delay-300 duration-700 ease-out ${
            terbuka ? "-translate-y-[60%]" : ""
          }`}
        >
          <p className="text-[11px] tracking-[0.12em] text-[#65744f]">The Wedding of</p>
          <p className={`${segel.className} mt-0.5 text-[25px] leading-tight text-[#a8655c]`}>Pria &amp; Wanita</p>
        </div>

        {/* kantong depan */}
        <svg viewBox="0 0 360 240" preserveAspectRatio="none" aria-hidden="true" className="absolute inset-0 z-20 h-full w-full">
          <path d="M0 0 L180 140 L360 0 V240 H0 Z" fill="#efe1cc" />
          <path d="M0 240 L165 125 M360 240 L195 125" stroke="#d8c4a6" strokeWidth="1" />
        </svg>

        {/* tutup amplop */}
        <div
          className={`absolute inset-x-0 top-0 h-[62%] origin-top transition-transform duration-500 ${
            terbuka ? "z-[5] [transform:rotateX(180deg)]" : "z-30"
          }`}
        >
          <svg viewBox="0 0 360 150" preserveAspectRatio="none" aria-hidden="true" className="h-full w-full drop-shadow">
            <path d="M0 0 H360 L180 150 Z" fill="#e2cfb3" />
          </svg>
        </div>

        <button
          type="button"
          onClick={onBuka}
          disabled={terbuka}
          aria-label="Buka contoh undangan"
          className={`absolute left-1/2 top-[62%] z-40 grid h-[52px] w-[52px] -translate-x-1/2 -translate-y-1/2 cursor-pointer place-items-center rounded-full bg-[radial-gradient(circle_at_35%_35%,#d47a70,#9e3f37)] shadow-lg transition duration-300 hover:scale-110 focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-[#4a4036] ${
            terbuka ? "scale-0 opacity-0" : ""
          }`}
        >
          <span className="absolute inset-1 rounded-full border border-[#fbe9e4]/40" />
          <span className={`${segel.className} text-lg text-[#fbe9e4]`}>PW</span>
        </button>
      </div>

      <p className="mt-7 text-xs tracking-[0.1em] text-[#6f634e]">
        {terbuka ? "Isi undangan tampil setelah ini" : "Ketuk segel untuk membuka"}
      </p>
    </div>
  );
}
