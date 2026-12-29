import type { ReactNode } from "react";
import Kaki from "@/components/merek/kaki";
import Kepala from "@/components/merek/kepala";

type Props = { judul: string; berlaku: string; singkatnya: string[]; children: ReactNode };

// Bingkai untuk halaman berisi teks panjang: Kebijakan Privasi dan Syarat.
// data-tanpa-animasi: teks yang dibaca pelan tidak ikut memudar saat digulir.
export default function HalamanDokumen({ judul, berlaku, singkatnya, children }: Props) {
  return (
    <>
      <div className="bg-tinta text-white">
        <Kepala />
        <div className="px-5 pb-[clamp(40px,5vw,64px)] pt-[clamp(44px,6vw,80px)] md:px-[5vw] xl:px-[72px]">
          <div className="mx-auto max-w-[1216px]">
            <h1 className="font-judul text-[clamp(42px,5.2vw,72px)] font-bold leading-none tracking-[-0.035em]">{judul}</h1>
            <p className="mt-5 text-lembut">Berlaku sejak {berlaku}</p>
          </div>
        </div>
      </div>

      <main className="px-5 py-[clamp(44px,6vw,88px)] md:px-[5vw] xl:px-[72px]">
        <div data-tanpa-animasi className="mx-auto grid max-w-[1216px] gap-x-20 gap-y-12 lg:grid-cols-[1fr_340px]">
          <aside className="self-start rounded-[28px] bg-white p-7 lg:order-2">
            <h2 className="font-judul text-xl font-bold">Singkatnya</h2>
            <ul className="mt-4 space-y-3.5">
              {singkatnya.map((s) => (
                <li key={s} className="flex gap-3.5">
                  <span aria-hidden="true" className="mt-2 h-2.5 w-2.5 shrink-0 rounded-[2.5px] bg-ungu" />
                  {s}
                </li>
              ))}
            </ul>
          </aside>
          <article className="min-w-0 max-w-[680px] [&_a]:font-medium [&_a]:text-ungu [&_a]:underline [&_a]:underline-offset-4 [&_h2:first-child]:mt-0 [&_h2]:mt-12 [&_h2]:font-judul [&_h2]:text-[26px] [&_h2]:font-bold [&_h2]:leading-tight [&_h2]:tracking-[-0.02em] [&_h3]:mt-7 [&_h3]:text-lg [&_h3]:font-semibold [&_p]:mt-4 [&_ul]:mt-4 [&_ul]:list-disc [&_ul]:space-y-2 [&_ul]:pl-5">
            {children}
          </article>
        </div>
      </main>

      <footer className="bg-tinta px-5 py-9 md:px-[5vw] xl:px-[72px]">
        <div className="mx-auto max-w-[1216px] [&>div]:border-0 [&>div]:pt-0">
          <Kaki />
        </div>
      </footer>
    </>
  );
}
