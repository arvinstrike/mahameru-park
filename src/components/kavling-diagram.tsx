import { semiPrivateLayout } from "@/content/site";

const SAND = "#e9d3a6";
const MIST = "#c9b79c";
const LINE = "rgba(244,236,221,0.35)";
const serif = { fontFamily: "var(--font-cormorant), Georgia, serif" };
const sans = { fontFamily: "var(--font-jakarta), system-ui, sans-serif" };

/**
 * Denah satu blok Semi Private (digambar ulang dari brosur):
 * tiga unit, 3,65 m · 3,2 m · 3,65 m, kedalaman 4 m termasuk jalur depan 0,5 m.
 * Semua taman memakai pembatas tembok (konfirmasi Henry, Des 2026); varian tanaman disimpan bila nanti berubah.
 */
export function SemiPrivateDiagram({ divider = "tembok" }: { divider?: "tembok" | "tanaman" }) {
  const m = 52; // piksel per meter
  const x0 = 24;
  const yBack = 24;
  const yPath = yBack + 3.5 * m;
  const yFront = yBack + 4 * m;
  const xs = semiPrivateLayout.units.reduce<number[]>((acc, u) => [...acc, acc[acc.length - 1] + u.w * m], [x0]);
  const xEnd = xs[xs.length - 1];
  const wall = divider === "tembok";

  return (
    <svg
      viewBox="0 0 660 310"
      role="img"
      aria-label={`Denah Semi Private: tiga unit selebar ${semiPrivateLayout.units.map((u) => `${u.width} (${u.area})`).join(", ")}, kedalaman ${semiPrivateLayout.depth}. Dibatasi ${wall ? "tembok di kiri, kanan, dan belakang" : "tanaman perdu di bagian belakang"}, dengan jalan beton di depan unit.`}
      className="h-auto w-full"
    >
      {/* jalan beton di depan unit */}
      <rect x={x0} y={yPath} width={xEnd - x0} height={yFront - yPath} fill="rgba(244,236,221,0.08)" />
      <text x={x0 + 8} y={yFront - 8} fill={MIST} fontSize="15" style={sans}>Jalan beton</text>

      {/* unit */}
      {semiPrivateLayout.units.map((u, i) => (
        <g key={i}>
          <rect x={xs[i]} y={yBack} width={xs[i + 1] - xs[i]} height={yFront - yBack} fill="none" stroke={LINE} />
          <text x={(xs[i] + xs[i + 1]) / 2} y={(yBack + yPath) / 2 + 8} textAnchor="middle" fill={SAND} fontSize="32" style={serif}>
            {u.area}
          </text>
        </g>
      ))}

      {/* pembatas */}
      {wall ? (
        <g stroke={SAND} strokeWidth="5" strokeLinecap="square">
          <line x1={x0} y1={yBack} x2={xEnd} y2={yBack} />
          {xs.map((x) => (
            <line key={x} x1={x} y1={yBack} x2={x} y2={yPath} />
          ))}
        </g>
      ) : (
        <g fill="#7fa36b">
          {Array.from({ length: Math.floor((xEnd - x0) / 14) + 1 }, (_, i) => (
            <circle key={i} cx={x0 + i * 14} cy={yBack} r="6" />
          ))}
        </g>
      )}

      {/* ukuran lebar */}
      <g stroke={MIST} strokeWidth="1">
        <line x1={x0} y1={yFront + 22} x2={xEnd} y2={yFront + 22} />
        {xs.map((x) => (
          <line key={x} x1={x} y1={yFront + 16} x2={x} y2={yFront + 28} />
        ))}
      </g>
      {semiPrivateLayout.units.map((u, i) => (
        <text key={i} x={(xs[i] + xs[i + 1]) / 2} y={yFront + 50} textAnchor="middle" fill={MIST} fontSize="18" style={sans}>
          {u.width}
        </text>
      ))}

      {/* ukuran kedalaman */}
      <g stroke={MIST} strokeWidth="1">
        <line x1={xEnd + 22} y1={yBack} x2={xEnd + 22} y2={yFront} />
        <line x1={xEnd + 16} y1={yBack} x2={xEnd + 28} y2={yBack} />
        <line x1={xEnd + 16} y1={yFront} x2={xEnd + 28} y2={yFront} />
      </g>
      <text x={xEnd + 34} y={(yBack + yFront) / 2 + 5} fill={MIST} fontSize="18" style={sans}>
        {semiPrivateLayout.depth}
      </text>
    </svg>
  );
}

/** Deretan kavling Single Burial: satu orang per kavling, batu nisan rata dengan tanah. */
export function SingleBurialDiagram() {
  const plots = 5;
  const w = 96;
  const gap = 14;
  const x0 = (660 - (plots * w + (plots - 1) * gap)) / 2;
  const y0 = 24;
  const h = 212;
  return (
    <svg
      viewBox="0 0 660 310"
      role="img"
      aria-label="Deretan kavling Single Burial: satu orang per kavling, batu nisan dipasang rata dengan tanah."
      className="h-auto w-full"
    >
      {Array.from({ length: plots }, (_, i) => {
        const x = x0 + i * (w + gap);
        return (
          <g key={i}>
            <rect x={x} y={y0} width={w} height={h} fill="none" stroke={LINE} />
            <rect x={x + w / 2 - 22} y={y0 + 22} width="44" height="14" fill={SAND} />
          </g>
        );
      })}
    </svg>
  );
}
