import Image from "next/image";
import Link from "next/link";
import type { CSSProperties } from "react";
import { SemiPrivateDiagram, SingleBurialDiagram } from "@/components/kavling-diagram";
import { ContactList } from "@/components/site-chrome";
import { Button, Container, Eyebrow, grid, InstagramIcon, section, TikTokIcon, Title, WhatsAppIcon } from "@/components/ui";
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
      "@type": "Person",
      name: site.henry.name,
      jobTitle: site.henry.role,
      worksFor: { "@type": "Organization", name: site.name },
      telephone: `+${site.henry.whatsapp}`,
      sameAs: [site.henry.instagram, site.henry.tiktok],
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
  { title: `Mulai ${site.startingPrice}`, text: "Single Burial" },
  { title: "Bisa dicicil", text: "Pembelian lebih awal" },
  { title: "Tanpa biaya perawatan", text: "Sekali bayar, selamanya" },
];

/**
 * Teks dari Henry, dari dua slide "Mengapa Persiapan sejak Dini Begitu Berarti?".
 * Disusun ke bawah sesuai permintaan Henry: Pre-need dengan tombolnya, lalu At-need dengan tombolnya.
 */
const purchase = {
  without: [
    {
      title: "Waktu yang Sangat Terbatas",
      text: "Situasi tak terduga dengan waktu persiapan yang singkat sering kali memaksa keluarga mengambil keputusan besar di tengah duka.",
    },
    {
      title: "Pilihan Kavling yang Terbatas",
      text: "Keluarga umumnya hanya bisa memilih unit yang tersedia saat itu, sehingga lebih sulit mendapatkan lokasi atau kavling berdampingan.",
    },
    {
      title: "Selisih Harga yang Lebih Tinggi",
      text: "Harga unit cenderung lebih tinggi bila dibutuhkan secara mendesak untuk penggunaan langsung dibandingkan perencanaan dari awal.",
    },
    {
      title: "Beban Finansial Sekaligus",
      text: "Dana yang cukup besar dalam satu waktu, seperti biaya rumah duka, pembelian lahan, prosesi pemakaman, hingga biaya tak terduga lainnya.",
    },
  ],
  with: [
    {
      title: "Ketenangan Pikiran",
      text: "Menghilangkan beban keputusan mendadak di tengah suasana duka. Semuanya sudah tertata dengan baik sejak awal.",
    },
    {
      title: "Lebih Leluasa Memilih Kavling",
      text: "Waktu yang panjang memungkinkan Anda memilih lokasi terbaik, area yang diinginkan, hingga unit berdampingan agar keluarga tetap dekat.",
    },
    {
      title: "Harga Lebih Ringan",
      text: "Harga khusus perencanaan awal yang umumnya jauh lebih hemat dibandingkan pembelian mendesak untuk penggunaan langsung.",
    },
    {
      title: "Pembayaran Bisa Dicicil",
      text: "Tersedia opsi cicilan yang ringan dan terencana, sehingga tidak membebani keuangan keluarga sekaligus.",
    },
  ],
};

const answered = faqs.filter((f) => !hasTodo(f.a));

/** Galeri: foto berbicara, keterangannya cukup beberapa kata. Kotak pertama dua kali lebih lebar. */
const gallery = [
  { src: "/images/lobi.webp", alt: "Ilustrasi lobi gedung utama Mahameru", caption: "Lobi gedung utama", span: "col-span-2 md:col-span-4" },
  { src: "/images/gedung.webp", alt: "Ilustrasi gedung utama Mahameru", caption: "Gedung utama", span: "col-span-2 md:col-span-2" },
  { src: "/images/amerta-plaza.webp", alt: "Ilustrasi plaza Taman Amerta Fajar", caption: "Amerta Fajar", span: "md:col-span-2" },
  { src: "/images/luhur-panorama.webp", alt: "Ilustrasi panorama Taman Luhur Mulia", caption: "Luhur Mulia", span: "md:col-span-2" },
  { src: "/images/pusaka-kolam.webp", alt: "Ilustrasi kolam Taman Pusaka Utama", caption: "Pusaka Utama", span: "col-span-2 md:col-span-2" },
];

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
              Sekali bayar untuk selamanya, tanpa biaya perawatan tahunan, dan bisa dicicil.
            </p>
            <div data-hero-cta className="flex flex-wrap items-center gap-x-6 gap-y-4">
              <Button href={waLink(waMessages.konsultasi)} variant="sand" external>
                <WhatsAppIcon onLight /> Konsultasi
              </Button>
              <Button href="#kunjungan" variant="line">
                Atur Jadwal Survei
              </Button>
            </div>
          </div>
        </Container>
      </section>

      {/* PERNYATAAN + FAKTA */}
      <Container className={section}>
        <ul className="m-0 grid list-none grid-cols-1 border-y border-rule p-0 md:grid-cols-3">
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
                {g.badge && (
                  <p className="m-0 mt-3 inline-flex items-center gap-2 text-cap text-sand">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M12 2 4 5v6c0 5 3.4 9.3 8 11 4.6-1.7 8-6 8-11V5z" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    {g.badge}
                  </p>
                )}
                <p className="m-0 mt-4 font-semibold">
                  Lihat taman <span className="inline-block motion-safe:transition-transform motion-safe:duration-500 group-hover:translate-x-1">→</span>
                </p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* PILIHAN KAVLING: diagram, sedikit teks */}
      <Container className="pb-24 md:pb-40">
        <div data-reveal className="mb-12 flex flex-col gap-4">
          <Eyebrow>Pilihan Kavling</Eyebrow>
          <Title>Dua Tipe Kavling</Title>
        </div>
        <div className="grid grid-cols-1 gap-x-16 gap-y-16 md:grid-cols-2">
          {[
            {
              name: "Single Burial",
              area: "2,9–3,9 m²",
              points: ["1 orang", "Batu nisan rata dengan tanah"],
              diagram: <SingleBurialDiagram />,
            },
            {
              name: "Semi Private",
              area: "12,8–14,6 m²",
              points: ["Hingga 2 orang", "Dibatasi tembok", "Jalan beton di depan unit"],
              diagram: <SemiPrivateDiagram />,
            },
          ].map((t, i) => (
            <article key={t.name} data-reveal style={order(i)} className="flex flex-col gap-6 border-t border-rule pt-8">
              <div className="flex flex-wrap items-baseline justify-between gap-4">
                <h3 className="m-0 font-serif text-h3 font-medium text-sand-soft">{t.name}</h3>
                <p className="m-0 font-serif text-h4 text-sand">{t.area}</p>
              </div>
              {t.diagram}
              <ul className="m-0 flex list-none flex-wrap gap-x-6 gap-y-2 p-0 text-haze">
                {t.points.map((p) => (
                  <li key={p} className="flex items-center gap-2">
                    <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-sand" />
                    {p}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
        <p className="m-0 mt-8 text-cap text-mist">Ukuran kavling berbeda di tiap taman. Lihat detail di halaman masing-masing taman.</p>
      </Container>

      {/* GALERI */}
      <Container className="pb-24 md:pb-40">
        <div data-reveal className="mb-10 flex flex-col gap-4">
          <Eyebrow>Galeri</Eyebrow>
          <Title>Suasana Mahameru</Title>
        </div>
        <div className="grid auto-rows-[clamp(180px,24vw,340px)] grid-cols-2 gap-1 md:grid-cols-6">
          {gallery.map((g, i) => (
            <figure key={g.src} data-reveal style={order(i)} className={`group relative m-0 overflow-hidden ${g.span}`}>
              <Image
                src={g.src}
                alt={g.alt}
                fill
                sizes="(min-width: 768px) 50vw, 100vw"
                className="object-cover motion-safe:transition-transform motion-safe:duration-[1200ms] motion-safe:ease-fajar motion-safe:group-hover:scale-[1.04]"
              />
              <figcaption className="absolute bottom-3 left-3 rounded-full bg-night/70 px-3 py-1 text-cap text-sand-soft">
                {g.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="m-0 mt-4 text-cap text-mist">Gambar merupakan rencana pengembang.</p>

        {/* Ajakan follow: tepat setelah galeri, saat pengunjung ingin melihat lebih banyak. */}
        <div data-reveal className="mt-16 flex flex-col gap-8 border-t border-rule pt-12 md:flex-row md:items-end md:justify-between">
          <div className="flex max-w-[34rem] flex-col gap-3">
            <h3 className="m-0 font-serif text-h3 font-medium text-sand-soft">Kenali Mahameru Lebih Dekat</h3>
            <p className="m-0 text-haze">
              Keindahan kawasan, tur virtual fasilitas, dan tips persiapan untuk keluarga di akun {site.henry.handle}.
            </p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={site.henry.instagram} variant="outline-light" external>
              <InstagramIcon /> Ikuti di Instagram
            </Button>
            <Button href={site.henry.tiktok} variant="outline-light" external>
              <TikTokIcon /> Ikuti di TikTok
            </Button>
          </div>
        </div>
      </Container>

      {/* PROGRES: tersibak mengikuti scroll */}
      <Container className="pb-24 md:pb-40">
        <div id="progres" className="mb-10 flex scroll-mt-28 flex-wrap items-end justify-between gap-6">
          <div data-reveal className="flex flex-col gap-4">
            {/* Judul cukup "Progres Pembangunan"; label kecil di atasnya memberi kabar kapan foto diperbarui. */}
            <Eyebrow>Pembaruan {actual.title}</Eyebrow>
            <Title>Progres Pembangunan</Title>
          </div>
                  </div>
        <div data-sibak className="relative aspect-[4/3] w-full overflow-hidden md:aspect-[21/9]">
          {/* Mulai dari foto lapangan (atas), tersibak menjadi rencana gedung saat selesai (bawah). */}
          <Image src={plan.image} alt={plan.alt} fill sizes="(min-width: 1280px) 1152px, 100vw" className="object-cover" />
          <Image src={actual.image} alt={actual.alt} fill sizes="(min-width: 1280px) 1152px, 100vw" className="sibak object-cover" />
          <div aria-hidden="true" className="sibak-garis absolute inset-y-0 w-0.5 -translate-x-1/2 bg-sand shadow-[0_0_24px_rgba(233,211,166,0.6)]" />
          <span className="sibak-label-akhir absolute bottom-4 left-4 rounded-full bg-night/70 px-3 py-1 text-cap tracking-[0.16em] uppercase md:bottom-6 md:left-6">
            Saat selesai
          </span>
          <span className="sibak-label-awal absolute right-4 bottom-4 rounded-full bg-night/70 px-3 py-1 text-cap tracking-[0.16em] uppercase md:right-6 md:bottom-6">
            {actual.title}
          </span>
        </div>
        <p className="m-0 mt-4 text-cap text-mist">Foto lapangan {actual.title}, lalu rencana gedung utama saat selesai.</p>
      </Container>

      {/*
        PEMBELIAN: dibaca ke bawah. Blok Pre-need (manfaat, penutup, tombol krem), lalu blok
        At-need (tantangan, tombol merah). Tiap blok berakhir dengan tombolnya sendiri karena
        pesan dan warnanya berbeda. Desktop: judul blok di kiri, daftar di kanan.
      */}
      <section id="cara-beli" className="scroll-mt-20 bg-night-2">
        <Container className={section}>
          <div data-reveal className="flex flex-col gap-6">
            <Eyebrow>Pembelian</Eyebrow>
            <Title>
              Mengapa Persiapan sejak Dini <em className="text-sand md:block">Begitu Berarti?</em>
            </Title>
            <p className="m-0 max-w-[44rem] text-lead text-haze">
              Persiapan terbaik adalah yang dilakukan saat kita masih memiliki waktu dan keleluasaan, bukan saat keadaan
              sudah mendesak.
            </p>
          </div>

          {[
            {
              id: "pre-need",
              tag: "Pre-need",
              title: "Pembelian lebih awal",
              subtitle: "Wujud kasih sayang dan perlindungan untuk keluarga tercinta.",
              head: "text-sand",
              rowTitle: "text-sand",
              rowText: "text-haze",
              points: purchase.with,
              note: null,
              closing:
                "Merencanakan lebih awal bukan sekadar soal biaya, melainkan wujud kasih sayang untuk memberikan ketenangan pikiran bagi keluarga.",
              cta: (
                <Button href={waLink(waMessages.cicil)} variant="sand" external>
                  <WhatsAppIcon onLight /> Tanya Pricelist &amp; Promo
                </Button>
              ),
            },
            {
              id: "at-need",
              tag: "At-need",
              title: "Pembelian saat dibutuhkan",
              subtitle: "Tantangan yang sering dihadapi keluarga saat kebutuhan datang mendesak.",
              head: "text-sand-soft",
              rowTitle: "text-sand-soft",
              rowText: "text-mist",
              points: purchase.without,
              closing: null,
              note: "Henry juga mengatur kebutuhan pemakaman, dari panggilan pertama hingga prosesi pemakaman.",
              cta: (
                <Button href={waLink(waMessages.darurat)} variant="urgent" external>
                  <WhatsAppIcon plain />
                  <span>
                    Butuh Bantuan Segera? <span className="whitespace-nowrap">Hubungi Henry</span>
                  </span>
                </Button>
              ),
            },
          ].map((c, i) => (
            <div key={c.tag} id={c.id} className={`${grid} scroll-mt-28 ${i === 0 ? "mt-16 md:mt-20" : "mt-20 border-t border-rule pt-16 md:mt-28 md:pt-20"}`}>
              <div data-reveal className="lg:col-span-4">
                <Eyebrow className="mb-2 !text-mist">{c.tag}</Eyebrow>
                <h3 className={`m-0 font-serif text-h3 font-medium ${c.head}`}>{c.title}</h3>
                <p className="m-0 mt-3 text-mist">{c.subtitle}</p>
              </div>
              <div className="lg:col-span-7 lg:col-start-6">
                <ul className="m-0 list-none border-b border-rule p-0">
                  {c.points.map((t, j) => (
                    <li key={t.title} data-reveal style={order(j)} className="flex flex-col gap-1.5 border-t border-rule py-6">
                      <span className={`text-lead font-semibold ${c.rowTitle}`}>{t.title}</span>
                      <span className={c.rowText}>{t.text}</span>
                    </li>
                  ))}
                </ul>
                <div data-reveal className="flex flex-col items-start gap-8 pt-10">
                  {c.closing && (
                    <p className="m-0 font-serif text-h4 leading-snug font-medium text-sand italic">{c.closing}</p>
                  )}
                  {c.note && <p className="m-0 text-lead text-sand-soft">{c.note}</p>}
                  {c.cta}
                </div>
              </div>
            </div>
          ))}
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
            <p className="m-0 mt-4 text-haze">Sekitar 5&nbsp;km dari exit Tol Sirkuit Sentul.</p>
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

      {/* PROFIL HENRY: foto di kiri; pengalaman, peran, peringatan penipuan, dan kontak di kanan */}
      <section id="profil-henry" data-bar-stop className="scroll-mt-20 border-t border-rule">
        <Container className={`${grid} items-start pt-24 pb-16 md:pt-40 md:pb-24`}>
          <div data-reveal className="relative aspect-[4/5] w-full max-w-[440px] overflow-hidden lg:col-span-5">
            <Image src={site.henry.photo ?? "/images/henry-lahan.webp"} alt={`Foto ${site.henry.name}, ${site.henry.role} Mahameru Memorial Park`} fill sizes="(min-width: 1024px) 440px, 100vw" className="object-cover object-top" />
          </div>
          <div data-reveal style={order(1)} className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
            <Eyebrow>
              {site.henry.name} · {site.henry.role}
            </Eyebrow>
            <Title>
              Konsultasi <em className="text-sand">bersama Henry</em>
            </Title>
            <dl className="m-0 grid grid-cols-1 border-t border-rule">
              {[
                {
                  term: `Sejak ${site.henry.industrySince}`,
                  text: `Berkecimpung di industri memorial park, berawal di ${site.henry.firstPlace}.`,
                },
                { term: "Setiap hari", text: "Berkantor langsung di Mahameru Memorial Park." },
                {
                  term: "Sampai pemakaman",
                  text: "Membantu memilih kavling dan mengatur kebutuhan pemakaman, dari panggilan pertama hingga prosesi.",
                },
              ].map((f) => (
                <div key={f.term} className="grid grid-cols-1 gap-1 border-b border-rule py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <dt className="font-serif text-h4 font-medium text-sand">{f.term}</dt>
                  <dd className="m-0 self-center text-haze">{f.text}</dd>
                </div>
              ))}
            </dl>
            {/* Permintaan Henry: nilai pembelian besar, jadi pengunjung perlu tahu cara memastikan. */}
            <div className="rounded-card border border-rule p-5">
              <p className="m-0 font-semibold text-sand-soft">Waspada penipuan</p>
              <p className="m-0 mt-1 text-haze">
                Pembelian kavling bernilai besar. Pastikan Anda berhubungan dengan staf yang benar-benar berkantor di
                Mahameru Memorial Park, dan temui Henry langsung di lokasi bila ingin memastikan.
              </p>
            </div>
            {/* Cukup baris kontak; aksi utama di bagian ini adalah formulir kunjungan di bawahnya. */}
            <ContactList large />
          </div>
        </Container>

        {/* KUNJUNGAN: baris sendiri, judul pendek di kiri, formulir di kanan */}
        <Container className="pb-24 md:pb-40">
          <div id="kunjungan" className={`${grid} scroll-mt-28 border-t border-rule pt-12 md:pt-16`}>
            <div data-reveal className="flex flex-col gap-4 lg:col-span-4">
              <Eyebrow>Survei Lokasi</Eyebrow>
              <h2 className="m-0 font-serif text-h3 font-medium text-sand-soft md:text-h2">Lihat Langsung ke Lokasi</h2>
            </div>
            <div data-reveal style={order(1)} className="lg:col-span-7 lg:col-start-6">
              <VisitForm />
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
