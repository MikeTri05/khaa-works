import Link from "next/link";
import { TIKTOK } from "@/lib/situs";

const tautan = [
  { label: "Semua produk", href: "/produk" },
  { label: "Harga", href: "/#harga" },
  { label: "Tanya jawab", href: "/#tanya" },
  { label: "Tentang", href: "/tentang" },
  { label: "Kebijakan Privasi", href: "/privasi" },
  { label: "Syarat", href: "/syarat" },
];

export default function Kaki({ tema = "tinta" }: { tema?: "tinta" | "malam" }) {
  const warna = tema === "malam" ? "border-garis-malam text-gading-redup" : "border-sekat text-lembut";

  return (
    <div className={`flex flex-wrap items-center justify-between gap-x-10 gap-y-3 border-t pt-6 text-[15px] ${warna}`}>
      <p>© 2026 Khaa Works, Medan</p>
      <ul className="flex flex-wrap gap-x-7">
        {tautan.map((t) => (
          <li key={t.label}>
            <Link href={t.href} className="block py-2.5 hover:text-white">
              {t.label}
            </Link>
          </li>
        ))}
        <li>
          <a href={TIKTOK} target="_blank" rel="noopener noreferrer" className="block py-2.5 hover:text-white">
            TikTok
          </a>
        </li>
      </ul>
    </div>
  );
}
