/**
 * Semua isi website ada di file ini.
 *
 * Data yang belum diketahui ditulis dengan `todo("P1", "Label")`. Di website,
 * nilai seperti ini tampil sebagai kotak kuning bernomor, sama seperti di
 * mockup. Begitu jawabannya ada, ganti `todo(...)` dengan teks biasa.
 *
 * Cek data yang masih kosong:  npm run cek-data
 */

export type Todo = { todo: string; label: string };
export type Val = string | Todo;
/** Teks yang boleh berisi campuran kalimat biasa dan data yang belum diisi. */
export type Rich = Val | Val[];

export const todo = (id: string, label: string): Todo => ({ todo: id, label });
export const isTodo = (v: unknown): v is Todo =>
  typeof v === "object" && v !== null && "todo" in v;
export const hasTodo = (r: Rich): boolean =>
  Array.isArray(r) ? r.some(isTodo) : isTodo(r);
export const plain = (r: Rich): string =>
  (Array.isArray(r) ? r : [r]).map((p) => (isTodo(p) ? "" : p)).join("");

export const site = {
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://mahamerupark.com",
  name: "Mahameru Memorial Park",
  officialUrl: "https://www.mahamerupark.id",
  officialLabel: "mahamerupark.id",
  launch: "15 Desember 2026",
  /**
   * Harga yang ditampilkan ke publik: sengaja dibulatkan, bukan harga pasti.
   * Henry: Single Burial biasanya 78 juta. Pastikan ini harga termurah,
   * karena situs menulis "Mulai 70 jutaan".
   */
  startingPrice: "70 jutaan",
  address: {
    street: "Jl. Jalur Puncak 2 km 5",
    locality: "Hambalang, Sentul",
    region: "Jawa Barat",
    full: "Jl. Jalur Puncak 2 km 5, Hambalang, Sentul, Jawa Barat",
  },
  mapsUrl: "https://maps.app.goo.gl/HLatJro6AoC5uVWd7",

  henry: {
    name: "Henry Haryono",
    role: "Family Service Counselor",
    brand: "Rumah Mewah Abadi",
    whatsapp: "6285103200881",
    phoneDisplay: "085 10 32 00 881",
    handle: "@rumahmewahabadi",
    instagram: "https://www.instagram.com/rumahmewahabadi",
    tiktok: "https://www.tiktok.com/@rumahmewahabadi",
    /** Isi path foto, misalnya "/images/henry.webp". null = kotak foto kosong. */
    photo: "/images/henry.webp" as string | null,
    /** Teks profil dari Henry (24 Des 2026). Kalimat kolaborasi San Diego Hills menunggu konfirmasi resmi. */
    quote:
      "Lebih dari satu dekade mendampingi banyak keluarga, saya memahami bahwa merencanakan tempat peristirahatan terakhir bukan sekadar transaksi, melainkan wujud cinta dan tanggung jawab.",
    bio: [
      "Halo, saya Henry Haryono. Setelah lebih dari 10 tahun berkarier di San Diego Hills, saat ini saya bertugas penuh waktu di Mahameru Memorial Park, sebuah kolaborasi strategis dengan San Diego Hills.",
      "Baik untuk persiapan masa depan maupun kebutuhan mendesak, saya siap menangani seluruh proses dari awal penjualan hingga penguburan dengan sepenuh hati.",
      "Prioritas saya sederhana: memastikan Anda mendapatkan harga terbaik dan layanan yang tenang, cepat, serta bebas repot.",
    ],
    fraudNote:
      "Sebagai bentuk perlindungan bagi keluarga Anda, harap berhati-hati terhadap berbagai modus penipuan di luar sana. Pastikan seluruh proses administrasi dan pembayaran selalu dilakukan secara aman melalui jalur serta rekening resmi Mahameru Memorial Park.",
    since: todo("P10", "Tahun bergabung") as Val,
    replyTime: todo("P10", "Jam balas") as Val,
    greeting: todo("P10", "Sapaan 2–3 kalimat dari Henry") as Val,
  },

  developer: todo("P3", "Nama PT") as Val,
  legal: todo("P4", "Izin & dokumen pembeli") as Val,
  priceFrom: todo("P1", "Harga") as Val,
  installment: {
    dp: todo("P2", "DP") as Val,
    tenor: todo("P2", "Tenor & bunga") as Val,
  },
  package: {
    included: todo("P5", "Isi paket") as Val,
    excluded: todo("P5", "Di luar paket") as Val,
  },
  readyFrom: todo("P6", "Sejak kapan") as Val,
  buildingFunction: todo("P8", "Fungsi gedung") as Val,
  visit: {
    schedule: todo("P9", "Hari & jam") as Val,
    meetingPoint: todo("P9", "Titik temu") as Val,
  },
  adjacentUnits: todo("P12", "Benar?") as Val,

  routes: [
    {
      from: "Jakarta",
      detail: [
        "Tol Jagorawi, keluar di exit Sirkuit Sentul (KM 32), lalu ikuti Jalur Puncak 2 sekitar 5 km · ",
        todo("P11", "Waktu tempuh"),
      ] as Rich,
    },
    { from: "Bogor", detail: todo("P11", "Rute & waktu") as Rich },
    { from: "Bandung", detail: todo("P11", "Rute & waktu") as Rich },
  ],

  progress: [
    {
      image: "/images/gedung.webp",
      alt: "Ilustrasi rencana gedung utama Mahameru Memorial Park",
      title: "Rencana",
      caption: "Ilustrasi gedung utama",
    },
    {
      image: "/images/progres-gedung.webp",
      alt: "Foto pembangunan gedung utama Mahameru, Desember 2026",
      title: "Desember 2026",
      caption: "Struktur gedung utama mulai berdiri",
    },
  ],
};

export type GardenSlug = "amerta-fajar" | "luhur-mulia" | "pusaka-utama";

export type Garden = {
  slug: GardenSlug;
  name: string;
  label: string;
  tone: { bg: string; fg: string };
  audience: Rich;
  description: string;
  detail: Rich;
  /** Info tambahan yang hanya tampil di halaman taman. */
  extra?: Rich;
  /** Label singkat di panel beranda, misalnya bukti sertifikat. */
  badge?: string;
  /** Tampilkan blok sertifikat arah kiblat di halaman taman ini. */
  kiblat?: boolean;
  image: string;
  imageAlt: string;
  plan: string;
  /** Semi Private menurut brosur site plan tiap taman. */
  semiPrivate: { image: string; alt: string; divider: "tembok" | "tanaman"; dividerText: string; note?: string };
  /** Foto tambahan di halaman taman (ilustrasi dari brosur). */
  gallery: { src: string; alt: string }[];
  priceFrom: Val;
};

export const gardens: Garden[] = [
  {
    slug: "amerta-fajar",
    name: "Taman Amerta Fajar",
    label: "Universal",
    tone: { bg: "#E3ECF3", fg: "#284A64" },
    audience: ["Untuk ", todo("P7", "Siapa")],
    description: "Taman terbuka dengan patung malaikat sebagai titik pusatnya.",
    detail:
      "Tersedia Single Burial berukuran 1,1 × 2,6 m (2,9 m²) dan Semi Private seluas 12,8–14,6 m² untuk hingga dua orang. Batu nisan dipasang rata dengan tanah.",
    image: "/images/amerta.webp",
    imageAlt: "Ilustrasi Taman Amerta Fajar dengan patung malaikat",
    plan: "/images/denah-amerta-fajar.webp",
    semiPrivate: {
      image: "/images/semi-amerta.webp",
      alt: "Ilustrasi kavling Semi Private di Taman Amerta Fajar",
      divider: "tembok",
      dividerText: "Dibatasi tembok di kiri, kanan, dan belakang",
    },
    gallery: [{ src: "/images/amerta-plaza.webp", alt: "Ilustrasi plaza patung malaikat dan deretan kavling di Taman Amerta Fajar" }],
    priceFrom: todo("P1", "Harga"),
  },
  {
    slug: "luhur-mulia",
    name: "Taman Luhur Mulia",
    label: "Muslim",
    tone: { bg: "#E1EEE6", fg: "#24503B" },
    audience: "Untuk keluarga Muslim",
    description:
      "Seluruh kavling menghadap kiblat, dilengkapi musala di dalam taman.",
    detail:
      "Tersedia Single Burial seluas 3,9 m² dengan gundukan tanah dan Semi Private seluas 12,8–14,6 m². Seluruh kavling menghadap kiblat.",
    badge: "Arah kiblat bersertifikat Kemenag",
    kiblat: true,
    image: "/images/luhur.webp",
    imageAlt: "Ilustrasi Taman Luhur Mulia dengan paviliun putih",
    plan: "/images/denah-luhur-mulia.webp",
    semiPrivate: {
      image: "/images/semi-luhur.webp",
      alt: "Ilustrasi kavling Semi Private di Taman Luhur Mulia",
      divider: "tembok",
      dividerText: "Dibatasi tembok di kiri, kanan, dan belakang",
      note: "Seluruh unit menghadap kiblat",
    },
    gallery: [{ src: "/images/luhur-panorama.webp", alt: "Ilustrasi panorama Taman Luhur Mulia dengan paviliun putih dan perbukitan" }],
    priceFrom: todo("P1", "Harga"),
  },
  {
    slug: "pusaka-utama",
    name: "Taman Pusaka Utama",
    label: "Chinese",
    tone: { bg: "#F5E3DF", fg: "#7E2C24" },
    audience: ["Untuk ", todo("P7", "Siapa")],
    description: "Ditata di tepi danau, dilengkapi paviliun bergaya Chinese.",
    detail:
      "Tersedia Single Burial berukuran 1,5 × 2,6 m (3,9 m²), Single Burial Special seluas 3,9 m², dan Semi Private seluas 12,8–14,6 m².",
    image: "/images/pusaka.webp",
    imageAlt: "Ilustrasi Taman Pusaka Utama dengan paviliun dan danau",
    plan: "/images/denah-pusaka-utama.webp",
    semiPrivate: {
      image: "/images/semi-pusaka.webp",
      alt: "Ilustrasi kavling Semi Private di Taman Pusaka Utama",
      divider: "tembok",
      dividerText: "Dibatasi tembok di kiri, kanan, dan belakang",
      note: "Kapasitas hingga 2 orang, tergantung luasnya",
    },
    gallery: [{ src: "/images/pusaka-kolam.webp", alt: "Ilustrasi paviliun Taman Pusaka Utama dengan kolam teratai dan taman bunga" }],
    priceFrom: todo("P1", "Harga"),
  },
];

export type UnitType = {
  name: string;
  nameNote?: Val;
  capacity: string;
  sizes: Partial<Record<GardenSlug, string>>;
};

/**
 * Denah Semi Private dari brosur: satu blok berisi tiga unit, kedalaman 4 m
 * (3,5 m kavling + 0,5 m jalur depan). Unit ujung 3,65 m, unit tengah 3,2 m.
 */
/**
 * Sertifikat Pengukuran Arah Kiblat untuk musala dan pemakaman Mahameru.
 * Gambar di situs: tanda tangan dan NIP pejabat diburamkan; dokumen asli dapat diminta ke Henry.
 */
export const kiblatCertificate = {
  issuer: "Kantor Kementerian Agama Kabupaten Bogor",
  number: "6574/Kk.10.01/BA.00.1/11/2026",
  date: "30 November 2026",
  azimuth: "295°15'2,04\"",
  image: "/images/sertifikat-kiblat.webp",
  /** Lampiran: lembar data verifikasi hasil pengukuran di lokasi (tanda tangan petugas diburamkan). */
  attachment: { image: "/images/data-verifikasi-kiblat.webp", date: "27 November 2026", width: 900, height: 958 },
};

export const semiPrivateLayout = {
  depth: "4 m",
  units: [
    { width: "3,65 m", area: "14,6 m²", w: 3.65 },
    { width: "3,2 m", area: "12,8 m²", w: 3.2 },
    { width: "3,65 m", area: "14,6 m²", w: 3.65 },
  ],
};

export const unitTypes: UnitType[] = [
  {
    name: "Single Burial",
    capacity: "1 orang",
    sizes: {
      "amerta-fajar": "2,9 m²",
      "luhur-mulia": "3,9 m²",
      "pusaka-utama": "3,9 m²",
    },
  },
  {
    name: "Single Burial Special",
    nameNote: todo("P7", "Bedanya apa"),
    capacity: "1 orang",
    sizes: { "pusaka-utama": "3,9 m²" },
  },
  {
    name: "Semi Private",
    capacity: "Hingga 2 orang",
    sizes: {
      "amerta-fajar": "12,8–14,6 m²",
      "luhur-mulia": "12,8–14,6 m²",
      "pusaka-utama": "12,8–14,6 m²",
    },
  },
];

export const faqs: { q: string; a: Rich }[] = [
  {
    q: "Di mana lokasi Mahameru Memorial Park?",
    a: `${site.address.full}. Sekitar 5 km dari exit Tol Sirkuit Sentul.`,
  },
  {
    q: "Apakah ada biaya perawatan tahunan?",
    a: "Tidak ada. Cukup sekali bayar untuk selamanya.",
  },
  {
    q: "Berapa harga kavling makam di Mahameru?",
    a: "Harga promo mulai 70 jutaan untuk Single Burial, tergantung tipe kavling dan taman.",
  },
  {
    q: "Apakah pembayaran bisa dicicil?",
    a: "Untuk paket Pre-Need, tersedia opsi cicilan dengan harga yang lebih terjangkau. Namun, untuk paket At-Need, pembayaran wajib dilakukan secara lunas (tidak dapat dicicil).",
  },
  {
    q: "Taman mana yang sesuai untuk keluarga saya?",
    a: "Taman Amerta Fajar (Universal), Taman Luhur Mulia (Muslim), dan Taman Pusaka Utama (Chinese).",
  },
  {
    q: "Apakah arah kiblatnya sudah diverifikasi?",
    a: "Sudah. Arah kiblat di Mahameru telah diukur dan disertifikasi oleh Kantor Kementerian Agama Kabupaten Bogor pada 30 November 2026.",
  },
  {
    q: "Apakah sudah dapat digunakan untuk pemakaman saat ini?",
    a: todo("P6", "Sejak kapan"),
  },
  {
    q: "Dokumen apa yang saya terima setelah membeli?",
    a: todo("P4", "Izin & dokumen pembeli"),
  },
  {
    q: "Apakah kavling dapat dialihkan kepada ahli waris?",
    a: todo("P12", "Ahli waris & unit berdampingan"),
  },
];

/** Tautan WhatsApp ke Henry dengan pesan pembuka yang sudah terisi. */
export function waLink(message: string): string {
  return `https://wa.me/${site.henry.whatsapp}?text=${encodeURIComponent(message)}`;
}

export const waMessages = {
  umum: "Halo Pak Henry, saya ingin bertanya tentang Mahameru Memorial Park.",
  harga: "Halo Pak Henry, saya ingin meminta daftar harga Mahameru Memorial Park.",
  konsultasi: "Halo Pak Henry, saya ingin berkonsultasi dan meminta daftar harga Mahameru Memorial Park.",
  profil:
    "Halo Pak Henry, saya melihat profil Bapak di website dan ingin berkonsultasi mengenai kavling di Mahameru Memorial Park. Boleh minta info harga dan ketersediaannya?",
  profilDarurat:
    "Halo Pak Henry, saat ini keluarga kami membutuhkan bantuan segera untuk pengurusan kavling dan prosesi pemakaman (At-Need). Mohon arahannya, Pak.",
  cicil: "Halo, boleh minta info pricelist terbaru dan pilihan cicilan untuk unit kavlingnya?",
  darurat: "Halo, saya ingin berkonsultasi cepat mengenai prosesi dan ketersediaan unit mendesak. Mohon bantuannya.",
  taman: (name: string) =>
    `Halo Pak Henry, saya tertarik dengan ${name} di Mahameru Memorial Park. Boleh saya meminta informasi harga dan kavling yang masih tersedia?`,
};
