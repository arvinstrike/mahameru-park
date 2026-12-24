"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/**
 * Mengatur empat perilaku yang bergantung pada posisi scroll:
 * 1. bagian bertanda [data-reveal] muncul perlahan saat masuk layar (sekali saja),
 * 2. header mendapat garis dan bayangan halus setelah halaman di-scroll,
 * 3. tombol bawah di HP baru muncul setelah tombol di bagian pembuka terlewati,
 * 4. foto progres berganti dari foto lapangan ke rencana saat selesai seiring scroll,
 * 5. menu HP tertutup setelah salah satu tautannya dipilih.
 * Dijalankan ulang setiap pindah halaman.
 */
export function Motion() {
  const pathname = usePathname();

  useEffect(() => {
    const cleanups: (() => void)[] = [];

    // 1. Muncul perlahan
    if (document.documentElement.dataset.motion) {
      const io = new IntersectionObserver(
        (entries) => {
          for (const e of entries) {
            if (e.isIntersecting) {
              (e.target as HTMLElement).dataset.revealed = "1";
              io.unobserve(e.target);
            }
          }
        },
        { rootMargin: "0px 0px -8% 0px" },
      );
      document.querySelectorAll("[data-reveal]:not([data-revealed])").forEach((el) => io.observe(el));
      cleanups.push(() => io.disconnect());
    }

    // 2. Header
    const header = document.querySelector<HTMLElement>("[data-header]");
    if (header) {
      const onScroll = () => header.toggleAttribute("data-scrolled", window.scrollY > 8);
      onScroll();
      window.addEventListener("scroll", onScroll, { passive: true });
      cleanups.push(() => window.removeEventListener("scroll", onScroll));
    }

    // 4. Progres: foto lapangan tersibak menjadi rencana saat selesai mengikuti scroll.
    //    Mulai saat bingkai utuh terlihat di bawah layar, selesai sebelum keluar di atas.
    const frames = [...document.querySelectorAll<HTMLElement>("[data-sibak]")];
    if (frames.length && document.documentElement.dataset.motion) {
      let raf = 0;
      const update = () => {
        raf = 0;
        const vh = window.innerHeight;
        for (const f of frames) {
          const r = f.getBoundingClientRect();
          const range = vh - r.height;
          const t = range > 0 ? (vh - r.bottom) / range : (vh - r.top) / vh;
          f.style.setProperty("--p", Math.min(1, Math.max(0, t / 0.75)).toFixed(3));
        }
      };
      const onScroll = () => {
        if (!raf) raf = requestAnimationFrame(update);
      };
      update();
      window.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll);
      cleanups.push(() => {
        window.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
        cancelAnimationFrame(raf);
      });
    }

    // 3. Tombol bawah di HP
    const bar = document.querySelector<HTMLElement>("[data-bar]");
    const heroCta = document.querySelector("[data-hero-cta]");
    const setBar = (shown: boolean) => {
      if (!bar) return;
      bar.toggleAttribute("data-shown", shown);
      bar.inert = !shown;
    };
    // Bagian kontak di ujung halaman (Henry, form, footer) sudah punya jalurnya sendiri.
    const stop = document.querySelector("[data-bar-stop]");
    if (bar && heroCta && "IntersectionObserver" in window) {
      // Muncul bila tombol pembuka sudah lewat ke atas layar,
      // dan hilang lagi begitu bagian kontak mulai terlihat.
      let pastHero = false;
      let inContact = false;
      const io = new IntersectionObserver((entries) => {
        for (const e of entries) {
          if (e.target === heroCta) pastHero = !e.isIntersecting && e.boundingClientRect.top < 0;
          else inContact = e.isIntersecting || e.boundingClientRect.top < 0;
        }
        setBar(pastHero && !inContact);
      });
      io.observe(heroCta);
      if (stop) io.observe(stop);
      cleanups.push(() => io.disconnect());
    } else {
      setBar(true);
    }

    // 5. Tutup menu HP setelah tautan dipilih; tautan ke bagian di halaman yang sama
    // tidak memuat ulang halaman, jadi menu akan tetap terbuka bila tidak ditutup.
    const onMenuClick = (e: MouseEvent) => {
      const link = (e.target as Element).closest("details nav a");
      if (link) link.closest("details")?.removeAttribute("open");
    };
    document.addEventListener("click", onMenuClick);
    cleanups.push(() => document.removeEventListener("click", onMenuClick));

    return () => cleanups.forEach((fn) => fn());
  }, [pathname]);

  return null;
}
