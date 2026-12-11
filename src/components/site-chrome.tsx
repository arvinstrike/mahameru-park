import Image from "next/image";
import Link from "next/link";
import { site, waLink, waMessages } from "@/content/site";
import { Button, ChatIcon } from "./ui";

// Sentence case seperti judul dan tombol. Label menu boleh lebih ringkas dari
// judul bagiannya, tetapi bentuknya sama ("dan", bukan "&").
const nav = [
  { href: "/#taman", label: "Taman dan kavling" },
  { href: "/#progres", label: "Progres" },
  { href: "/#cara-beli", label: "Cara pembelian" },
  { href: "/#kunjungan", label: "Lokasi" },
  { href: "/#tanya-jawab", label: "Tanya jawab" },
];

export function SiteHeader() {
  return (
    <>
      <div className="bg-brown-deep px-6 py-2 text-center text-cap text-[#e4d6bf]">
        Situs informasi dan pemasaran oleh {site.henry.name}, {site.henry.role} {site.name} ·
        Situs resmi pengelola:{" "}
        <a href={site.officialUrl} className="text-sand underline" rel="noopener">
          {site.officialLabel}
        </a>
      </div>
      <header
        data-header
        className="sticky top-0 z-40 border-b border-transparent bg-ivory/90 backdrop-blur transition-[border-color,box-shadow,background-color] duration-500 data-scrolled:border-line data-scrolled:bg-paper/95 data-scrolled:shadow-[0_8px_24px_-16px_rgba(42,22,7,0.35)]"
      >
        {/* Lebar dan jarak tepi sama dengan Container, supaya logo sejajar dengan isi halaman. */}
        <div className="mx-auto flex max-w-[1200px] items-center justify-between gap-6 px-6 py-3 md:px-8 lg:px-12">
          <Link href="/" className="flex min-w-0 items-center gap-3 no-underline">
            <Image
              src="/images/logo-mandala.png"
              alt="Logo Mahameru"
              width={44}
              height={44}
              priority
              className="h-11 w-11 object-contain"
            />
            <span className="flex min-w-0 flex-col leading-tight">
              <span className="font-serif text-lead leading-tight font-bold text-brown">{site.name}</span>
              <span className="text-cap leading-snug text-muted">Konsultasi bersama {site.henry.name}</span>
            </span>
          </Link>

          <nav aria-label="Menu utama" className="hidden items-center gap-6 xl:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="font-semibold text-ink no-underline transition-colors duration-300 hover:text-gold">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden xl:block">
            <Button href={waLink(waMessages.umum)} className="!min-h-11 !px-6" external>
              <ChatIcon /> WhatsApp
            </Button>
          </div>

          <details className="relative xl:hidden">
            <summary
              aria-label="Buka menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-ctl border border-[#d9cbb4] text-brown"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav
              aria-label="Menu"
              className="absolute top-14 right-0 flex w-64 flex-col rounded-card border border-line bg-paper p-2 shadow-lg"
            >
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="rounded-ctl px-4 py-3 font-semibold text-ink no-underline hover:bg-cream">
                  {n.label}
                </Link>
              ))}
            </nav>
          </details>
        </div>
      </header>
    </>
  );
}

export function SiteFooter() {
  return (
    <footer className="bg-brown-deep text-cap text-[#d9cbb4]">
      <div className="mx-auto grid max-w-[1200px] grid-cols-1 gap-x-6 gap-y-8 px-6 pt-12 pb-8 md:grid-cols-12 md:px-8 lg:px-12">
        <div className="flex flex-col gap-2 md:col-span-6 lg:col-span-4">
          <span className="font-serif text-h4 font-bold text-sand-soft">{site.name}</span>
          <span>{site.address.full}</span>
          <span>
            WhatsApp {site.henry.name.split(" ")[0]}: {site.henry.phoneDisplay}
          </span>
          <span className="flex gap-4">
            <a href={site.henry.instagram} className="text-sand" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={site.henry.tiktok} className="text-sand" target="_blank" rel="noopener noreferrer">TikTok</a>
          </span>
        </div>
        <nav aria-label="Menu footer" className="flex flex-col gap-2 md:col-span-6 lg:col-span-3">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-[#d9cbb4]">
              {n.label}
            </Link>
          ))}
        </nav>
        <p className="m-0 md:col-span-12 lg:col-span-5">
          Situs ini dikelola oleh {site.henry.name} ({site.henry.brand}), {site.henry.role}{" "}
          {site.name}. Situs resmi pengelola:{" "}
          <a href={site.officialUrl} className="text-sand" rel="noopener">{site.officialLabel}</a>. Gambar
          bertanda ilustrasi merupakan rencana pengembang. Informasi dan spesifikasi dapat berubah sesuai
          ketentuan pengembang.
        </p>
      </div>
    </footer>
  );
}

/** Dua tombol yang menempel di bawah layar HP. Muncul setelah tombol di bagian pembuka terlewati. */
export function MobileActionBar() {
  return (
    <div
      data-bar
      className="fixed inset-x-0 bottom-0 z-50 flex gap-3 border-t border-[#e0d3be] bg-ivory/95 px-4 py-3 backdrop-blur md:hidden"
    >
      <a
        href={waLink(waMessages.umum)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-brown font-bold text-paper no-underline"
      >
        <ChatIcon /> WhatsApp
      </a>
      <Link
        href="/#kunjungan"
        className="flex min-h-12 flex-1 items-center justify-center rounded-full border-[1.5px] border-brown font-bold text-brown no-underline"
      >
        Atur kunjungan
      </Link>
    </div>
  );
}
