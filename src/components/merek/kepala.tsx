"use client";

import Link from "next/link";
import { useState } from "react";
import Logo from "@/components/merek/logo";
import { linkWa, PESAN_UMUM } from "@/lib/wa";

type Props = { hargaHref?: string; tema?: "tinta" | "malam" };

export default function Kepala({ hargaHref = "/#harga", tema = "tinta" }: Props) {
  const [terbuka, setTerbuka] = useState(false);
  const garis = tema === "malam" ? "border-garis-emas" : "border-tepi";
  const sekat = tema === "malam" ? "border-garis-malam" : "border-sekat";
  const menu = [
    { label: "Produk", href: "/produk" },
    { label: "Harga", href: hargaHref },
    { label: "Tanya jawab", href: "/#tanya" },
  ];

  return (
    <header className="px-5 pt-[22px] text-white md:px-[5vw] xl:px-[72px]">
      <div className="mx-auto flex max-w-[1216px] items-center justify-between gap-6">
        <Logo />
        <nav aria-label="Menu utama" className="hidden items-center gap-9 text-base font-medium md:flex">
          {menu.map((m) => (
            <Link key={m.label} href={m.href} className="py-2.5 hover:underline hover:underline-offset-8">
              {m.label}
            </Link>
          ))}
          <a
            href={linkWa(PESAN_UMUM)}
            target="_blank"
            rel="noopener noreferrer"
            className={`rounded-xl border-[1.5px] px-5 py-2.5 hover:bg-white/10 ${garis}`}
          >
            Chat WhatsApp
          </a>
        </nav>
        <button
          type="button"
          onClick={() => setTerbuka((t) => !t)}
          aria-expanded={terbuka}
          aria-controls="menu-hp"
          className={`min-h-11 rounded-xl border-[1.5px] px-[18px] text-base font-medium md:hidden ${garis}`}
        >
          {terbuka ? "Tutup" : "Menu"}
        </button>
      </div>
      <nav id="menu-hp" aria-label="Menu" hidden={!terbuka} className="pt-4 text-xl font-medium md:hidden">
        {menu.map((m) => (
          <Link key={m.label} href={m.href} onClick={() => setTerbuka(false)} className={`block border-t py-3 ${sekat}`}>
            {m.label}
          </Link>
        ))}
      </nav>
    </header>
  );
}
