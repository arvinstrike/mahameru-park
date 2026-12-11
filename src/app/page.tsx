import Image from "next/image";
import Link from "next/link";
import { ProgressCompare } from "@/components/progress-compare";
import { UnitTable } from "@/components/unit-table";
import { Button, ChatIcon, Container, grid, IllustrationTag, section, SectionTitle, V } from "@/components/ui";
import { VisitForm } from "@/components/visit-form";
import { faqs, gardens, hasTodo, plain, site, unitTypes, waLink, waMessages } from "@/content/site";
import type { CSSProperties, ReactNode } from "react";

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

const check = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7a5a22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

/** Urutan tampil untuk animasi bertahap (120ms per langkah). */
const order = (i: number) => ({ "--i": i }) as CSSProperties;

/** Judul bagian dan pengantarnya, selebar 8 kolom (±70 karakter per baris). */
function SectionIntro({ id, title, children }: { id: string; title: string; children?: ReactNode }) {
  return (
    <div className={grid}>
      <div id={id} data-reveal className="flex scroll-mt-24 flex-col gap-3 lg:col-span-8">
        <SectionTitle>{title}</SectionTitle>
        {children && <p className="m-0">{children}</p>}
      </div>
    </div>
  );
}

/** Dua kolom pembelian dibuat sejajar baris per baris supaya mudah dibandingkan. */
const purchase = [
  {
    title: "Pembelian lebih awal",
    badge: "Harga lebih ringan",
    featured: true,
    rows: [
      { label: "Harga", value: "Harga khusus, lebih ringan dibanding pembelian saat dibutuhkan." },
      {
        label: "Pembayaran",
        value: <>Dapat dicicil: uang muka <V v={site.installment.dp} />, tenor <V v={site.installment.tenor} /></>,
      },
      {
        label: "Pilihan kavling",
        value: <>Lebih leluasa, termasuk kavling yang berdampingan <V v={site.adjacentUnits} /></>,
      },
      { label: "Pengurusan", value: "Selesai jauh hari, sehingga keluarga tidak perlu mengurusnya saat sedang berduka." },
    ],
    cta: { label: "Minta simulasi cicilan", href: waLink(waMessages.cicil), variant: "solid" as const },
  },
  {
    title: "Pembelian saat dibutuhkan",
    badge: null,
    featured: false,
    rows: [
      { label: "Harga", value: "Lebih tinggi dibanding pembelian lebih awal." },
      { label: "Pembayaran", value: "Tunai dan lunas." },
      { label: "Pilihan kavling", value: "Sesuai kavling yang masih tersedia saat itu." },
      { label: "Pengurusan", value: <>Dilakukan saat itu juga. Kavling tersedia mulai <V v={site.readyFrom} /></> },
    ],
    cta: { label: "Hubungi Henry", href: waLink(waMessages.darurat), variant: "outline" as const },
  },
];

const steps = [
  { title: "Bertanya melalui WhatsApp", text: "Henry mengirimkan daftar harga dan kavling yang masih tersedia." },
  { title: "Mengunjungi lokasi", text: "Melihat langsung taman dan kavling bersama Henry." },
  { title: "Memilih kavling dan cara bayar", text: "Tunai, atau dicicil untuk pembelian lebih awal." },
  { title: "Menyelesaikan pembayaran", text: "Dokumen pembelian diterbitkan sesuai ketentuan pengembang." },
];

export default function Home() {
  const [plan, actual] = site.progress;

  return (
    <>
      <JsonLd />

      {/* PEMBUKA */}
      <Container className={`${grid} items-center pt-8 pb-8 md:pt-16 md:pb-12`}>
        <div className="flex min-w-0 flex-col gap-6 lg:col-span-7">
          <span className="text-cap font-bold tracking-[0.1em] text-gold uppercase">
            Hambalang, Sentul · Diluncurkan {site.launch}
          </span>
          <h1 className="font-serif text-h2 font-semibold text-brown md:text-h1">
            {site.name}
            <span className="mt-2 block text-h4 leading-tight md:text-h3">Taman pemakaman di perbukitan Sentul</span>
          </h1>
          <p className="m-0 text-body md:text-lead">
            Tiga taman yang tertata rapi di perbukitan Hambalang. Cukup sekali bayar, tanpa biaya
            perawatan, dan dapat dicicil bila dipesan lebih awal.
          </p>
          <div data-hero-cta className="flex flex-wrap gap-3">
            <Button href={waLink(waMessages.harga)} external>
              <ChatIcon /> Minta daftar harga
            </Button>
            <Button href="#kunjungan" variant="outline">
              Atur jadwal kunjungan
            </Button>
          </div>
          <div className="flex items-center gap-3">
            {site.henry.photo ? (
              <Image src={site.henry.photo} alt={site.henry.name} width={48} height={48} className="h-12 w-12 rounded-full object-cover" />
            ) : (
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-[#e6d9c3] text-cap text-muted">
                Foto
              </span>
            )}
            <p className="m-0 text-cap text-muted">
              <strong className="text-brown">{site.henry.name}</strong>, {site.henry.role} Mahameru
              <br />
              Biasanya membalas dalam <V v={site.henry.replyTime} />
            </p>
          </div>
        </div>
        <figure className="relative m-0 min-w-0 overflow-hidden rounded-card lg:col-span-5">
          <Image
            src="/images/gerbang.webp"
            alt="Ilustrasi gerbang Mahameru Memorial Park"
            width={810}
            height={374}
            priority
            sizes="(min-width: 1024px) 460px, 100vw"
            className="gerak-pelan aspect-[4/3] w-full object-cover"
          />
          <IllustrationTag>Ilustrasi gerbang utama</IllustrationTag>
        </figure>
      </Container>

      {/* STRIP KEPERCAYAAN */}
      <Container>
        <ul className="m-0 grid list-none grid-cols-1 gap-x-6 gap-y-4 rounded-card border border-line bg-paper p-6 sm:grid-cols-2 md:px-8 lg:grid-cols-4">
          <li className="flex items-start gap-3">
            {check}
            <span>
              <strong className="text-brown">Sekali bayar</strong>
              <br />
              Tanpa iuran perawatan tahunan
            </span>
          </li>
          <li className="flex items-start gap-3">
            {check}
            <span>
              <strong className="text-brown">Pengembang</strong>
              <br />
              <V v={site.developer} />
            </span>
          </li>
          <li className="flex items-start gap-3">
            {check}
            <span>
              <strong className="text-brown">Legalitas</strong>
              <br />
              <V v={site.legal} />
            </span>
          </li>
          <li className="flex items-start gap-3">
            {check}
            <span>
              <strong className="text-brown">Progres terbaru</strong>
              <br />
              <a href="#progres" className="font-semibold text-gold">Foto lokasi, Desember 2026</a>
            </span>
          </li>
        </ul>
      </Container>

      {/* SEKILAS */}
      <Container className="pt-6 md:pt-8">
        <div className="grid grid-cols-1 gap-x-6 gap-y-6 rounded-card bg-brown p-6 text-sand-soft md:p-12 lg:grid-cols-12">
          <h2 className="font-serif text-h3 font-semibold text-sand md:text-h2 lg:col-span-4">Sekilas Mahameru</h2>
          <dl className="m-0 grid grid-cols-1 gap-x-8 gap-y-6 md:grid-cols-2 lg:col-span-8">
            <div>
              <dt className="mb-1 font-bold text-sand">Lokasi</dt>
              <dd className="m-0">{site.address.street}, {site.address.locality}. Dari Tol Jagorawi, keluar di exit Sirkuit Sentul.</dd>
            </div>
            <div>
              <dt className="mb-1 font-bold text-sand">Taman</dt>
              <dd className="m-0">{gardens.map((g) => `${g.name.replace("Taman ", "")} (${g.label})`).join(", ")}.</dd>
            </div>
            <div>
              <dt className="mb-1 font-bold text-sand">Tipe kavling</dt>
              <dd className="m-0">Single Burial untuk 1 orang dan Semi Private untuk hingga 2 orang.</dd>
            </div>
            <div>
              <dt className="mb-1 font-bold text-sand">Biaya</dt>
              <dd className="m-0">
                Sekali bayar, tanpa biaya perawatan. Harga mulai <V v={site.priceFrom} />
              </dd>
            </div>
          </dl>
        </div>
      </Container>

      {/* TAMAN & TIPE */}
      <Container className={`flex flex-col gap-8 ${section}`}>
        <SectionIntro id="taman" title="Tiga taman dalam satu kawasan">
          Seluruh batu nisan dipasang rata dengan tanah sehingga taman tetap lapang, rapi, dan mudah dirawat.
        </SectionIntro>

        {/* 4 + 4 + 4 kolom di desktop. Kartu berbagi baris (subgrid) supaya atribut di bawahnya sejajar. */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {gardens.map((g, i) => {
            const types = unitTypes.filter((u) => u.sizes[g.slug]).map((u) => u.name);
            return (
              <article
                key={g.slug}
                data-reveal
                style={order(i)}
                className="group flex min-w-0 flex-col overflow-hidden rounded-card border border-line bg-paper md:row-span-3 md:grid md:grid-rows-subgrid md:gap-y-0 md:last:col-span-2 lg:last:col-span-1"
              >
                <div className="overflow-hidden">
                  <Image
                    src={g.image}
                    alt={g.imageAlt}
                    width={808}
                    height={440}
                    sizes="(min-width: 1024px) 360px, 100vw"
                    className="aspect-video w-full object-cover motion-safe:transition-transform motion-safe:duration-700 motion-safe:ease-fajar motion-safe:group-hover:scale-[1.04]"
                  />
                </div>
                <div className="flex flex-col gap-3 px-6 pt-6 pb-4">
                  <span className="self-start rounded-full px-3 py-1 text-cap font-bold" style={{ background: g.tone.bg, color: g.tone.fg }}>
                    {g.label}
                  </span>
                  <h3 className="font-serif text-h4 font-semibold text-brown">{g.name}</h3>
                  <p className="m-0">
                    <V v={g.audience} />. {g.description}
                  </p>
                </div>
                {/* Atribut yang sama di setiap kartu, pada ketinggian yang sama. */}
                <div className="mx-6 flex flex-col justify-between gap-2 border-t border-line pt-4 pb-4">
                  <p className="m-0 text-cap text-muted">
                    <strong className="text-brown">Tipe kavling:</strong> {types.join(" · ")}
                  </p>
                  <Link href={`/taman/${g.slug}/`} className="inline-flex min-h-11 items-center self-start font-bold text-gold">
                    Lihat denah dan detail →
                  </Link>
                </div>
              </article>
            );
          })}
        </div>

        <div data-reveal className="mt-4 flex flex-col gap-4">
          <h3 className="font-serif text-h4 font-semibold text-brown md:text-h3">Tipe dan luas kavling</h3>
          <UnitTable />
          <p className="m-0 text-cap text-muted">
            Semi Private dibatasi tembok atau tanaman di sisi kiri, kanan, dan belakang. Luas dan harga dapat
            berubah sesuai ketentuan pengembang.
          </p>
        </div>

        <div data-reveal className="grid grid-cols-1 gap-6 rounded-card bg-cream p-6 md:p-8 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-4">
            <h3 className="mb-2 font-serif text-h4 font-semibold text-brown md:text-h3">Sekali bayar, untuk selamanya</h3>
            <p className="m-0">Setelah pembelian, tidak ada iuran perawatan tahunan.</p>
          </div>
          <div className="flex flex-col gap-2 lg:col-span-5">
            <span><strong className="text-brown">Sudah termasuk:</strong> <V v={site.package.included} /></span>
            <span><strong className="text-brown">Belum termasuk:</strong> <V v={site.package.excluded} /></span>
          </div>
          <div className="lg:col-span-3 lg:justify-self-end">
            <Button href={waLink(waMessages.harga)} external>Minta daftar harga</Button>
          </div>
        </div>
      </Container>

      {/* PROGRES */}
      <Container className={`flex flex-col gap-8 ${section}`}>
        <SectionIntro id="progres" title="Rencana dan progres pembangunan">
          Foto diambil langsung di lokasi dan diperbarui setiap bulan. Gedung utama nantinya berfungsi
          sebagai <V v={site.buildingFunction} />
        </SectionIntro>
        <div className={grid}>
          <div data-reveal className="lg:col-span-8">
            <ProgressCompare plan={plan} actual={actual} />
          </div>
          <div data-reveal style={order(1)} className="flex flex-col gap-4 lg:col-span-4">
            <p className="m-0 rounded-card bg-cream p-6">
              <strong className="text-brown">Geser garis di tengah gambar</strong> untuk membandingkan
              ilustrasi rencana dengan kondisi lapangan saat ini.
            </p>
            <dl className="m-0 flex flex-col gap-4">
              <div>
                <dt className="text-cap font-bold text-gold">Foto terakhir</dt>
                <dd className="m-0">{actual.title}</dd>
              </div>
              <div>
                <dt className="text-cap font-bold text-gold">Mulai dapat digunakan</dt>
                <dd className="m-0"><V v={site.readyFrom} /></dd>
              </div>
            </dl>
          </div>
        </div>
      </Container>

      {/* CARA BELI */}
      <Container className={`flex flex-col gap-8 ${section}`}>
        <SectionIntro id="cara-beli" title="Membeli lebih awal atau saat dibutuhkan" />

        {/* Kedua kartu berbagi baris yang sama (subgrid), jadi Harga sejajar dengan Harga, dan seterusnya. */}
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
          {purchase.map((p, i) => (
            <article
              key={p.title}
              data-reveal
              style={order(i)}
              className={`flex flex-col gap-4 rounded-card p-6 md:row-span-6 md:grid md:grid-rows-subgrid md:p-8 ${
                p.featured ? "border-2 border-brown bg-paper" : "border-2 border-transparent bg-cream"
              }`}
            >
              <div className="flex flex-wrap items-center justify-between gap-3">
                <h3 className="font-serif text-h4 font-semibold text-brown md:text-h3">{p.title}</h3>
                {p.badge && (
                  <span className="rounded-full bg-brown px-3 py-1 text-cap font-bold text-sand-soft">{p.badge}</span>
                )}
              </div>
              {p.rows.map((r) => (
                <div key={r.label} className="border-t border-line pt-4">
                  <p className="m-0 text-cap font-bold text-gold">{r.label}</p>
                  <p className="m-0">{r.value}</p>
                </div>
              ))}
              <Button href={p.cta.href} variant={p.cta.variant} className="self-start md:self-end md:justify-self-start" external>
                {p.cta.label}
              </Button>
            </article>
          ))}
        </div>

        <div className="mt-4 flex flex-col gap-6">
          <h3 className="font-serif text-h4 font-semibold text-brown md:text-h3">Langkah pembelian</h3>
          {/* 3 + 3 + 3 + 3 kolom di desktop. Garis jalur tergambar saat di-scroll. */}
          <ol className="m-0 grid list-none grid-cols-1 gap-6 p-0 lg:grid-cols-4">
            {steps.map((s, i) => (
              <li key={s.title} data-reveal style={order(i)} className="relative flex gap-4 lg:flex-col">
                {i < steps.length - 1 && (
                  <span
                    aria-hidden="true"
                    className="jalur-garis absolute top-10 -bottom-6 left-5 w-0.5 origin-top -translate-x-1/2 bg-gold lg:top-5 lg:-right-6 lg:bottom-auto lg:left-10 lg:h-0.5 lg:w-auto lg:origin-left lg:translate-x-0 lg:-translate-y-1/2"
                  />
                )}
                <span className="relative z-10 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border-[1.5px] border-brown bg-ivory font-bold text-brown">
                  {i + 1}
                </span>
                <div className="flex flex-col gap-1 pt-2 lg:pt-0 lg:pr-6">
                  <p className="m-0 font-bold text-brown">{s.title}</p>
                  <p className="m-0 text-muted">{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
      </Container>

      {/* LOKASI & KUNJUNGAN */}
      <Container className={`${grid} items-start ${section}`}>
        <div id="kunjungan" data-reveal className="flex min-w-0 scroll-mt-24 flex-col gap-4 lg:col-span-6">
          <SectionTitle>Lokasi dan kunjungan</SectionTitle>
          <p className="m-0">{site.address.full}</p>
          <ul className="m-0 flex list-disc flex-col gap-2 pl-6">
            {site.routes.map((r) => (
              <li key={r.from}>
                <strong>Dari {r.from}:</strong> <V v={r.detail} />
              </li>
            ))}
          </ul>
          <figure className="relative m-0 overflow-hidden rounded-card">
            <Image src="/images/masterplan.webp" alt="Ilustrasi master plan Mahameru Memorial Park" width={810} height={556} sizes="(min-width: 1024px) 540px, 100vw" className="aspect-[16/10] w-full object-cover" />
            <IllustrationTag>Ilustrasi master plan</IllustrationTag>
          </figure>
          <Button href={site.mapsUrl} variant="outline" className="self-start" external>
            Buka di Google Maps
          </Button>
        </div>
        <div data-reveal style={order(1)} className="min-w-0 lg:col-span-6">
          <VisitForm>
            <p className="m-0">
              Jadwal kunjungan: <V v={site.visit.schedule} /> · Titik temu: <V v={site.visit.meetingPoint} />
            </p>
          </VisitForm>
        </div>
      </Container>

      {/* HENRY */}
      <Container className={section}>
        <div data-reveal className="grid grid-cols-1 items-center gap-8 rounded-card border border-line bg-paper p-6 md:grid-cols-12 md:p-12">
          <div className="md:col-span-4 lg:col-span-3">
            {site.henry.photo ? (
              <Image src={site.henry.photo} alt={`Foto ${site.henry.name}`} width={400} height={480} className="aspect-[5/6] w-full max-w-[240px] rounded-card object-cover" />
            ) : (
              <div className="flex aspect-[5/6] w-full max-w-[240px] items-center justify-center rounded-card bg-[#efe6d6] p-4 text-center text-cap text-muted">
                P10 · Foto profil Henry
              </div>
            )}
          </div>
          <div className="flex min-w-0 flex-col gap-4 md:col-span-8 lg:col-span-9">
            <SectionTitle>Konsultasi bersama Henry</SectionTitle>
            <p className="m-0"><V v={site.henry.greeting} /></p>
            <p className="m-0 text-muted">
              {site.henry.role} Mahameru sejak <V v={site.henry.since} />
              <br />
              Instagram dan TikTok:{" "}
              <a href={site.henry.instagram} className="font-semibold text-gold" target="_blank" rel="noopener noreferrer">@rumahmewahabadi</a>
            </p>
            <Button href={waLink(waMessages.umum)} className="self-start" external>
              WhatsApp {site.henry.phoneDisplay}
            </Button>
          </div>
        </div>
      </Container>

      {/* TANYA JAWAB: 8 kolom di tengah */}
      <Container className={`${grid} ${section}`}>
        <div data-reveal className="flex flex-col gap-6 lg:col-span-8 lg:col-start-3">
          <div id="tanya-jawab" className="scroll-mt-24">
            <SectionTitle>Pertanyaan yang sering diajukan</SectionTitle>
          </div>
          <div className="flex flex-col border-t border-[#e0d3be]">
            {faqs.map((f) => (
              <details key={f.q} className="faq group border-b border-[#e0d3be]">
                <summary className="flex min-h-12 cursor-pointer items-center justify-between gap-4 py-4 font-semibold text-brown md:text-lead">
                  {f.q}
                  <span aria-hidden="true" className="text-h4 leading-none text-gold motion-safe:transition-transform motion-safe:duration-500 group-open:rotate-45">+</span>
                </summary>
                <p className="m-0 pb-6"><V v={f.a} /></p>
              </details>
            ))}
          </div>
        </div>
      </Container>

      {/* PENUTUP */}
      <Container className="py-16 md:py-24">
        <div data-reveal className="grid grid-cols-1 gap-6 rounded-card bg-brown p-8 md:p-12 lg:grid-cols-12 lg:items-center">
          <div className="flex flex-col gap-2 lg:col-span-7">
            <h2 className="font-serif text-h3 font-semibold text-sand-soft md:text-h2">Ada yang ingin ditanyakan?</h2>
            <p className="m-0 text-[#e4d6bf]">Silakan bertanya lebih dulu, tanpa kewajiban membeli.</p>
          </div>
          <div className="flex flex-wrap gap-3 lg:col-span-5 lg:justify-end">
            <Button href={waLink(waMessages.umum)} variant="sand" external>Tanya melalui WhatsApp</Button>
            <Button href="#kunjungan" variant="outline-light">Atur jadwal kunjungan</Button>
          </div>
        </div>
      </Container>
    </>
  );
}
