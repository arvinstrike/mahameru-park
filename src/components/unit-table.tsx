import { gardens, unitTypes, type GardenSlug } from "@/content/site";
import { V } from "./ui";

const th = "px-4 py-3 text-left font-bold md:px-6";
const td = "border-b border-[#ede3d2] px-4 py-3 align-top md:px-6";

/** Tabel Taman × Tipe. Kalau `only` diisi, hanya kolom taman itu yang tampil. */
export function UnitTable({ only }: { only?: GardenSlug }) {
  const cols = only ? gardens.filter((g) => g.slug === only) : gardens;
  const rows = unitTypes.filter((u) => cols.some((g) => u.sizes[g.slug]));

  return (
    <div className="overflow-x-auto rounded-card border border-line bg-paper">
      <table
        className={`w-full border-separate border-spacing-0 overflow-clip text-body ${only ? "" : "min-w-[680px]"}`}
      >
        <caption className="sr-only">Luas, kapasitas, dan harga mulai setiap tipe kavling</caption>
        <thead>
          <tr className="bg-brown text-sand-soft">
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
              <th scope="row" className={`${td} text-left text-brown`}>
                {u.name}
                {u.nameNote && (
                  <>
                    <br />
                    <V v={u.nameNote} />
                  </>
                )}
              </th>
              <td className={td}>{u.capacity}</td>
              {cols.map((g) => (
                <td key={g.slug} className={`${td} ${u.sizes[g.slug] ? "" : "text-[#8a7a6b]"}`}>
                  {u.sizes[g.slug] ?? "Tidak tersedia"}
                </td>
              ))}
            </tr>
          ))}
          <tr className="bg-[#f6efe2]">
            <th scope="row" className="px-4 py-3 text-left text-brown md:px-6">Harga mulai</th>
            <td className="px-4 py-3 md:px-6" />
            {cols.map((g) => (
              <td key={g.slug} className="px-4 py-3 md:px-6">
                <V v={g.priceFrom} />
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
