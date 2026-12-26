# mahamerupark.com

Website pemasaran Mahameru Memorial Park oleh Henry Haryono (Family Service Counselor).
Dibangun dengan Next.js 16 sebagai **situs statis** (`output: "export"`), jadi tidak butuh server
dan bisa di-hosting di Vercel, Cloudflare Pages, atau hosting statis lain.

## Menjalankan di komputer

```bash
npm install
npm run dev        # http://localhost:3000
npm run build      # hasil statis di folder out/
npm run lint
npm run cek-data   # daftar data yang masih kosong (P1–P13)
```

## Mengubah isi website

Hampir semua teks dan data ada di **`src/content/site.ts`**.

- Data yang belum diketahui ditulis `todo("P1", "Harga")` dan tampil sebagai kotak kuning
  bernomor di website, sama seperti di mockup. Ganti dengan teks biasa begitu jawabannya ada.
- `npm run cek-data` menampilkan semua yang masih kosong beserta nomor barisnya.
- Foto profil Henry: simpan di `public/images/henry.webp`, lalu isi `photo: "/images/henry.webp"`.
- Nomor WhatsApp dan pesan pembuka tiap tombol: `site.henry.whatsapp` dan `waMessages`.

Gambar ada di `public/images/` (sudah dikompres ke WebP). Gambar render dari brosur
selalu diberi label "Ilustrasi".

## Struktur

```
src/app/page.tsx                 Beranda
src/app/taman/[slug]/page.tsx    Halaman tiap taman (denah + tabel tipe)
src/app/sitemap.ts, robots.ts    SEO
src/components/                  Header, footer, tabel, formulir kunjungan
src/content/site.ts              Semua isi website
```

Formulir kunjungan tidak menyimpan data: isinya disusun jadi pesan dan dibuka di WhatsApp Henry.

## Deploy

**Vercel:** import repo ini, framework terdeteksi otomatis sebagai Next.js, tidak ada setting
tambahan. Catatan: paket gratis (Hobby) Vercel hanya untuk pemakaian non-komersial; untuk
website bisnis gunakan paket Pro.

**Cloudflare Pages (gratis, boleh komersial):** hubungkan repo, build command `npm run build`,
output directory `out`.

Environment variable (opsional): `NEXT_PUBLIC_SITE_URL` (default `https://mahamerupark.com`),
dipakai untuk sitemap, canonical URL, dan data terstruktur.

## Setelah online

1. Daftarkan domain di Google Search Console dan Bing Webmaster Tools, kirim `/sitemap.xml`.
2. Cek PageSpeed Insights versi HP.
3. Aktifkan Web Analytics di dashboard Vercel (tab Analytics proyek ini), lalu deploy ulang.
   Komponen `<Analytics />` sudah terpasang di `src/app/layout.tsx`, tapi hanya mencatat kalau situsnya di-hosting di Vercel.
4. Pasang GA4 kalau perlu mengukur klik tombol, misalnya WhatsApp (belum dipasang).
