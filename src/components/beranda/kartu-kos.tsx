import { ALAMAT_KOS } from "@/lib/situs";

const STATUS = ["lunas", "lunas", "telat", "lunas", "kosong", "belum", "lunas", "lunas", "belum", "lunas", "lunas", "belum"] as const;

const WARNA = {
  lunas: "bg-lime text-tinta",
  belum: "bg-ungu text-white",
  telat: "bg-bata text-tinta",
  kosong: "text-[#a5a1bc] shadow-[inset_0_0_0_1.5px_#5a5670]",
};

export default function KartuKos() {
  return (
    <article className="flex min-w-0 flex-col justify-between overflow-hidden rounded-[32px] bg-lime text-tinta">
      <div className="px-6 pt-7 sm:px-[clamp(24px,3vw,44px)] sm:pt-[clamp(26px,3vw,44px)]">
        <p className="text-base font-medium">Pakai sendiri dari HP atau laptop</p>
        <h3 className="mt-1.5 font-judul text-[clamp(40px,4vw,54px)] font-bold leading-[1.05] tracking-[-0.035em]">Khaa Kos</h3>
        <p className="mt-3.5 max-w-[420px] text-pretty">
          Catat kamar dan penghuni, tagihan bulanan dibuat otomatis, pengingat WhatsApp tinggal kirim.
        </p>
        <div className="mt-[26px] flex flex-wrap items-center gap-x-6 gap-y-3.5">
          <a href={ALAMAT_KOS} className="rounded-[14px] bg-tinta px-6 py-3 font-semibold text-white hover:bg-sekat">
            Coba gratis
          </a>
          <p className="font-semibold">Gratis sampai 5 kamar</p>
        </div>
      </div>

      <div aria-hidden="true" className="mx-auto mt-10 w-[min(78%,360px)] rounded-t-[28px] bg-tinta px-[22px] pt-6">
        <ul className="grid grid-cols-4 gap-2.5">
          {STATUS.map((s, i) => (
            <li key={i} className={`aspect-[4/5] rounded-[9px] p-2 font-judul text-[17px] font-bold leading-none ${WARNA[s]}`}>
              {String(i + 1).padStart(2, "0")}
            </li>
          ))}
        </ul>
        <div className="mx-auto mt-4 h-[50px] w-[54px] rounded-t-[27px] bg-sekat" />
      </div>
    </article>
  );
}
