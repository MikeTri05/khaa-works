import type { NextConfig } from "next";

const modeDev = process.env.NODE_ENV === "development";

// Aturan apa saja yang boleh dimuat halaman. React butuh 'unsafe-eval' hanya saat pnpm dev.
const aturanIsi = [
  "default-src 'self'",
  `script-src 'self' 'unsafe-inline'${modeDev ? " 'unsafe-eval'" : ""}`,
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data:",
  "font-src 'self'",
  "connect-src 'self'",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
  "frame-ancestors 'none'",
].join("; ");

const headerKeamanan = [
  { key: "Content-Security-Policy", value: aturanIsi },
  { key: "Strict-Transport-Security", value: "max-age=63072000; includeSubDomains" },
  { key: "X-Content-Type-Options", value: "nosniff" },
  { key: "Referrer-Policy", value: "strict-origin-when-cross-origin" },
  { key: "Permissions-Policy", value: "camera=(), microphone=(), geolocation=()" },
];

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  poweredByHeader: false,
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async headers() {
    return [{ source: "/:path*", headers: headerKeamanan }];
  },
  async redirects() {
    return [
      // Alamat lama portofolio yang mungkin sudah terlanjur dibagikan
      {
        source: "/missions/:path*",
        destination: "https://me.khaaworks.com/missions/:path*",
        permanent: true,
      },
    ];
  },
};

export default nextConfig;
