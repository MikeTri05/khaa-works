import { paketUndangan } from "@/data/undangan";
import { rupiah } from "@/lib/format";
import { linkWa } from "@/lib/wa";

const BIASA = {
  kartu: "bg-malam-muda text-gading shadow-[inset_0_0_0_1px_#3b3122]",
  redup: "text-gading-redup",
  butir: "bg-[#d4af61]",
  tombol: "bg-[#2b2418] text-emas-muda hover:bg-[#3a3020]",
};

const UTAMA = {
  kartu: "bg-emas text-malam",
  redup: "text-[#3d3018]",
  butir: "bg-malam",
  tombol: "bg-malam text-emas-muda hover:bg-[#2b2418]",
};

export default function DaftarPaket() {
  return (
    <section id="paket" className="scroll-mt-4 px-5 py-[clamp(64px,8vw,112px)] md:px-[5vw] xl:px-[72px]">
      <div className="mx-auto max-w-[1216px]">
        <h2 className="font-klasik text-[clamp(42px,4.6vw,64px)] font-medium leading-[1.02]">Pilih paketnya</h2>
        <div className="mt-11 grid gap-6 lg:grid-cols-3">
          {paketUndangan.map((p) => {
            const gaya = p.utama ? UTAMA : BIASA;
            return (
              <article key={p.nama} className={`flex flex-col rounded-[32px] p-7 sm:p-9 ${gaya.kartu}`}>
                <h3 className="text-xl font-semibold">{p.nama}</h3>
                <p className="mt-2.5 font-judul text-[46px] font-bold leading-none tracking-[-0.03em]">{rupiah(p.harga)}</p>
                <p className={`mt-3.5 lg:min-h-[3.2em] ${gaya.redup}`}>{p.catatan}</p>
                <ul className="mb-8 mt-6">
                  {p.isi.map((f) => (
                    <li key={f} className="flex gap-3.5 py-[7px]">
                      <span aria-hidden="true" className={`mt-[9px] h-2.5 w-2.5 shrink-0 rounded-[2.5px] ${gaya.butir}`} />
                      {f}
                    </li>
                  ))}
                </ul>
                <a
                  href={linkWa(`Halo Khaa Works, saya mau pesan undangan digital paket ${p.nama} (${rupiah(p.harga)}).`)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`mt-auto rounded-[14px] px-6 py-3.5 text-center font-semibold ${gaya.tombol}`}
                >
                  Pesan {p.nama}
                </a>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
