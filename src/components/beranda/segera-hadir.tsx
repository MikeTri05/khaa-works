import KotakProduk from "@/components/katalog/kotak-produk";
import { produkSegera } from "@/data/produk";
import { TIKTOK } from "@/lib/situs";

export default function SegeraHadir() {
  if (produkSegera.length === 0) return null;

  return (
    <div className="flex flex-wrap items-center justify-between gap-x-10 gap-y-7 rounded-[32px] border-2 border-dashed border-[#b9b4ce] px-6 py-7 sm:px-[clamp(24px,3vw,44px)] sm:py-9 lg:col-span-2">
      <h3 className="font-judul text-2xl font-bold tracking-[-0.02em]">Segera hadir</h3>
      <ul className="flex flex-1 basis-[520px] flex-wrap gap-x-12 gap-y-6">
        {produkSegera.map((p) => (
          <li key={p.slug} className="flex flex-1 basis-[250px] items-center gap-4">
            <span className="block w-[68px] shrink-0 overflow-hidden rounded-[19%]">
              <KotakProduk kotak={p.kotak} ukuran="68px" />
            </span>
            <span>
              <strong className="block font-semibold">{p.nama}</strong>
              <span className="block text-base leading-normal text-redup">{p.ringkas}</span>
            </span>
          </li>
        ))}
      </ul>
      <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="py-2.5 font-semibold text-ungu underline underline-offset-4 hover:text-ungu-tua">
        Ikuti @khaa.works
      </a>
    </div>
  );
}
