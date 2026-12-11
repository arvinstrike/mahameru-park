import type { NextConfig } from "next";

// Situs ini sepenuhnya statis (output: "export"), jadi bisa di-hosting di
// Vercel, Cloudflare Pages, atau hosting statis mana pun tanpa server.
// Catatan: Cache Components dan Partial Prefetching belum didukung oleh
// static export, jadi keduanya sengaja tidak diaktifkan.
const nextConfig: NextConfig = {
  output: "export",
  trailingSlash: true,
  images: {
    // Optimasi gambar bawaan butuh server. Gambar di public/images
    // sudah dikompres ke WebP sebelumnya.
    unoptimized: true,
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
};

export default nextConfig;
