import type { MetadataRoute } from "next";
import { ALAMAT_SITUS } from "@/lib/situs";

export default function sitemap(): MetadataRoute.Sitemap {
  const jalur = ["", "/produk", "/produk/undangan-digital", "/tentang", "/privasi", "/syarat"];
  return jalur.map((j) => ({ url: `${ALAMAT_SITUS}${j}` }));
}
