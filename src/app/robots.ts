import type { MetadataRoute } from "next";
import { ALAMAT_SITUS } from "@/lib/situs";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: { userAgent: "*", allow: "/" },
    sitemap: `${ALAMAT_SITUS}/sitemap.xml`,
  };
}
