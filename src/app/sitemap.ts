import type { MetadataRoute } from "next";
import { ALAMAT_SITUS } from "@/lib/situs";

export default function sitemap(): MetadataRoute.Sitemap {
  return ["", "/produk", "/produk/undangan-digital"].map((jalur) => ({ url: `${ALAMAT_SITUS}${jalur}` }));
}
