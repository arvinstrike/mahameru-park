"use client";

import { useState, type FormEvent } from "react";
import { gardens, waLink } from "@/content/site";
import { WhatsAppIcon } from "./ui";

const field =
  "border-0 border-b border-sand-soft/40 bg-transparent px-0 py-3 text-body font-normal text-sand-soft [color-scheme:dark] placeholder:text-mist focus:border-sand focus:outline-none";

/**
 * Formulir kunjungan tanpa server: datanya disusun jadi pesan WhatsApp
 * lalu dibuka di WhatsApp Henry. Tidak ada data yang disimpan di situs.
 */
export function VisitForm({ children }: { children?: React.ReactNode }) {
  const [error, setError] = useState("");

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const nama = String(data.get("nama") ?? "").trim();
    const tanggal = String(data.get("tanggal") ?? "");
    const jumlah = String(data.get("jumlah") ?? "").trim();
    const taman = String(data.get("taman") ?? "");
    if (!nama || !tanggal) {
      setError("Mohon isi nama dan tanggal kunjungan.");
      return;
    }
    setError("");
    const tgl = new Date(`${tanggal}T00:00:00`).toLocaleDateString("id-ID", {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric",
    });
    const pesan = [
      "Halo Pak Henry, saya ingin menjadwalkan kunjungan ke Mahameru Memorial Park.",
      `Nama: ${nama}`,
      `Tanggal: ${tgl}`,
      jumlah ? `Jumlah orang: ${jumlah}` : "",
      `Taman yang diminati: ${taman}`,
    ]
      .filter(Boolean)
      .join("\n");
    window.open(waLink(pesan), "_blank", "noopener,noreferrer");
  }

  return (
    <form
      aria-label="Atur jadwal kunjungan"
      onSubmit={onSubmit}
      noValidate
      className="flex min-w-0 flex-col gap-6"
    >
      {children}
      <label className="flex flex-col gap-1 text-cap text-mist">
        Nama
        <input name="nama" type="text" autoComplete="name" placeholder="Nama lengkap" className={field} required />
      </label>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <label className="flex min-w-0 flex-col gap-1 text-cap text-mist">
          Tanggal
          <input name="tanggal" type="date" className={field} required />
        </label>
        <label className="flex min-w-0 flex-col gap-1 text-cap text-mist">
          Jumlah orang
          <input name="jumlah" type="number" min={1} inputMode="numeric" placeholder="2" className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-1 text-cap text-mist">
        Taman yang diminati
        <select name="taman" className={`${field} [&>option]:bg-night`} defaultValue="Belum tahu, ingin melihat semuanya">
          <option>Belum tahu, ingin melihat semuanya</option>
          {gardens.map((g) => (
            <option key={g.slug}>
              {g.name} ({g.label})
            </option>
          ))}
        </select>
      </label>
      {error && (
        <p role="alert" className="m-0 text-cap font-semibold text-[#f0a493]">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="inline-flex min-h-12 cursor-pointer items-center gap-2 self-start rounded-full bg-sand px-8 py-3 font-semibold text-night transition-colors duration-300 hover:bg-[#f1dfba]"
      >
        <WhatsAppIcon onLight /> Kirim melalui WhatsApp
      </button>
      <p className="m-0 text-cap text-mist">
        Data Anda tidak disimpan di situs ini. Tombol di atas membuka WhatsApp Henry dengan pesan yang sudah terisi.
      </p>
    </form>
  );
}
