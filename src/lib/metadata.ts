import type { Metadata } from "next";

// Judul, deskripsi, dan pratinjau saat link dibagikan di WhatsApp atau media sosial
export function metadataHalaman(judul: string, deskripsi: string, jalur: string): Metadata {
  return {
    // Judul tab cukup nama merek. Judul halaman tetap dipakai untuk pratinjau saat link dibagikan.
    title: { absolute: "Khaa Works" },
    description: deskripsi,
    alternates: { canonical: jalur },
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: "Khaa Works",
      title: judul,
      description: deskripsi,
      url: jalur,
      images: [{ url: "/og.png", width: 1200, height: 630, alt: "Khaa Works. Urusan yang repot, beres dari HP." }],
    },
  };
}
