// Sembilan jendela kos: lunas, belum, telat, dan satu kamar kosong
const JENDELA = ["lunas", "lunas", "belum", "lunas", "kosong", "lunas", "telat", "lunas", "lunas"] as const;

const WARNA = {
  lunas: "bg-lime",
  belum: "bg-white",
  telat: "bg-bata",
  kosong: "shadow-[inset_0_0_0_2px_#b7a8ff]",
};

export default function KotakKamar() {
  return (
    <span aria-hidden="true" className="grid h-full w-full grid-cols-3 gap-[7%] bg-ungu p-[17%]">
      {JENDELA.map((status, i) => (
        <span key={i} className={`rounded-[20%] ${WARNA[status]}`} />
      ))}
    </span>
  );
}
