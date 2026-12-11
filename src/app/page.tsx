import Image from "next/image";
import Link from "next/link";
import { UnitTable } from "@/components/unit-table";
import { Button, ChatIcon, Container, IllustrationTag, SectionTitle, V } from "@/components/ui";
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

const check = (
  <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="#7a5a22" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" className="shrink-0">
    <path d="M20 6 9 17l-5-5" />
  </svg>
);

export default function Home() {
  return (
    <>
      <JsonLd />

      {/* PEMBUKA */}
      <Container className="flex flex-wrap items-center gap-8 pb-8 pt-8 md:gap-14 md:pb-10 md:pt-16">
        <div className="flex min-w-0 flex-[1_1_440px] flex-col gap-[18px]">
          <span className="text-[13px] font-bold uppercase tracking-[0.1em] text-gold">
            Hambalang, Sentul · Diluncurkan {site.launch}
          </span>
          <h1 className="font-serif text-[38px] font-semibold leading-[1.05] text-brown md:text-[56px] lg:text-[60px]">
            {site.name}
            <span className="mt-2 block text-[0.5em] leading-[1.2]">Taman pemakaman di perbukitan Sentul</span>
          </h1>
          <p className="max-w-[520px] text-base md:text-lg">
            Tiga taman yang tertata rapi di perbukitan Hambalang. Cukup sekali bayar, tanpa biaya
            perawatan, dan dapat dicicil bila dipesan lebih awal.
          </p>
          <div className="flex flex-wrap gap-3">
            <Button href={waLink(waMessages.harga)} external>
              <ChatIcon /> Minta daftar harga
            </Button>
            <Button href="#kunjungan" variant="outline">
              Atur jadwal kunjungan
            </Button>
          </div>
          <div className="flex items-center gap-3 pt-1.5">
            {site.henry.photo ? (
              <Image src={site.henry.photo} alt={site.henry.name} width={52} height={52} className="h-[52px] w-[52px] rounded-full object-cover" />
            ) : (
              <span className="flex h-[52px] w-[52px] shrink-0 items-center justify-center rounded-full bg-[#e6d9c3] text-[11px] text-muted">
                Foto
              </span>
            )}
            <p className="m-0 text-sm leading-snug text-muted">
              <strong className="text-brown">{site.henry.name}</strong>, {site.henry.role} Mahameru
              <br />
              Biasanya membalas dalam <V v={site.henry.replyTime} />
            </p>
          </div>
        </div>
        <figure className="relative m-0 min-w-0 flex-[1_1_460px]">
          <Image
            src="/images/gerbang.webp"
            alt="Ilustrasi gerbang Mahameru Memorial Park"
            width={810}
            height={374}
            priority
            sizes="(min-width: 1024px) 560px, 100vw"
            className="aspect-[4/3] w-full rounded-[20px] object-cover"
          />
          <IllustrationTag>Ilustrasi gerbang utama</IllustrationTag>
        </figure>
      </Container>

      {/* STRIP KEPERCAYAAN */}
      <Container>
        <ul className="m-0 grid list-none grid-cols-[repeat(auto-fit,minmax(230px,1fr))] gap-x-7 gap-y-4 rounded-[18px] border border-line bg-paper p-5 text-[15px] md:px-8">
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

      {/* RINGKASNYA */}
      <Container className="pt-8 md:pt-10">
        <div className="flex flex-wrap gap-x-12 gap-y-5 rounded-[20px] bg-brown p-6 text-sand-soft md:p-11">
          <h2 className="flex-[1_1_200px] font-serif text-[30px] font-semibold leading-[1.1] text-sand md:text-[40px]">
            Sekilas Mahameru
          </h2>
          <dl className="m-0 grid flex-[3_1_520px] grid-cols-[repeat(auto-fit,minmax(240px,1fr))] gap-x-9 gap-y-4 text-[15px]">
            <div>
              <dt className="font-bold text-sand">Lokasi</dt>
              <dd className="m-0">{site.address.street}, {site.address.locality}. Dari Tol Jagorawi, keluar di exit Sirkuit Sentul.</dd>
            </div>
            <div>
              <dt className="font-bold text-sand">Taman</dt>
              <dd className="m-0">{gardens.map((g) => `${g.name.replace("Taman ", "")} (${g.label})`).join(", ")}.</dd>
            </div>
            <div>
              <dt className="font-bold text-sand">Tipe kavling</dt>
              <dd className="m-0">Single Burial untuk 1 orang dan Semi Private untuk hingga 2 orang.</dd>
            </div>
            <div>
              <dt className="font-bold text-sand">Biaya</dt>
              <dd className="m-0">
                Sekali bayar, tanpa biaya perawatan. Harga mulai <V v={site.priceFrom} />
              </dd>
            </div>
          </dl>
        </div>
      </Container>

      {/* TAMAN & TIPE */}
      <Container className="flex scroll-mt-24 flex-col gap-7 pt-14 md:pt-[88px]">
        <div id="taman" className="flex max-w-[660px] scroll-mt-24 flex-col gap-2.5">
          <SectionTitle>Tiga taman dalam satu kawasan</SectionTitle>
          <p className="m-0">Seluruh batu nisan dipasang rata dengan tanah sehingga taman tetap lapang, rapi, dan mudah dirawat.</p>
        </div>
        <div className="flex flex-wrap gap-5">
          {gardens.map((g) => (
            <article key={g.slug} className="flex min-w-0 flex-[1_1_280px] flex-col overflow-hidden rounded-[18px] border border-line bg-paper">
              <Image src={g.image} alt={g.imageAlt} width={808} height={440} sizes="(min-width: 1024px) 360px, 100vw" className="aspect-video w-full object-cover" />
              <div className="flex flex-col gap-2 p-5">
                <span className="self-start rounded-full px-3 py-0.5 text-[13px] font-bold" style={{ background: g.tone.bg, color: g.tone.fg }}>
                  {g.label}
                </span>
                <h3 className="font-serif text-[28px] font-semibold text-brown">{g.name}</h3>
                <p className="m-0 text-[15px]">
                  <V v={g.audience} />. {g.description}
                </p>
                <Link href={`/taman/${g.slug}/`} className="self-start py-2.5 text-[15px] font-bold text-gold">
                  Lihat denah dan detail →
                </Link>
              </div>
            </article>
          ))}
        </div>

        <div className="flex flex-col gap-3 pt-3">
          <h3 className="font-serif text-[26px] font-semibold text-brown md:text-[34px]">Tipe dan luas kavling</h3>
          <UnitTable />
          <p className="m-0 text-[13px] text-muted">
            Semi Private dibatasi tembok atau tanaman di sisi kiri, kanan, dan belakang. Luas dan harga dapat
            berubah sesuai ketentuan pengembang.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-x-10 gap-y-5 rounded-[18px] bg-cream p-5 md:p-8">
          <div className="min-w-0 flex-[1_1_260px]">
            <h3 className="mb-1.5 font-serif text-[30px] font-semibold leading-tight text-brown">Sekali bayar, untuk selamanya</h3>
            <p className="m-0 text-[15px]">Setelah pembelian, tidak ada iuran perawatan tahunan.</p>
          </div>
          <div className="flex min-w-0 flex-[2_1_380px] flex-col gap-2 text-[15px]">
            <span><strong className="text-brown">Sudah termasuk:</strong> <V v={site.package.included} /></span>
            <span><strong className="text-brown">Belum termasuk:</strong> <V v={site.package.excluded} /></span>
          </div>
          <Button href={waLink(waMessages.harga)} external>Minta daftar harga</Button>
        </div>
      </Container>

      {/* PROGRES */}
      <Container className="flex flex-col gap-7 pt-14 md:pt-[88px]">
        <div id="progres" className="flex max-w-[660px] scroll-mt-24 flex-col gap-2.5">
          <SectionTitle>Rencana dan progres pembangunan</SectionTitle>
          <p className="m-0">
            Foto diambil langsung di lokasi dan diperbarui setiap bulan. Gedung utama nantinya berfungsi
            sebagai <V v={site.buildingFunction} />
          </p>
        </div>
        <div className="flex flex-wrap gap-5">
          {site.progress.map((p) => (
            <figure key={p.image} className="m-0 flex min-w-0 flex-[1_1_320px] flex-col gap-2.5">
              <Image src={p.image} alt={p.alt} width={1200} height={750} sizes="(min-width: 1024px) 540px, 100vw" className="aspect-[16/10] w-full rounded-[18px] object-cover" />
              <figcaption className="text-sm">
                <strong>{p.title}</strong> · {p.caption}
              </figcaption>
            </figure>
          ))}
        </div>
        <p className="m-0 text-[15px]">
          Mulai dapat digunakan: <V v={site.readyFrom} />
        </p>
      </Container>

      {/* CARA BELI */}
      <Container className="flex flex-col gap-7 pt-14 md:pt-[88px]">
        <div id="cara-beli" className="scroll-mt-24">
          <SectionTitle>Membeli lebih awal atau saat dibutuhkan</SectionTitle>
        </div>
        <div className="flex flex-wrap gap-5">
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5 rounded-[18px] border-2 border-brown bg-paper p-6 md:p-7">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <h3 className="font-serif text-[30px] font-semibold text-brown">Pembelian lebih awal</h3>
              <span className="rounded-full bg-brown px-3 py-1 text-[13px] font-bold text-sand-soft">Harga lebih ringan</span>
            </div>
            <ul className="m-0 flex list-disc flex-col gap-2 pl-5">
              <li>Harga khusus untuk pembelian lebih awal</li>
              <li>
                Dapat dicicil: uang muka <V v={site.installment.dp} />, tenor <V v={site.installment.tenor} />
              </li>
              <li>
                Keluarga dapat memilih kavling yang berdampingan <V v={site.adjacentUnits} />
              </li>
              <li>Keluarga tidak perlu mengurusnya saat sedang berduka</li>
            </ul>
            <Button href={waLink(waMessages.cicil)} className="self-start" external>
              Minta simulasi cicilan
            </Button>
          </div>
          <div className="flex min-w-0 flex-[1_1_380px] flex-col gap-3.5 rounded-[18px] bg-cream p-6 md:p-7">
            <h3 className="font-serif text-[30px] font-semibold text-brown">Pembelian saat dibutuhkan</h3>
            <ul className="m-0 flex list-disc flex-col gap-2 pl-5">
              <li>Pembayaran tunai dan lunas</li>
              <li>Harga lebih tinggi dibanding pembelian lebih awal</li>
              <li>
                Tersedia mulai <V v={site.readyFrom} />
              </li>
            </ul>
            <Button href={waLink(waMessages.darurat)} variant="outline" className="self-start" external>
              Hubungi Henry sekarang
            </Button>
          </div>
        </div>
      </Container>

      {/* LOKASI & KUNJUNGAN */}
      <Container className="flex flex-wrap items-start gap-8 pt-14 md:gap-12 md:pt-[88px]">
        <div id="kunjungan" className="flex min-w-0 flex-[1_1_420px] scroll-mt-24 flex-col gap-4">
          <SectionTitle>Lokasi dan kunjungan</SectionTitle>
          <p className="m-0">{site.address.full}</p>
          <ul className="m-0 flex list-disc flex-col gap-1.5 pl-5">
            {site.routes.map((r) => (
              <li key={r.from}>
                <strong>Dari {r.from}:</strong> <V v={r.detail} />
              </li>
            ))}
          </ul>
          <figure className="relative m-0">
            <Image src="/images/masterplan.webp" alt="Ilustrasi master plan Mahameru Memorial Park" width={810} height={556} sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[16/10] w-full rounded-[18px] object-cover" />
            <IllustrationTag>Ilustrasi master plan</IllustrationTag>
          </figure>
          <Button href={site.mapsUrl} variant="outline" className="self-start" external>
            Buka di Google Maps
          </Button>
        </div>
        <VisitForm>
          <p className="m-0 text-[15px]">
            Jadwal kunjungan: <V v={site.visit.schedule} /> · Titik temu: <V v={site.visit.meetingPoint} />
          </p>
        </VisitForm>
      </Container>

      {/* HENRY */}
      <Container className="pt-14 md:pt-[88px]">
        <div className="flex flex-wrap items-center gap-8 rounded-3xl border border-line bg-paper p-6 md:p-11">
          {site.henry.photo ? (
            <Image src={site.henry.photo} alt={`Foto ${site.henry.name}`} width={400} height={480} className="h-60 w-[200px] rounded-[18px] object-cover" />
          ) : (
            <div className="flex h-60 w-[200px] shrink-0 items-center justify-center rounded-[18px] bg-[#efe6d6] p-4 text-center text-sm text-muted">
              P10 · Foto profil Henry
            </div>
          )}
          <div className="flex min-w-0 flex-[1_1_340px] flex-col gap-3">
            <SectionTitle>Konsultasi bersama Henry</SectionTitle>
            <p className="m-0"><V v={site.henry.greeting} /></p>
            <p className="m-0 text-[15px] text-muted">
              {site.henry.role} Mahameru sejak <V v={site.henry.since} />
              <br />
              Instagram &amp; TikTok:{" "}
              <a href={site.henry.instagram} className="font-semibold text-gold" target="_blank" rel="noopener noreferrer">@rumahmewahabadi</a>
            </p>
            <Button href={waLink(waMessages.umum)} className="self-start" external>
              WhatsApp {site.henry.phoneDisplay}
            </Button>
          </div>
        </div>
      </Container>

      {/* TANYA JAWAB */}
      <div className="mx-auto flex max-w-[860px] flex-col gap-5 px-5 pt-14 md:px-10 md:pt-[88px]">
        <div id="tanya-jawab" className="scroll-mt-24">
          <SectionTitle>Pertanyaan yang sering diajukan</SectionTitle>
        </div>
        <div className="flex flex-col border-t border-[#e0d3be]">
          {faqs.map((f) => (
            <details key={f.q} className="group border-b border-[#e0d3be] py-4">
              <summary className="flex cursor-pointer items-center justify-between gap-4 text-[17px] font-bold text-brown">
                {f.q}
                <span aria-hidden="true" className="text-xl text-gold transition-transform group-open:rotate-45">+</span>
              </summary>
              <p className="mb-0 mt-2.5"><V v={f.a} /></p>
            </details>
          ))}
        </div>
      </div>

      {/* PENUTUP */}
      <Container className="py-14 md:py-[88px]">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-brown p-7 md:p-13">
          <div className="flex min-w-0 flex-[1_1_400px] flex-col gap-2">
            <h2 className="font-serif text-[30px] font-semibold leading-tight text-sand-soft md:text-[40px]">
              Ada yang ingin ditanyakan?
            </h2>
            <p className="m-0 text-[#e4d6bf]">Silakan bertanya lebih dulu, tanpa kewajiban membeli.</p>
          </div>
          <div className="flex flex-wrap gap-3">
            <Button href={waLink(waMessages.umum)} variant="sand" external>Tanya melalui WhatsApp</Button>
            <Button href="#kunjungan" variant="outline-light">Atur jadwal kunjungan</Button>
          </div>
        </div>
      </Container>
    </>
  );
}
