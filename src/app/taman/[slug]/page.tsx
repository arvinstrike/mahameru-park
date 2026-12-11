import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { UnitTable } from "@/components/unit-table";
import { Button, ChatIcon, Container, IllustrationTag, SectionTitle, V } from "@/components/ui";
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
      <Container className="pt-6 text-sm text-muted">
        <nav aria-label="Breadcrumb">
          <Link href="/" className="text-gold">Beranda</Link> / <Link href="/#taman" className="text-gold">Taman</Link> / {g.name}
        </nav>
      </Container>

      <Container className="flex flex-wrap items-center gap-8 pb-10 pt-6 md:gap-14">
        <div className="flex min-w-0 flex-[1_1_420px] flex-col gap-4">
          <span className="self-start rounded-full px-3 py-0.5 text-[13px] font-bold" style={{ background: g.tone.bg, color: g.tone.fg }}>
            {g.label}
          </span>
          <h1 className="font-serif text-[38px] font-semibold leading-[1.05] text-brown md:text-[56px]">{g.name}</h1>
          <p className="m-0 text-base md:text-lg">
            <V v={g.audience} />. {g.description}
          </p>
          <p className="m-0 text-[15px]"><V v={g.detail} /></p>
          {g.extra && <p className="m-0 text-[15px]"><V v={g.extra} /></p>}
          <div className="flex flex-wrap gap-3">
            <Button href={waLink(waMessages.taman(g.name))} external>
              <ChatIcon /> Tanyakan harga dan ketersediaan
            </Button>
            <Button href="/#kunjungan" variant="outline">Atur jadwal kunjungan</Button>
          </div>
        </div>
        <figure className="relative m-0 min-w-0 flex-[1_1_460px]">
          <Image src={g.image} alt={g.imageAlt} width={808} height={440} priority sizes="(min-width: 1024px) 560px, 100vw" className="aspect-[4/3] w-full rounded-[20px] object-cover" />
          <IllustrationTag>Ilustrasi</IllustrationTag>
        </figure>
      </Container>

      <Container className="flex flex-col gap-4 pb-6">
        <SectionTitle>Tipe dan luas kavling</SectionTitle>
        <UnitTable only={g.slug} />
      </Container>

      <Container className="flex flex-col gap-4 py-10 md:py-14">
        <SectionTitle>Denah {g.name}</SectionTitle>
        <p className="m-0 text-[15px] text-muted">
          Ketersediaan kavling dapat berubah sewaktu-waktu. Tanyakan kavling yang masih tersedia kepada Henry.
        </p>
        <a href={g.plan} target="_blank" rel="noopener noreferrer" className="block overflow-hidden rounded-[18px] border border-line bg-paper">
          <Image src={g.plan} alt={`Denah ${g.name}`} width={1600} height={1119} sizes="(min-width: 1200px) 1104px, 100vw" className="h-auto w-full" />
        </a>
        <p className="m-0 text-[13px] text-muted">Buka gambar untuk melihat lebih besar. Denah merupakan rencana pengembang dan dapat berubah.</p>
      </Container>

      <Container className="pb-14 md:pb-[88px]">
        <div className="flex flex-wrap items-center justify-between gap-5 rounded-3xl bg-brown p-7 md:p-12">
          <h2 className="min-w-0 flex-[1_1_380px] font-serif text-[30px] font-semibold leading-tight text-sand-soft md:text-[38px]">
            Ingin mengetahui harga dan kavling yang tersedia di {g.name}?
          </h2>
          <Button href={waLink(waMessages.taman(g.name))} variant="sand" external>Tanya melalui WhatsApp</Button>
        </div>
      </Container>
    </>
  );
}
