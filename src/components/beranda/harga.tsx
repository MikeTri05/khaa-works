import { paketUndangan } from "@/data/undangan";
import { rupiah } from "@/lib/format";
import { ALAMAT_KOS } from "@/lib/situs";

export default function Harga() {
  return (
    <section id="harga" className="scroll-mt-4 px-5 py-[clamp(64px,8vw,112px)] md:px-[5vw] xl:px-[72px]">
      <div className="mx-auto max-w-[1216px]">
        <h2 className="font-judul text-[clamp(34px,4vw,54px)] font-bold leading-[1.05] tracking-[-0.03em]">Harga terlihat dari awal</h2>
        <div className="mt-12 grid gap-6 lg:grid-cols-[1.6fr_1fr]">
          <div className="rounded-[32px] bg-malam p-[clamp(26px,3vw,44px)] text-gading">
            <h3 className="mb-[18px] font-klasik text-[34px] font-semibold leading-none text-emas-muda">Undangan Digital</h3>
            <ul>
              {paketUndangan.map((p) => (
                <li key={p.nama} className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-0.5 border-t border-garis-malam py-5 last:pb-0">
                  <div className="flex-1 basis-[280px]">
                    <p className="text-[19px] font-semibold">{p.nama}</p>
                    <p className="text-gading-redup">{p.singkat}</p>
                  </div>
                  <p className="font-judul text-[28px] font-bold">{rupiah(p.harga)}</p>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col rounded-[32px] bg-white p-[clamp(26px,3vw,44px)]">
            <h3 className="font-judul text-[30px] font-bold leading-[1.1] tracking-[-0.02em]">Khaa Kos</h3>
            <p className="mt-[22px] font-judul text-[68px] font-bold leading-none tracking-[-0.04em]">Rp0</p>
            <p className="mt-3">Untuk kos sampai 5 kamar.</p>
            <p className="mb-7 mt-6 border-t border-garis pt-6 text-redup">Lebih dari 5 kamar? Harganya menyesuaikan jumlah kamar.</p>
            <a href={ALAMAT_KOS} className="mt-auto rounded-[14px] bg-ungu px-6 py-3.5 text-center font-semibold text-white hover:bg-ungu-tua">
              Coba gratis
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
