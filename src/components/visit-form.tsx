"use client";

import { useState, type FormEvent } from "react";
import { gardens, waLink } from "@/content/site";

const field =
  "rounded-ctl border border-[#d9cbb4] bg-white px-4 py-3 text-body font-normal text-ink focus:border-brown focus:outline-none focus:ring-2 focus:ring-sand";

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
      onSubmit={onSubmit}
      noValidate
      className="flex min-w-0 flex-col gap-4 rounded-card border border-line bg-paper p-6 md:p-8"
    >
      <h3 className="font-serif text-h4 font-semibold text-brown md:text-h3">
        Atur jadwal kunjungan
      </h3>
      {children}
      <label className="flex flex-col gap-2 text-cap font-semibold">
        Nama
        <input name="nama" type="text" autoComplete="name" placeholder="Nama lengkap" className={field} required />
      </label>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <label className="flex min-w-0 flex-col gap-2 text-cap font-semibold">
          Tanggal
          <input name="tanggal" type="date" className={field} required />
        </label>
        <label className="flex min-w-0 flex-col gap-2 text-cap font-semibold">
          Jumlah orang
          <input name="jumlah" type="number" min={1} inputMode="numeric" placeholder="2" className={field} />
        </label>
      </div>
      <label className="flex flex-col gap-2 text-cap font-semibold">
        Taman yang diminati
        <select name="taman" className={field} defaultValue="Belum tahu, ingin melihat semuanya">
          <option>Belum tahu, ingin melihat semuanya</option>
          {gardens.map((g) => (
            <option key={g.slug}>
              {g.name} ({g.label})
            </option>
          ))}
        </select>
      </label>
      {error && (
        <p role="alert" className="m-0 text-cap font-semibold text-[#9b2c1f]">
          {error}
        </p>
      )}
      <button
        type="submit"
        className="min-h-12 cursor-pointer rounded-full bg-brown px-6 py-3 font-bold text-paper transition-colors duration-300 hover:bg-brown-deep"
      >
        Kirim melalui WhatsApp
      </button>
      <p className="m-0 text-cap text-muted">
        Data Anda tidak disimpan di situs ini. Tombol di atas membuka WhatsApp Henry dengan pesan yang sudah terisi.
      </p>
    </form>
  );
}
