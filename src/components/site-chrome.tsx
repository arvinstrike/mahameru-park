import Image from "next/image";
import Link from "next/link";
import { site, waLink, waMessages } from "@/content/site";
import { Button, ChatIcon } from "./ui";

const nav = [
  { href: "/#taman", label: "Taman & Kavling" },
  { href: "/#progres", label: "Progres" },
  { href: "/#cara-beli", label: "Cara Pembelian" },
  { href: "/#kunjungan", label: "Lokasi & Kunjungan" },
  { href: "/#tanya-jawab", label: "Tanya Jawab" },
];

export function SiteHeader() {
  return (
    <>
      <div className="bg-brown-deep px-4 py-2 text-center text-[13px] text-[#e4d6bf]">
        Situs informasi dan pemasaran oleh {site.henry.name}, {site.henry.role} {site.name} ·
        Situs resmi pengelola:{" "}
        <a href={site.officialUrl} className="text-sand underline" rel="noopener">
          {site.officialLabel}
        </a>
      </div>
      <header className="sticky top-0 z-40 border-b border-line bg-paper/95 backdrop-blur">
        <div className="mx-auto flex max-w-[1280px] items-center justify-between gap-4 px-5 py-3 md:px-10 lg:px-12">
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
              <span className="font-serif text-[22px] font-bold text-brown">{site.name}</span>
              <span className="text-[13px] text-muted">Konsultasi bersama {site.henry.name}</span>
            </span>
          </Link>

          <nav aria-label="Menu utama" className="hidden items-center gap-5 text-sm font-semibold lg:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="text-ink no-underline hover:text-gold">
                {n.label}
              </Link>
            ))}
          </nav>
          <div className="hidden lg:block">
            <Button href={waLink(waMessages.umum)} className="!min-h-11 !px-5 text-[15px]" external>
              <ChatIcon /> WhatsApp
            </Button>
          </div>

          <details className="relative lg:hidden">
            <summary
              aria-label="Buka menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-[10px] border border-[#d9cbb4] text-brown"
            >
              <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav
              aria-label="Menu"
              className="absolute right-0 top-14 flex w-64 flex-col rounded-2xl border border-line bg-paper p-2 shadow-lg"
            >
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="rounded-xl px-4 py-3 font-semibold text-ink no-underline hover:bg-cream">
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
    <footer className="bg-brown-deep text-sm text-[#d9cbb4]">
      <div className="mx-auto flex max-w-[1200px] flex-wrap gap-x-14 gap-y-7 px-5 pb-8 pt-10 md:px-10 lg:px-12">
        <div className="flex min-w-0 flex-[1_1_260px] flex-col gap-2">
          <span className="font-serif text-2xl font-bold text-sand-soft">{site.name}</span>
          <span>{site.address.full}</span>
          <span>
            WhatsApp {site.henry.name.split(" ")[0]}: {site.henry.phoneDisplay}
          </span>
          <span className="flex gap-4">
            <a href={site.henry.instagram} className="text-sand" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={site.henry.tiktok} className="text-sand" target="_blank" rel="noopener noreferrer">TikTok</a>
          </span>
        </div>
        <nav aria-label="Menu footer" className="flex min-w-0 flex-[1_1_160px] flex-col gap-1.5">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-[#d9cbb4]">
              {n.label}
            </Link>
          ))}
        </nav>
        <p className="m-0 min-w-0 flex-[2_1_380px]">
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

/** Dua tombol yang menempel di bawah layar HP. */
export function MobileActionBar() {
  return (
    <div className="fixed inset-x-0 bottom-0 z-50 flex gap-2.5 border-t border-[#e0d3be] bg-ivory/95 px-4 py-3 backdrop-blur md:hidden">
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
        Kunjungan
      </Link>
    </div>
  );
}
