// Menampilkan data yang masih kosong (todo) di src/content/site.ts.
// Jalankan: npm run cek-data
import { readFileSync } from "node:fs";

const file = new URL("../src/content/site.ts", import.meta.url);
const lines = readFileSync(file, "utf8").split("\n");
const found = [];
lines.forEach((line, i) => {
  if (/^\s*(\*|\/\/)/.test(line)) return; // lewati komentar
  for (const m of line.matchAll(/todo\("(P\d+)",\s*"([^"]+)"\)/g)) {
    found.push({ id: m[1], label: m[2], line: i + 1 });
  }
});

if (found.length === 0) {
  console.log("Semua data sudah terisi.");
} else {
  const ids = [...new Set(found.map((f) => f.id))].sort((a, b) => Number(a.slice(1)) - Number(b.slice(1)));
  console.log(`${found.length} data masih kosong (${ids.join(", ")}):\n`);
  for (const f of found.sort((a, b) => Number(a.id.slice(1)) - Number(b.id.slice(1)) || a.line - b.line)) {
    console.log(`  ${f.id.padEnd(4)} ${f.label.padEnd(32)} src/content/site.ts:${f.line}`);
  }
}
