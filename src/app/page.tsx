import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { Button, ChatIcon, Container, Eyebrow, grid, section, Title } from "@/components/ui";
import { VisitForm } from "@/components/visit-form";
import { faqs, gardens, hasTodo, plain, site, waLink, waMessages } from "@/content/site";

function JsonLd() {
  const data = [
    {
      "@context": "https://schema.org",
      "@type": "Cemetery",
      name: site.name,
      url: site.url,
      sameAs: [site.officialUrl],
      image: `${site.url}/images/gerbang.webp`,
      address: {
        "@type": "PostalAddress",
        streetAddress: site.address.street,
        addressLocality: site.address.locality,
        addressRegion: site.address.region,
        addressCountry: "ID",
      },
      hasMap: site.mapsUrl,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      // Hanya pertanyaan yang jawabannya sudah lengkap yang masuk ke data terstruktur.
      mainEntity: faqs
        .filter((f) => !hasTodo(f.a))
        .map((f) => ({
          "@type": "Question",
          name: f.q,
          acceptedAnswer: { "@type": "Answer", text: plain(f.a) },
        })),
    },
  ];
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

/** Urutan tampil untuk animasi bertahap (120ms per langkah). */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** Gradasi gelap di atas foto supaya teks tetap terbaca. */
const shade = {
  hero: "linear-gradient(180deg, rgba(26,14,6,0.7) 0%, rgba(26,14,6,0.1) 22%, rgba(26,14,6,0.55) 50%, rgba(26,14,6,0.92) 72%, rgba(26,14,6,0.98) 100%)",
  panel: "linear-gradient(180deg, rgba(26,14,6,0) 40%, rgba(26,14,6,0.9) 100%)",
  side: "linear-gradient(90deg, rgba(26,14,6,0.92) 0%, rgba(26,14,6,0.6) 45%, rgba(26,14,6,0) 80%)",
  sideMobile: "linear-gradient(180deg, rgba(26,14,6,0.35) 0%, rgba(26,14,6,0.92) 60%)",
};

const facts = [
  { title: `Mulai ${site.startingPrice}`, text: "Single Burial, sekali bayar" },
  { title: "Dapat dicicil", text: "Untuk pembelian lebih awal" },
  { title: "Tanpa biaya perawatan", text: "Tidak ada iuran tahunan, selamanya" },
];

const purchase = {
  early: [
    `Harga lebih ringan, mulai ${site.startingPrice}`,
    "Dapat dicicil",
    "Lebih leluasa memilih kavling",
    "Keluarga tidak perlu mengurusnya saat berduka",
  ],
  later: ["Harga lebih tinggi", "Tunai dan lunas", "Sesuai kavling yang masih tersedia", "Diurus saat itu juga"],
};

const answered = faqs.filter((f) => !hasTodo(f.a));

export default function Home() {
  const [plan, actual] = site.progress;

  return (
    <>
      <JsonLd />

      {/* PEMBUKA: foto penuh, judul di atasnya. Teks dari Henry. */}
      <section className="relative flex min-h-[88svh] flex-col justify-end overflow-hidden md:min-h-[clamp(680px,62vw,900px)]">
        <Image
          src="/images/gerbang.webp"
          alt="Ilustrasi gerbang Mahameru Memorial Park"
          fill
          priority
          sizes="100vw"
          className="gerak-pelan object-cover object-[22%_center] md:object-center"
        />
        <div aria-hidden="true" className="absolute inset-0" style={{ background: shade.hero }} />
        {/* pt-40: ruang untuk header transparan di atasnya, bila teks pembuka memanjang di layar kecil */}
        <Container className="relative pt-40 pb-12 md:pb-20">
          <h1 className="m-0 font-serif text-hero font-medium text-sand-soft">{site.name}</h1>
          <p className="m-0 mt-4 max-w-[44rem] font-serif text-h4 leading-snug font-medium text-sand italic md:text-h3">
            Kawasan Pemakaman Asri, Persiapan Bijak Hari Ini, Ketenangan bagi Keluarga Nanti
          </p>
          <div className="mt-8 flex flex-wrap items-end justify-between gap-8">
            <p className="m-0 max-w-[36rem] text-body text-haze md:text-lead">
              Berikan tempat peristirahatan terakhir yang layak, terawat, dan nyaman dikunjungi keluarga di perbukitan
              Sentul. Rencanakan dari sekarang tanpa beban — sekali bayar untuk selamanya, tanpa biaya perawatan
              tahunan, dan bisa dicicil.
            </p>
            <div data-hero-cta className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href={waLink(waMessages.konsultasi)} variant="sand" external>
                Konsultasi dan Daftar Harga Gratis
              </Button>
              <Button href="#kunjungan" variant="line">
                Atur Jadwal Survei Gratis
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* PERNYATAAN + FAKTA */}
      <Container className={section}>
        <p data-reveal className="mx-auto m-0 max-w-[56rem] text-center font-serif text-[clamp(2rem,3.6vw,3.25rem)] leading-[1.2] font-medium">
          Sebuah tempat yang lapang dan tertata, <em className="text-sand">disiapkan dengan tenang</em> jauh sebelum
          dibutuhkan.
        </p>
        <ul className="m-0 mt-16 grid list-none grid-cols-1 border-y border-rule p-0 md:mt-20 md:grid-cols-3">
          {facts.map((f, i) => (
            <li
              key={f.title}
              data-reveal
              style={order(i)}
              className={`px-6 py-8 text-center ${i > 0 ? "border-t border-rule md:border-t-0 md:border-l" : ""}`}
            >
              <p className="m-0 font-serif text-h3 leading-tight font-medium text-sand">{f.title}</p>
              <p className="m-0 mt-1 text-cap text-mist">{f.text}</p>
            </li>
          ))}
        </ul>
      </Container>

      {/* TAMAN: tiga panel tinggi */}
      <section id="taman" className="scroll-mt-20 pb-24 md:pb-40">
        <Container className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div data-reveal className="flex flex-col gap-4">
            <Eyebrow>Tiga Taman, Satu Kawasan</Eyebrow>
            <Title>
              Ditata Mengikuti
              <br />
              Tradisi Setiap Keluarga
            </Title>
          </div>
          <p data-reveal style={order(1)} className="m-0 max-w-[26rem] text-mist">
            Universal, Muslim, dan Tionghoa. Seluruh batu nisan dipasang rata dengan tanah, sehingga taman tetap lapang.
          </p>
        </Container>
        <div className="grid grid-cols-1 gap-1 md:grid-cols-3">
          {gardens.map((g, i) => (
            <Link
              key={g.slug}
              href={`/taman/${g.slug}/`}
              data-reveal
              style={order(i)}
              className="group relative block h-[clamp(440px,44vw,640px)] overflow-hidden text-sand-soft no-underline"
            >
              <Image
                src={g.image}
                alt={g.imageAlt}
                fill
                sizes="(min-width: 768px) 33vw, 100vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-[1200ms] motion-safe:ease-fajar motion-safe:group-hover:scale-[1.05]"
              />
              <div aria-hidden="true" className="absolute inset-0" style={{ background: shade.panel }} />
              <div className="absolute inset-x-8 bottom-8">
                <Eyebrow>{g.label}</Eyebrow>
                <h3 className="m-0 mt-2 font-serif text-h2 leading-none font-medium">{g.name.replace("Taman ", "")}</h3>
                <p className="m-0 mt-2 text-haze">{g.description}</p>
                <p className="m-0 mt-4 font-semibold">
                  Lihat taman <span className="inline-block motion-safe:transition-transform motion-safe:duration-500 group-hover:translate-x-1">→</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PROGRES: tersibak mengikuti scroll */}
      <Container className="pb-24 md:pb-40">
        <div id="progres" className="mb-10 flex scroll-mt-28 flex-wrap items-end justify-between gap-6">
          <div data-reveal className="flex flex-col gap-4">
            <Eyebrow>Progres Pembangunan</Eyebrow>
            <Title>
              Dari Rencana
              <br />
              Menjadi Nyata
            </Title>
          </div>
          <p data-reveal style={order(1)} className="m-0 max-w-[26rem] text-mist">
            Ilustrasi gedung utama dari pengembang, lalu kondisinya di lapangan pada {actual.title}.
          </p>
        </div>
        <div data-sibak className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[21/9]">
          <Image src={actual.image} alt={actual.alt} fill sizes="(min-width: 1280px) 1152px, 100vw" className="object-cover" />
          <Image src={plan.image} alt={plan.alt} fill sizes="(min-width: 1280px) 1152px, 100vw" className="sibak object-cover" />
          <div aria-hidden="true" className="sibak-garis absolute inset-y-0 w-0.5 -translate-x-1/2 bg-sand shadow-[0_0_24px_rgba(233,211,166,0.6)]" />
          <span className="sibak-label-foto absolute bottom-4 left-4 rounded-full bg-night/70 px-3 py-1 text-cap tracking-[0.16em] uppercase md:bottom-6 md:left-6">
            {actual.title}
          </span>
          <span className="sibak-label-rencana absolute right-4 bottom-4 rounded-full bg-night/70 px-3 py-1 text-cap tracking-[0.16em] uppercase md:right-6 md:bottom-6">
            {plan.title}
          </span>
        </div>
        <p className="m-0 mt-4 text-cap text-mist">
          {plan.caption} · {actual.caption}
        </p>
      </Container>

      {/* CARA PEMBELIAN */}
      <section id="cara-beli" className="scroll-mt-20 bg-night-2">
        <Container className={section}>
          <div data-reveal className="flex flex-col gap-4">
            <Eyebrow>Cara Pembelian</Eyebrow>
            <Title>
              Lebih Awal, <em className="text-sand">Lebih Ringan</em>
            </Title>
          </div>
          <div className="mt-16 grid grid-cols-1 gap-x-16 gap-y-12 md:grid-cols-2">
            <div data-reveal>
              <h3 className="m-0 mb-6 text-lead font-semibold text-sand">Pembelian lebih awal</h3>
              <ul className="m-0 list-none border-b border-rule p-0">
                {purchase.early.map((t) => (
                  <li key={t} className="border-t border-rule py-4">{t}</li>
                ))}
              </ul>
            </div>
            <div data-reveal style={order(1)}>
              <h3 className="m-0 mb-6 text-lead font-semibold text-mist">Pembelian saat dibutuhkan</h3>
              <ul className="m-0 list-none border-b border-rule p-0 text-mist">
                {purchase.later.map((t) => (
                  <li key={t} className="border-t border-rule py-4">{t}</li>
                ))}
              </ul>
            </div>
          </div>
          <div className="mt-12 flex flex-wrap items-center gap-4">
            <Button href={waLink(waMessages.cicil)} variant="sand" external>
              Minta daftar harga dan simulasi
            </Button>
            <Button href={waLink(waMessages.darurat)} variant="line" external>
              Butuh dalam waktu dekat?
            </Button>
          </div>
        </Container>
      </section>

      {/* LOKASI: foto lebar dengan teks di atasnya */}
      <section id="lokasi" className="relative min-h-[640px] scroll-mt-20 overflow-hidden md:h-[clamp(560px,50vw,720px)]">
        <Image src="/images/masterplan.webp" alt="Ilustrasi master plan Mahameru Memorial Park" fill sizes="100vw" className="object-cover" />
        <div aria-hidden="true" className="absolute inset-0 md:hidden" style={{ background: shade.sideMobile }} />
        <div aria-hidden="true" className="absolute inset-0 hidden md:block" style={{ background: shade.side }} />
        <Container className="relative flex h-full min-h-[640px] items-end py-16 md:min-h-0 md:items-center">
          <div data-reveal className="max-w-[30rem]">
            <Eyebrow>Lokasi</Eyebrow>
            <Title className="mt-4">Di Perbukitan Hambalang</Title>
            <p className="m-0 mt-6 text-lead">{site.address.full}</p>
            <p className="m-0 mt-4 text-haze">
              Dari Tol Jagorawi, keluar di exit Sirkuit Sentul, lalu ikuti Jalur Puncak 2 sekitar 5&nbsp;km.
            </p>
            <div className="mt-8 flex flex-wrap items-center gap-4">
              <Button href="#kunjungan" variant="sand">
                Atur jadwal kunjungan
              </Button>
              <Button href={site.mapsUrl} variant="line" external>
                Buka di Google Maps
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* TANYA JAWAB: hanya pertanyaan yang jawabannya sudah lengkap */}
      <Container className={section}>
        <div className={grid}>
          <div id="tanya-jawab" data-reveal className="flex scroll-mt-28 flex-col gap-4 lg:col-span-5">
            <Eyebrow>Tanya Jawab</Eyebrow>
            <Title>Pertanyaan yang Sering Diajukan</Title>
          </div>
          <div data-reveal style={order(1)} className="border-t border-rule lg:col-span-6 lg:col-start-7">
            {answered.map((f) => (
              <details key={f.q} className="faq group border-b border-rule">
                <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-6 py-6 font-semibold md:text-lead">
                  {f.q}
                  <span aria-hidden="true" className="text-h4 leading-none font-normal text-sand motion-safe:transition-transform motion-safe:duration-500 group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="m-0 max-w-[40rem] pb-6 text-haze">{plain(f.a)}</p>
              </details>
            ))}
          </div>
        </div>
      </Container>

      {/* HENRY + KUNJUNGAN */}
      <section className="border-t border-rule">
        <Container className={`${grid} ${section} items-start`}>
          <div data-reveal className="relative aspect-[4/5] w-full max-w-[440px] overflow-hidden lg:sticky lg:top-28 lg:col-span-5">
            <Image src={site.henry.photo ?? "/images/henry-lahan.webp"} alt={`Foto ${site.henry.name}, ${site.henry.role} Mahameru Memorial Park`} fill sizes="(min-width: 1024px) 440px, 100vw" className="object-cover object-top" />
          </div>
          <div id="kunjungan" data-reveal style={order(1)} className="flex scroll-mt-28 flex-col gap-6 lg:col-span-6 lg:col-start-7">
            <Eyebrow>
              {site.henry.name} · {site.henry.role}
            </Eyebrow>
            <Title>
              Bertanya Lebih Dulu, <em className="text-sand">Tanpa Kewajiban</em>
            </Title>
            <p className="m-0 max-w-[30rem] text-haze">
              Daftar harga, simulasi cicilan, dan jadwal kunjungan diatur langsung bersama Henry melalui WhatsApp.
            </p>
            <div className="flex flex-wrap items-center gap-4">
              <Button href={waLink(waMessages.umum)} variant="sand" external>
                <ChatIcon /> WhatsApp {site.henry.phoneDisplay}
              </Button>
              <Button href={site.henry.instagram} variant="line" external>
                @rumahmewahabadi
              </Button>
            </div>
            <div className="mt-6 border-t border-rule pt-8">
              <VisitForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
