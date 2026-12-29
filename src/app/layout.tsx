import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import { Analytics } from "@vercel/analytics/next";
import AnimasiGulir from "@/components/merek/animasi-gulir";
import { cormorant, inter, spaceGrotesk } from "@/lib/huruf";
import { SKRIP_AWAL_GULIR } from "@/lib/skrip-gulir";
import { ALAMAT_SITUS } from "@/lib/situs";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(ALAMAT_SITUS),
  title: "Khaa Works",
  applicationName: "Khaa Works",
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#141224" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${spaceGrotesk.variable} ${cormorant.variable}`}
      // Skrip awal gulir menambah kelas pada <html> sebelum React berjalan.
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: SKRIP_AWAL_GULIR }} />
      </head>
      <body className="font-sans antialiased">
        {children}
        <AnimasiGulir />
        {/* Statistik kunjungan Vercel, tanpa cookie. Aktifkan juga di tab Analytics proyek Vercel. */}
        <Analytics />
      </body>
    </html>
  );
}
