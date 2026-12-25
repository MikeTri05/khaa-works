import { z } from "zod";

// Gambar kotak produk di katalog
const skemaKotak = z.discriminatedUnion("jenis", [
  z.object({ jenis: z.literal("gambar"), src: z.string().startsWith("/") }),
  z.object({ jenis: z.literal("kamar") }),
  z.object({ jenis: z.literal("antrian") }),
  z.object({ jenis: z.literal("unduhan") }),
]);

export const skemaProduk = z
  .object({
    slug: z.string().regex(/^[a-z0-9-]+$/, "Slug hanya huruf kecil, angka, dan strip."),
    nama: z.string().min(1).max(40),
    jenis: z.enum(["dibuatkan", "aplikasi", "unduhan", "karya"]),
    status: z.enum(["tersedia", "segera"]),
    ringkas: z.string().min(10).max(120),
    harga: z.string().max(30).optional(),
    ajakan: z.object({ label: z.string().min(1).max(24), href: z.string().min(1) }).optional(),
    kotak: skemaKotak,
  })
  .refine((p) => p.status === "segera" || p.ajakan, {
    message: "Produk yang tersedia harus punya ajakan (tombol dan tujuannya).",
  });

export const skemaDaftarProduk = z
  .array(skemaProduk)
  .refine((daftar) => new Set(daftar.map((p) => p.slug)).size === daftar.length, {
    message: "Ada slug produk yang sama.",
  });

export type Produk = z.infer<typeof skemaProduk>;
export type JenisProduk = Produk["jenis"];
