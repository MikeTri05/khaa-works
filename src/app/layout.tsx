import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import AnimasiGulir from "@/components/merek/animasi-gulir";
import { cormorant, inter, spaceGrotesk } from "@/lib/huruf";
import { ALAMAT_SITUS } from "@/lib/situs";
import "./globals.css";

export const metadata: Metadata = {
  metadataBase: new URL(ALAMAT_SITUS),
  title: { default: "Khaa Works", template: "%s · Khaa Works" },
  applicationName: "Khaa Works",
  twitter: { card: "summary_large_image" },
};

export const viewport: Viewport = { themeColor: "#141224" };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="id" data-scroll-behavior="smooth" className={`${inter.variable} ${spaceGrotesk.variable} ${cormorant.variable}`}>
      <body className="font-sans antialiased">
        {children}
        <AnimasiGulir />
      </body>
    </html>
  );
}
