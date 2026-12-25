// Dijalankan di <head> sebelum halaman tampil, supaya bagian halaman tidak berkedip sebelum animasi gulir.
// Pasangannya: components/merek/animasi-gulir.tsx dan kelas .gulir-awal di globals.css.
export const SKRIP_AWAL_GULIR =
  "try{if(!matchMedia('(prefers-reduced-motion: reduce)').matches&&'IntersectionObserver' in window)document.documentElement.classList.add('gulir-awal')}catch(e){}";
