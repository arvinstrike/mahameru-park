import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UnitTable } from "@/components/unit-table";
import { SemiPrivateDiagram } from "@/components/kavling-diagram";
import { Button, Container, Eyebrow, grid, Title, V, WhatsAppIcon } from "@/components/ui";
import { gardens, hasTodo, kiblatCertificate, plain, waLink, waMessages } from "@/content/site";

// Hanya tiga halaman taman yang dibuat saat build (wajib untuk static export).
export const dynamicParams = false;

export function generateStaticParams() {
  return gardens.map((g) => ({ slug: g.slug }));
}

export async function generateMetadata({ params }: PageProps<"/taman/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const g = gardens.find((x) => x.slug === slug);
  if (!g) return {};
  return {
    title: `${g.name} (${g.label}), Sentul`,
    description: `${g.name} di Mahameru Memorial Park, Hambalang, Sentul. ${g.description} ${plain(g.detail)}`.trim(),
    alternates: { canonical: `/taman/${g.slug}/` },
    openGraph: { images: [g.image] },
  };
}

export default async function GardenPage({ params }: PageProps<"/taman/[slug]">) {
  const { slug } = await params;
  const g = gardens.find((x) => x.slug === slug);
  if (!g) notFound();

  return (
    <>
      {/* PEMBUKA: foto taman penuh */}
      <section className="relative h-[80svh] min-h-[560px] overflow-hidden md:h-[clamp(600px,56vw,820px)]">
        <Image src={g.image} alt={g.imageAlt} fill priority sizes="100vw" className="gerak-pelan object-cover" />
        <div
          aria-hidden="true"
          className="absolute inset-0"
          style={{ background: "linear-gradient(180deg, rgba(26,14,6,0.7) 0%, rgba(26,14,6,0.1) 25%, rgba(26,14,6,0.6) 60%, rgba(26,14,6,0.97) 100%)" }}
        />
        <div className="absolute inset-x-0 bottom-0">
          <Container className="pb-12 md:pb-20">
            <nav aria-label="Breadcrumb" className="mb-6 text-cap text-mist">
              <Link href="/" className="text-haze">Beranda</Link> / <Link href="/#taman" className="text-haze">Taman</Link> / {g.name}
            </nav>
            <Eyebrow>{g.label}</Eyebrow>
            <h1 className="m-0 mt-3 font-serif text-hero font-medium text-sand-soft">{g.name}</h1>
            <div className="mt-6 flex flex-wrap items-end justify-between gap-8">
              <p className="m-0 max-w-[32rem] text-body text-haze md:text-lead">{g.description}</p>
              <div data-hero-cta className="flex flex-wrap items-center gap-4">
                <Button href={waLink(waMessages.taman(g.name))} variant="sand" external>
                  <WhatsAppIcon onLight /> Tanyakan harga dan ketersediaan
                </Button>
                <Button href="/#kunjungan" variant="line">Atur kunjungan</Button>
              </div>
            </div>
          </Container>
        </div>
      </section>

      {/* TIPE DAN LUAS */}
      <Container className={`${grid} py-24 md:py-32`}>
        <div data-reveal className="flex flex-col gap-4 lg:col-span-4">
          <Eyebrow>Tipe Kavling</Eyebrow>
          <Title>Tipe dan Luas Kavling</Title>
        </div>
        <div data-reveal className="flex flex-col gap-6 lg:col-span-8">
          {g.extra && !hasTodo(g.extra) && <p className="m-0 text-haze"><V v={g.extra} /></p>}
          <UnitTable only={g.slug} />
        </div>
      </Container>

      {/* SERTIFIKAT ARAH KIBLAT: hanya untuk taman yang ditandai kiblat */}
      {g.kiblat && (
        <Container className="pb-24 md:pb-32">
          <div className={`${grid} items-center border-t border-rule pt-12`}>
            {/* Sertifikat (besar) dan lampiran data pengukurannya (kecil), keduanya bisa dibuka lebih besar. */}
            <div data-reveal className="grid grid-cols-[3fr_2fr] items-end gap-4 lg:col-span-5">
              {[
                {
                  href: kiblatCertificate.image,
                  w: 900,
                  h: 1339,
                  label: "Sertifikat",
                  alt: `Sertifikat Pengukuran Arah Kiblat Mahameru Memorial Park dari ${kiblatCertificate.issuer}, nomor ${kiblatCertificate.number}`,
                },
                {
                  href: kiblatCertificate.attachment.image,
                  w: kiblatCertificate.attachment.width,
                  h: kiblatCertificate.attachment.height,
                  label: "Lampiran: data pengukuran",
                  alt: `Data verifikasi arah kiblat hasil pengukuran di lokasi pada ${kiblatCertificate.attachment.date}`,
                },
              ].map((d) => (
                <figure key={d.href} className="m-0 flex flex-col gap-2">
                  <a href={d.href} target="_blank" rel="noopener noreferrer" className="block">
                    <Image src={d.href} alt={d.alt} width={d.w} height={d.h} sizes="(min-width: 1024px) 280px, 60vw" className="h-auto w-full" />
                  </a>
                  <figcaption className="text-cap text-mist">{d.label}</figcaption>
                </figure>
              ))}
            </div>
            <div data-reveal style={{ "--i": 1 } as React.CSSProperties} className="flex flex-col gap-6 lg:col-span-6 lg:col-start-7">
              <Eyebrow>Sertifikat</Eyebrow>
              <Title>Arah Kiblat Bersertifikat</Title>
              <p className="m-0 text-haze md:text-lead">
                Arah kiblat di Mahameru telah diukur langsung di lokasi dan disertifikasi oleh {kiblatCertificate.issuer}.
              </p>
              <dl className="m-0 grid grid-cols-2 gap-x-8 gap-y-4 border-t border-rule pt-6">
                {[
                  ["Nomor", kiblatCertificate.number],
                  ["Tanggal", kiblatCertificate.date],
                  ["Arah kiblat", kiblatCertificate.azimuth],
                ].map(([k, v], i) => (
                  <div key={k} className={i === 0 ? "col-span-2" : ""}>
                    <dt className="text-cap text-mist">{k}</dt>
                    <dd className="m-0 break-words text-sand-soft">{v}</dd>
                  </div>
                ))}
              </dl>
              <p className="m-0 text-cap text-mist">
                Ketuk gambar untuk memperbesar. Tanda tangan dan NIP pejabat sengaja diburamkan; dokumen asli dapat
                dilihat saat survei atau diminta kepada Henry.
              </p>
            </div>
          </div>
        </Container>
      )}

      {/* SEMI PRIVATE: dari brosur site plan taman ini */}
      <Container className="pb-24 md:pb-32">
        <div className={`${grid} items-center border-t border-rule pt-12`}>
          <div data-reveal className="flex flex-col gap-6 lg:col-span-5">
            <Eyebrow>Semi Private</Eyebrow>
            <Title as="h2">12,8–14,6 m², Hingga 2 Orang</Title>
            <ul className="m-0 flex list-none flex-col gap-3 p-0 text-haze">
              {[g.semiPrivate.dividerText, "Jalan beton di depan unit", "Batu nisan rata dengan tanah", g.semiPrivate.note].filter(Boolean).map((p) => (
                <li key={p} className="flex items-start gap-3">
                  <span aria-hidden="true" className="mt-2.5 h-1.5 w-1.5 shrink-0 rounded-full bg-sand" />
                  {p}
                </li>
              ))}
            </ul>
            <figure className="relative m-0 aspect-[16/10] w-full max-w-[420px] overflow-hidden">
              <Image src={g.semiPrivate.image} alt={g.semiPrivate.alt} fill sizes="420px" className="object-cover" />
            </figure>
          </div>
          <div data-reveal style={{ "--i": 1 } as React.CSSProperties} className="lg:col-span-6 lg:col-start-7">
            <SemiPrivateDiagram divider={g.semiPrivate.divider} />
            <p className="m-0 mt-2 text-cap text-mist">Denah satu blok Semi Private, digambar ulang dari brosur pengembang.</p>
          </div>
        </div>
      </Container>

      {/* FOTO TAMBAHAN */}
      {g.gallery.map((f) => (
        <Container key={f.src} className="pb-24 md:pb-32">
          <figure data-reveal className="relative m-0 aspect-[4/3] overflow-hidden md:aspect-[21/9]">
            <Image src={f.src} alt={f.alt} fill sizes="(min-width: 1280px) 1152px, 100vw" className="object-cover" />
          </figure>
        </Container>
      ))}

      {/* DENAH */}
      <Container className="pb-24 md:pb-32">
        <div data-reveal className="mb-10 flex flex-wrap items-end justify-between gap-6">
          <div className="flex flex-col gap-4">
            <Eyebrow>Rencana Pengembang</Eyebrow>
            <Title>Denah {g.name}</Title>
          </div>
          <p className="m-0 max-w-[26rem] text-mist">
            Tanyakan kavling yang masih tersedia kepada Henry.
          </p>
        </div>
        <a data-reveal href={g.plan} target="_blank" rel="noopener noreferrer" className="block overflow-hidden">
          <Image src={g.plan} alt={`Denah ${g.name}`} width={1600} height={1119} sizes="(min-width: 1280px) 1152px, 100vw" className="h-auto w-full" />
        </a>
        <p className="m-0 mt-4 text-cap text-mist">Ketuk denah untuk memperbesar.</p>
      </Container>

      {/* PENUTUP */}
      <section className="border-t border-rule bg-night-2">
        <Container className={`${grid} items-end py-24 md:py-32`}>
          <Title className="lg:col-span-8">
            Ingin Mengetahui Harga dan Kavling yang Tersedia di <em className="text-sand">{g.name}</em>?
          </Title>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Button href={waLink(waMessages.taman(g.name))} variant="sand" external>
              <WhatsAppIcon onLight /> Tanya melalui WhatsApp
            </Button>
          </div>
        </Container>
      </section>
    </>
  );
}
