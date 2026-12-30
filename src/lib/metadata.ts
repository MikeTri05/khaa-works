import type { Metadata } from "next";

export function metadataHalaman(judul: string, deskripsi: string, jalur: string): Metadata {
  return {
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
