const JALUR = [
  {
    nama: "Undangan Digital",
    langkah: [
      { judul: "Pilih template", isi: "Buka demonya di HP, lalu pilih yang paling cocok." },
      { judul: "Kirim data lewat WhatsApp", isi: "Data acara, foto, dan daftar nama tamu." },
      { judul: "Bagikan undangan", isi: "Kamu menerima satu link untuk setiap tamu." },
    ],
  },
  {
    nama: "Khaa Kos",
    langkah: [
      { judul: "Daftar dengan email", isi: "Buka link konfirmasi di email, lalu masuk." },
      { judul: "Isi kamar dan penghuni", isi: "Tulis jumlah kamar, harga sewa, dan data penghuni." },
      { judul: "Tagihan dibuat otomatis", isi: "Beranda menunjukkan siapa yang sudah dan belum bayar." },
    ],
  },
];

export default function CaraMulai() {
  return (
    <section className="bg-white px-5 py-[clamp(64px,8vw,112px)] md:px-[5vw] xl:px-[72px]">
      <div className="mx-auto max-w-[1216px]">
        <h2 className="font-judul text-[clamp(34px,4vw,54px)] font-bold leading-[1.05] tracking-[-0.03em]">Mulai dalam tiga langkah</h2>
        <div className="mt-[52px] grid gap-x-20 gap-y-14 lg:grid-cols-2">
          {JALUR.map((j) => (
            <div key={j.nama}>
              <h3 className="mb-2 text-lg font-semibold text-redup">{j.nama}</h3>
              <ol>
                {j.langkah.map((l, i) => (
                  <li key={l.judul} className="flex gap-6 border-t border-garis py-6">
                    <span aria-hidden="true" className="flex shrink-0 gap-[5px] pt-[7px]">
                      {[0, 1, 2].map((k) => (
                        <span key={k} className={`h-3.5 w-3.5 rounded-[3px] ${k <= i ? "bg-ungu" : "bg-garis"}`} />
                      ))}
                    </span>
                    <div>
                      <p className="font-judul text-[22px] font-bold leading-tight">{l.judul}</p>
                      <p className="mt-1.5 text-pretty text-redup">{l.isi}</p>
                    </div>
                  </li>
                ))}
              </ol>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
