import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UnitTable } from "@/components/unit-table";
import { Button, ChatIcon, Container, grid, IllustrationTag, SectionTitle, V } from "@/components/ui";
import { gardens, plain, waLink, waMessages } from "@/content/site";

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
      <Container className="pt-6 text-cap text-muted">
        <nav aria-label="Breadcrumb">
          <Link href="/" className="text-gold">Beranda</Link> / <Link href="/#taman" className="text-gold">Taman</Link> / {g.name}
        </nav>
      </Container>

      <Container className={`${grid} items-center pt-6 pb-12`}>
        <div className="flex min-w-0 flex-col gap-4 lg:col-span-7">
          <span className="self-start rounded-full px-3 py-1 text-cap font-bold" style={{ background: g.tone.bg, color: g.tone.fg }}>
            {g.label}
          </span>
          <h1 className="font-serif text-h2 font-semibold text-brown md:text-h1">{g.name}</h1>
          <p className="m-0 text-body md:text-lead">
            <V v={g.audience} />. {g.description}
          </p>
          <p className="m-0"><V v={g.detail} /></p>
          {g.extra && <p className="m-0"><V v={g.extra} /></p>}
          <div data-hero-cta className="flex flex-wrap gap-3">
            <Button href={waLink(waMessages.taman(g.name))} external>
              <ChatIcon /> Tanyakan harga dan ketersediaan
            </Button>
            <Button href="/#kunjungan" variant="outline">Atur jadwal kunjungan</Button>
          </div>
        </div>
        <figure className="relative m-0 min-w-0 overflow-hidden rounded-card lg:col-span-5">
          <Image src={g.image} alt={g.imageAlt} width={808} height={440} priority sizes="(min-width: 1024px) 560px, 100vw" className="gerak-pelan aspect-[4/3] w-full object-cover" />
          <IllustrationTag>Ilustrasi</IllustrationTag>
        </figure>
      </Container>

      <Container className="flex flex-col gap-4">
        <SectionTitle>Tipe dan luas kavling</SectionTitle>
        <UnitTable only={g.slug} />
      </Container>

      <Container data-reveal className="flex flex-col gap-4 pt-16 md:pt-24">
        <SectionTitle>Denah {g.name}</SectionTitle>
        <p className="m-0 text-muted">
          Ketersediaan kavling dapat berubah sewaktu-waktu. Tanyakan kavling yang masih tersedia kepada Henry.
        </p>
        <a href={g.plan} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-card border border-line bg-paper">
          <Image src={g.plan} alt={`Denah ${g.name}`} width={1600} height={1119} sizes="(min-width: 1200px) 1104px, 100vw" className="h-auto w-full" />
        </a>
        <p className="m-0 text-cap text-muted">Buka gambar untuk melihat lebih besar. Denah merupakan rencana pengembang dan dapat berubah.</p>
      </Container>

      <Container className="py-16 md:py-24">
        <div data-reveal className="grid grid-cols-1 gap-6 rounded-card bg-brown p-8 md:p-12 lg:grid-cols-12 lg:items-center">
          <h2 className="min-w-0 font-serif text-h3 font-semibold text-sand-soft md:text-h2 lg:col-span-8">
            Ingin mengetahui harga dan kavling yang tersedia di {g.name}?
          </h2>
          <div className="lg:col-span-4 lg:justify-self-end">
            <Button href={waLink(waMessages.taman(g.name))} variant="sand" external>Tanya melalui WhatsApp</Button>
          </div>
        </div>
      </Container>
    </>
  );
}
