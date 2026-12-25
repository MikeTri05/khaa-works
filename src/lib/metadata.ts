import type { Metadata } from "next";

// Judul, deskripsi, dan pratinjau saat link dibagikan di WhatsApp atau media sosial
export function metadataHalaman(judul: string, deskripsi: string, jalur: string): Metadata {
  return {
    title: judul,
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
