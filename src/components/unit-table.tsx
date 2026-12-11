import { gardens, hasTodo, unitTypes, type GardenSlug } from "@/content/site";
import { V } from "./ui";

const th = "border-b border-rule px-4 py-4 text-left text-cap font-normal tracking-[0.16em] text-sand uppercase md:px-6";
const td = "border-b border-rule px-4 py-4 align-top md:px-6";

/**
 * Tabel Taman × Tipe. Kalau `only` diisi, hanya kolom taman itu yang tampil.
 * Baris harga per taman baru muncul setelah datanya diisi (bukan todo lagi).
 */
export function UnitTable({ only }: { only?: GardenSlug }) {
  const cols = only ? gardens.filter((g) => g.slug === only) : gardens;
  const rows = unitTypes.filter((u) => cols.some((g) => u.sizes[g.slug]));
  const showPrice = cols.every((g) => !hasTodo(g.priceFrom));

  return (
    <div className="overflow-x-auto">
      <table className={`w-full border-collapse text-body ${only ? "" : "min-w-[640px]"}`}>
        <caption className="sr-only">Luas dan kapasitas setiap tipe kavling</caption>
        <thead>
          <tr>
            <th scope="col" className={th}>Tipe</th>
            <th scope="col" className={th}>Kapasitas</th>
            {cols.map((g) => (
              <th key={g.slug} scope="col" className={th}>
                {only ? "Luas" : g.name.replace("Taman ", "")}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((u) => (
            <tr key={u.name}>
              <th scope="row" className={`${td} text-left font-semibold text-sand-soft`}>
                {u.name}
              </th>
              <td className={`${td} text-haze`}>{u.capacity}</td>
              {cols.map((g) => (
                <td key={g.slug} className={`${td} ${u.sizes[g.slug] ? "text-haze" : "text-mist/60"}`}>
                  {u.sizes[g.slug] ?? "Tidak tersedia"}
                </td>
              ))}
            </tr>
          ))}
          {showPrice && (
            <tr>
              <th scope="row" className={`${td} text-left font-semibold text-sand`}>Harga mulai</th>
              <td className={td} />
              {cols.map((g) => (
                <td key={g.slug} className={`${td} text-sand`}>
                  <V v={g.priceFrom} />
                </td>
              ))}
            </tr>
          )}
        </tbody>
      </table>
    </div>
  );
}
