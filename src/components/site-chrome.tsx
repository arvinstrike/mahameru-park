import Image from "next/image";
import Link from "next/link";
import { site, waLink, waMessages } from "@/content/site";
import { ChatIcon } from "./ui";

const nav = [
  { href: "/#taman", label: "Taman" },
  { href: "/#progres", label: "Progres" },
  { href: "/#cara-beli", label: "Pembelian" },
  { href: "/#lokasi", label: "Lokasi" },
  { href: "/#tanya-jawab", label: "Tanya jawab" },
];

export function SiteHeader() {
  return (
    <>
      <div className="relative z-50 border-b border-rule bg-night px-6 py-2 text-center text-cap text-mist">
        Situs informasi oleh {site.henry.name}, {site.henry.role} · Situs resmi pengelola:{" "}
        <a href={site.officialUrl} className="text-haze underline" rel="noopener">
          {site.officialLabel}
        </a>
      </div>
      {/* Transparan di atas foto pembuka (-mb-20), lalu gelap padat setelah halaman di-scroll. */}
      <header
        data-header
        className="sticky top-0 z-40 -mb-20 h-20 border-b border-transparent transition-[background-color,border-color] duration-500 data-scrolled:border-rule data-scrolled:bg-night/90 data-scrolled:backdrop-blur"
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-6 px-6 md:px-8 lg:px-16">
          <Link href="/" className="flex min-w-0 items-center gap-3 text-sand-soft no-underline">
            <Image src="/images/logo-mandala.png" alt="Logo Mahameru" width={40} height={40} priority className="h-10 w-10 object-contain" />
            <span className="font-serif text-lead leading-none font-semibold md:text-h4">{site.name}</span>
          </Link>

          <nav aria-label="Menu utama" className="hidden items-center gap-8 lg:flex">
            {nav.map((n) => (
              <Link key={n.href} href={n.href} className="text-sand-soft no-underline transition-colors duration-300 hover:text-sand">
                {n.label}
              </Link>
            ))}
            <a
              href={waLink(waMessages.umum)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sand-soft/50 px-6 font-semibold text-sand-soft no-underline transition-colors duration-300 hover:bg-sand-soft hover:text-night"
            >
              <ChatIcon /> WhatsApp
            </a>
          </nav>

          <details className="relative lg:hidden">
            <summary
              aria-label="Buka menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-sand-soft/50 text-sand-soft"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav aria-label="Menu" className="absolute top-14 right-0 flex w-64 flex-col border border-rule bg-night p-2">
              {nav.map((n) => (
                <Link key={n.href} href={n.href} className="px-4 py-3 text-sand-soft no-underline hover:bg-night-2">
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
    <footer className="border-t border-rule text-cap text-mist">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-x-6 gap-y-8 px-6 pt-12 pb-8 md:grid-cols-12 md:px-8 lg:px-16">
        <div className="flex flex-col gap-2 md:col-span-6 lg:col-span-5">
          <span className="font-serif text-h4 font-medium text-sand-soft">{site.name}</span>
          <span>{site.address.full}</span>
          <span>
            WhatsApp {site.henry.name.split(" ")[0]}: {site.henry.phoneDisplay}
          </span>
          <span className="flex gap-4">
            <a href={site.henry.instagram} className="text-haze" target="_blank" rel="noopener noreferrer">Instagram</a>
            <a href={site.henry.tiktok} className="text-haze" target="_blank" rel="noopener noreferrer">TikTok</a>
          </span>
        </div>
        <nav aria-label="Menu footer" className="flex flex-col gap-2 md:col-span-6 lg:col-span-2">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-mist">
              {n.label}
            </Link>
          ))}
        </nav>
        <p className="m-0 md:col-span-12 lg:col-span-5">
          Situs ini dikelola oleh {site.henry.name} ({site.henry.brand}), {site.henry.role} {site.name}. Situs resmi
          pengelola: <a href={site.officialUrl} className="text-haze" rel="noopener">{site.officialLabel}</a>. Gambar
          bertanda ilustrasi merupakan rencana pengembang. Harga, informasi, dan spesifikasi dapat berubah sesuai
          ketentuan pengembang.
        </p>
      </div>
    </footer>
  );
}

/** Dua tombol yang menempel di bawah layar HP. Muncul setelah tombol di bagian pembuka terlewati. */
export function MobileActionBar() {
  return (
    <div data-bar className="fixed inset-x-0 bottom-0 z-50 flex gap-3 border-t border-rule bg-night/95 px-4 py-3 backdrop-blur md:hidden">
      <a
        href={waLink(waMessages.umum)}
        target="_blank"
        rel="noopener noreferrer"
        className="flex min-h-12 flex-1 items-center justify-center gap-2 rounded-full bg-sand font-semibold text-night no-underline"
      >
        <ChatIcon /> WhatsApp
      </a>
      <Link
        href="/#kunjungan"
        className="flex min-h-12 flex-1 items-center justify-center rounded-full border border-sand-soft/50 font-semibold text-sand-soft no-underline"
      >
        Atur kunjungan
      </Link>
    </div>
  );
}
