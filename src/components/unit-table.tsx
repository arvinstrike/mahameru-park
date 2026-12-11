import { gardens, unitTypes, type GardenSlug } from "@/content/site";
import { V } from "./ui";

const th = "px-[18px] py-3.5 text-left font-bold";
const td = "border-b border-[#ede3d2] px-[18px] py-3.5 align-top";

/** Tabel Taman × Tipe. Kalau `only` diisi, hanya kolom taman itu yang tampil. */
export function UnitTable({ only }: { only?: GardenSlug }) {
  const cols = only ? gardens.filter((g) => g.slug === only) : gardens;
  const rows = unitTypes.filter((u) => cols.some((g) => u.sizes[g.slug]));

  return (
    <div className="overflow-x-auto rounded-2xl border border-line bg-paper">
      <table
        className={`w-full border-separate border-spacing-0 overflow-clip text-[15px] ${only ? "" : "min-w-[680px]"}`}
      >
        <caption className="sr-only">Ukuran, kapasitas, dan harga mulai tiap tipe kavling</caption>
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
            <th scope="row" className="px-[18px] py-3.5 text-left text-brown">Harga mulai</th>
            <td className="px-[18px] py-3.5" />
            {cols.map((g) => (
              <td key={g.slug} className="px-[18px] py-3.5">
                <V v={g.priceFrom} />
              </td>
            ))}
          </tr>
        </tbody>
      </table>
    </div>
  );
}
