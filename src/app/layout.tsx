import { Analytics } from "@vercel/analytics/next";
import type { Metadata } from "next";
import localFont from "next/font/local";
import { Motion } from "@/components/motion";
import { motionFlagScript } from "@/components/motion-flag";
import { MobileActionBar, SiteFooter, SiteHeader } from "@/components/site-chrome";
import { site } from "@/content/site";
import "./globals.css";

// Font disimpan di repo (bukan diambil dari Google saat build),
// jadi build tetap jalan di lingkungan mana pun.
const cormorant = localFont({
  src: [
    { path: "./fonts/cormorant-garamond-latin-500-normal.woff2", weight: "500" },
    { path: "./fonts/cormorant-garamond-latin-500-italic.woff2", weight: "500", style: "italic" },
    { path: "./fonts/cormorant-garamond-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/cormorant-garamond-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-cormorant",
  display: "swap",
});

const jakarta = localFont({
  src: [
    { path: "./fonts/plus-jakarta-sans-latin-400-normal.woff2", weight: "400" },
    { path: "./fonts/plus-jakarta-sans-latin-600-normal.woff2", weight: "600" },
    { path: "./fonts/plus-jakarta-sans-latin-700-normal.woff2", weight: "700" },
  ],
  variable: "--font-jakarta",
  display: "swap",
});

const description =
  "Taman pemakaman di perbukitan Hambalang, Sentul, dengan Taman Amerta Fajar (Universal), Taman Luhur Mulia (Muslim), dan Taman Pusaka Utama (Chinese). Sekali bayar tanpa biaya perawatan, dapat dicicil.";

export const metadata: Metadata = {
  metadataBase: new URL(site.url),
  title: {
    default: "Mahameru Memorial Park Sentul · Kavling Makam di Hambalang",
    template: "%s · Mahameru Memorial Park",
  },
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "id_ID",
    siteName: "Mahameru Memorial Park · Henry Haryono",
    title: "Mahameru Memorial Park Sentul",
    description,
  },
  robots: { index: true, follow: true },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    // suppressHydrationWarning: atribut data-js/data-motion dipasang skrip di <head> sebelum React aktif.
    <html lang="id" className={`${cormorant.variable} ${jakarta.variable}`} suppressHydrationWarning>
      <head>
        <script dangerouslySetInnerHTML={{ __html: motionFlagScript }} />
      </head>
      <body>
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
        <MobileActionBar />
        <Motion />
        <Analytics />
      </body>
    </html>
  );
}
