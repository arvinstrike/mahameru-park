/**
 * Dijalankan di <head> sebelum halaman tampil, supaya elemen yang akan
 * "muncul perlahan" sudah tersembunyi sejak awal (tidak berkedip).
 * Tanpa JavaScript, atau bila perangkat meminta gerak dikurangi, semua
 * isi langsung tampil seperti biasa.
 */
export const motionFlagScript = `(function(r){r.dataset.js="1";if("IntersectionObserver" in window&&!matchMedia("(prefers-reduced-motion: reduce)").matches)r.dataset.motion="1"})(document.documentElement)`;
