import Image from "next/image";
import Link from "next/link";
import { site, waLink, waMessages } from "@/content/site";
import { InstagramIcon, TikTokIcon, WhatsAppIcon } from "./ui";

const nav: { href: string; label: string; short?: string }[] = [
  { href: "/#taman", label: "Taman" },
  { href: "/#progres", label: "Progres" },
  // Desktop memakai label pendek agar muat satu baris; menu HP memakai label lengkap.
  { href: "/#pre-need", label: "Pembelian Pre-need", short: "Pre-need" },
  { href: "/#at-need", label: "Pembelian At-need", short: "At-need" },
  { href: "/#lokasi", label: "Lokasi" },
  { href: "/#tanya-jawab", label: "Tanya jawab" },
  { href: "/#profil-henry", label: "Profil Henry" },
];

export function SiteHeader() {
  return (
    <>
      <div className="relative z-50 border-b border-rule bg-night px-6 py-2 text-center text-cap text-mist">
        {/* Tetap ada: domain mirip situs resmi, jadi pengunjung perlu tahu ini situs Henry. */}
        Situs informasi oleh {site.henry.name}, {site.henry.role}
      </div>
      {/* Transparan di atas foto pembuka (-mb-20), lalu gelap padat setelah halaman di-scroll. */}
      <header
        data-header
        className="sticky top-0 z-40 -mb-20 h-20 border-b border-transparent transition-[background-color,border-color] duration-500 data-scrolled:border-rule data-scrolled:bg-night/90 data-scrolled:backdrop-blur"
      >
        <div className="mx-auto flex h-full max-w-[1280px] items-center justify-between gap-6 px-6 md:px-8 lg:px-16">
          <Link href="/" className="flex min-w-0 items-center gap-3 text-sand-soft no-underline">
            <Image src="/images/logo-mandala.png" alt="Logo Mahameru" width={40} height={40} priority className="h-10 w-10 object-contain" />
            <span className="font-serif text-lead leading-none font-semibold whitespace-nowrap md:text-h4">{site.name}</span>
          </Link>

          <nav aria-label="Menu utama" className="hidden items-center gap-6 xl:flex">
            {nav.map((n) => (
              <Link
                key={n.href}
                href={n.href}
                aria-label={n.short ? n.label : undefined}
                className="whitespace-nowrap text-sand-soft no-underline transition-colors duration-300 hover:text-sand"
              >
                {n.short ?? n.label}
              </Link>
            ))}
            <a
              href={waLink(waMessages.umum)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center gap-2 rounded-full border border-sand-soft/50 px-6 font-semibold text-sand-soft no-underline transition-colors duration-300 hover:bg-sand-soft hover:text-night"
            >
              <WhatsAppIcon /> WhatsApp
            </a>
          </nav>

          <details className="relative xl:hidden">
            <summary
              aria-label="Buka menu"
              className="flex h-11 w-11 cursor-pointer items-center justify-center rounded-full border border-sand-soft/50 text-sand-soft"
            >
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true">
                <path d="M4 7h16M4 12h16M4 17h16" />
              </svg>
            </summary>
            <nav aria-label="Menu" className="absolute top-14 right-0 flex w-64 flex-col border border-rule bg-night p-2">
              {/*
                Hanya di menu HP; di desktop logo sudah berfungsi sebagai tombol kembali ke beranda.
                Tautan biasa (bukan Link) agar selalu kembali ke paling atas, termasuk dari tengah beranda.
              */}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages -- sengaja muat ulang agar selalu di paling atas */}
              <a href="/" className="px-4 py-3 text-sand-soft no-underline hover:bg-night-2">
                Beranda
              </a>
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
    <footer data-bar-stop className="border-t border-rule text-cap text-mist">
      <div className="mx-auto grid max-w-[1280px] grid-cols-1 gap-x-6 gap-y-8 px-6 pt-12 pb-8 md:grid-cols-12 md:px-8 lg:px-16">
        <div className="flex flex-col gap-2 md:col-span-6 lg:col-span-5">
          <span className="font-serif text-h4 font-medium text-sand-soft">{site.name}</span>
          <span>{site.address.full}</span>
          <ContactList className="mt-2" />
        </div>
        <nav aria-label="Menu footer" className="flex flex-col gap-2 md:col-span-6 lg:col-span-2">
          {nav.map((n) => (
            <Link key={n.href} href={n.href} className="text-mist">
              {n.label}
            </Link>
          ))}
        </nav>
        <p className="m-0 md:col-span-12 lg:col-span-5">
          Dikelola oleh {site.henry.name}, {site.henry.role}. Gambar ilustrasi dan harga dapat berubah.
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
        <WhatsAppIcon onLight /> WhatsApp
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

/**
 * Kontak Henry: WhatsApp, Instagram, TikTok dalam satu gaya (ikon + teks, sejajar di tepi kiri).
 * Dipakai di footer dan di bagian Henry, supaya tampilannya selalu sama.
 */
export function ContactList({ large = false, className = "" }: { large?: boolean; className?: string }) {
  const contacts = [
    { href: waLink(waMessages.umum), icon: <WhatsAppIcon />, label: site.henry.phoneDisplay, name: "WhatsApp" },
    { href: site.henry.instagram, icon: <InstagramIcon />, label: site.henry.handle, name: "Instagram" },
    { href: site.henry.tiktok, icon: <TikTokIcon />, label: site.henry.handle, name: "TikTok" },
  ];
  return (
    <ul className={`m-0 flex list-none flex-col p-0 ${large ? "gap-1 text-body md:text-lead" : ""} ${className}`}>
      {contacts.map((c) => (
        <li key={c.name}>
          <a
            href={c.href}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${c.name} ${c.label}`}
            className={`inline-flex items-center gap-3 text-haze no-underline transition-colors duration-300 hover:text-sand ${large ? "min-h-11" : "min-h-9"}`}
          >
            {c.icon}
            {c.label}
          </a>
        </li>
      ))}
    </ul>
  );
}
