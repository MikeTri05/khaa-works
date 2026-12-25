import DaftarProduk from "@/components/katalog/daftar-produk";
import Kaki from "@/components/merek/kaki";
import Kepala from "@/components/merek/kepala";
import { daftarProduk } from "@/data/produk";
import { metadataHalaman } from "@/lib/metadata";

export const metadata = metadataHalaman(
  "Semua produk",
  "Katalog produk digital Khaa Works: undangan digital, aplikasi kos, dan yang segera hadir.",
  "/produk",
);

export default function HalamanKatalog() {
  return (
    <>
      <div className="bg-tinta">
        <Kepala />
        <div className="px-5 pt-[clamp(44px,6vw,80px)] text-white md:px-[5vw] xl:px-[72px]">
          <h1 className="mx-auto max-w-[1216px] font-judul text-[clamp(42px,5.2vw,72px)] font-bold leading-none tracking-[-0.035em]">
            Semua produk
            <br />
            Khaa Works
          </h1>
        </div>
      </div>
      <main>
        <DaftarProduk produk={daftarProduk} />
      </main>
      <footer className="bg-tinta px-5 py-9 md:px-[5vw] xl:px-[72px]">
        <div className="mx-auto max-w-[1216px] [&>div]:border-0 [&>div]:pt-0">
          <Kaki />
        </div>
      </footer>
    </>
  );
}
