"use client";

import Link from "next/link";
import { useState } from "react";
import Amplop from "@/components/undangan/amplop";
import { paketUndangan } from "@/data/undangan";
import { rupiah } from "@/lib/format";
import { linkWa } from "@/lib/wa";

const NAMA_CONTOH = "Tamu Undangan";

export default function PembukaUndangan() {
  const [nama, setNama] = useState("");
  const [terbuka, setTerbuka] = useState(false);

  return (
    <section className="px-5 pb-[clamp(72px,9vw,128px)] pt-[clamp(40px,5vw,72px)] md:px-[5vw] xl:px-[72px]">
      <div className="mx-auto grid max-w-[1216px] items-center gap-x-[72px] gap-y-14 lg:grid-cols-[1fr_400px]">
        <div className="min-w-0">
          <nav aria-label="Lokasi halaman" className="text-gading-redup">
            <Link href="/produk" className="inline-block py-2.5 underline underline-offset-4 hover:text-white">
              Produk
            </Link>{" "}
            / Undangan Digital
          </nav>
          <h1 className="mt-3 text-balance font-klasik text-[clamp(50px,6.6vw,92px)] font-medium leading-[0.98] tracking-[-0.015em]">
            Setiap tamu disapa dengan <span className="text-emas-muda">namanya</span>
          </h1>
          <p className="mt-[26px] max-w-[500px] text-pretty text-[clamp(18px,1.5vw,20px)] text-[#d9cfb8]">
            Undangan pernikahan yang dibuka di HP, lengkap dengan RSVP, buku ucapan, amplop digital, dan peta lokasi. Kami yang
            buatkan.
          </p>

          <div className="mt-9 max-w-[460px]">
            <label htmlFor="nama-tamu" className="font-semibold text-emas-muda">
              Coba ketik nama tamumu
            </label>
            <input
              id="nama-tamu"
              type="text"
              value={nama}
              onChange={(e) => {
                setNama(e.target.value);
                setTerbuka(false);
              }}
              maxLength={36}
              autoComplete="off"
              placeholder="Contoh: Bapak Andi dan Ibu Sari"
              className="mt-2.5 min-h-14 w-full rounded-[14px] border-[1.5px] border-[#7a6538] bg-[#1b1711] px-5 text-[19px] font-medium text-white placeholder:font-normal placeholder:text-[#a3987f] focus-visible:outline-3 focus-visible:outline-offset-2 focus-visible:outline-emas-muda"
            />
          </div>

          <div className="mt-[26px] flex flex-wrap items-center gap-x-6 gap-y-3.5">
            <a
              href={linkWa("Halo Khaa Works, saya mau pesan undangan digital.")}
              target="_blank"
              rel="noopener noreferrer"
              className="rounded-[14px] bg-emas px-7 py-[15px] font-semibold text-malam hover:bg-emas-muda"
            >
              Pesan lewat WhatsApp
            </a>
            <p className="font-semibold">Mulai {rupiah(paketUndangan[0].harga)}</p>
          </div>
        </div>

        <div className="justify-self-center">
          <div className="w-[300px] rounded-[46px] border-[1.5px] border-[#7a6538] p-2.5">
            <Amplop nama={nama.trim() || NAMA_CONTOH} terbuka={terbuka} onBuka={() => setTerbuka(true)} />
          </div>
          <p className="mt-4 min-h-11 text-center">
            {terbuka && (
              <button type="button" onClick={() => setTerbuka(false)} className="min-h-11 cursor-pointer font-semibold text-emas underline underline-offset-4 hover:text-emas-muda">
                Tutup amplopnya
              </button>
            )}
          </p>
        </div>
      </div>
    </section>
  );
}
