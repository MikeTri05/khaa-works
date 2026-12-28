"use client";

import { usePathname } from "next/navigation";
import { useLayoutEffect } from "react";

/*
 * Animasi muncul saat digulir, untuk semua halaman.
 * Setiap bagian (section, footer, dan div langsung di bawah main) dipecah menjadi blok-blok isinya.
 * Isi grid dan daftar (ol/ul) dianimasikan satu per satu dengan jeda bertahap.
 * Animasi diputar ulang setiap kali blok keluar layar lalu masuk lagi,
 * saat halaman dibuka, dan saat halaman dibuka kembali lewat tombol kembali.
 * Pasang data-tanpa-animasi pada elemen yang tidak boleh ikut dianimasikan.
 */

const JEDA_MS = 90;
const JEDA_MAKS = 5;
const AKAR = "section, footer, main > div";

function berupaKumpulan(el: Element) {
  const gaya = getComputedStyle(el);
  // Daftar yang digeser ke samping dianimasikan utuh, karena isinya di luar layar tidak pernah "terlihat".
  if (gaya.overflowX === "auto" || gaya.overflowX === "scroll") return false;
  if (el.tagName === "OL" || el.tagName === "UL") return true;
  return gaya.display === "grid" || gaya.display === "inline-grid";
}

function kumpulkan(el: Element, hasil: HTMLElement[], kedalaman: number) {
  if (el.closest("[data-tanpa-animasi]") || el.querySelector(".blok")) return;
  if (kedalaman < 2 && el.children.length > 1 && berupaKumpulan(el)) {
    for (const anak of Array.from(el.children)) kumpulkan(anak, hasil, kedalaman + 1);
    return;
  }
  hasil.push(el as HTMLElement);
}

function wadahIsi(bagian: Element) {
  // Kebanyakan bagian punya satu pembungkus lebar maksimum, ambil isinya.
  if (bagian.children.length === 1 && bagian.firstElementChild?.tagName === "DIV") {
    return bagian.firstElementChild;
  }
  return bagian;
}

export default function AnimasiGulir() {
  const jalur = usePathname();

  useLayoutEffect(() => {
    const akar = document.documentElement;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      akar.classList.remove("gulir-awal");
      return;
    }

    const sasaran: HTMLElement[] = [];
    for (const bagian of Array.from(document.querySelectorAll(AKAR))) {
      if (bagian.parentElement?.closest(AKAR)) continue;
      for (const anak of Array.from(wadahIsi(bagian).children)) kumpulkan(anak, sasaran, 0);
    }

    const urutan = new Map<Element | null, number>();
    for (const el of sasaran) {
      const ke = urutan.get(el.parentElement) ?? 0;
      urutan.set(el.parentElement, ke + 1);
      el.style.setProperty("--tunda", `${Math.min(ke, JEDA_MAKS) * JEDA_MS}ms`);
      el.classList.add("muncul");
    }
    // Di HP lambat, pengaman CSS (2,5 detik) mungkin sudah menampilkan isi sebelum JavaScript siap.
    // Blok yang sudah terlihat jangan disembunyikan lagi, supaya isi tidak hilang lalu muncul ulang.
    if (akar.classList.contains("gulir-awal") && performance.now() > 2400) {
      for (const el of sasaran) {
        const kotak = el.getBoundingClientRect();
        if (kotak.top < window.innerHeight && kotak.bottom > 0) {
          el.style.transition = "none";
          el.classList.add("tampil");
          void el.offsetHeight;
          el.style.removeProperty("transition");
        }
      }
    }
    // Blok sudah tersembunyi satu per satu, penutup awal seluruh bagian boleh dilepas.
    akar.classList.remove("gulir-awal");

    // Masuk dihitung sedikit di atas tepi bawah layar, keluar dihitung saat blok benar-benar lepas dari layar.
    const pengamatMasuk = new IntersectionObserver(
      (catatan) => {
        for (const c of catatan) if (c.isIntersecting) c.target.classList.add("tampil");
      },
      { rootMargin: "0px 0px -8% 0px" },
    );
    const pengamatKeluar = new IntersectionObserver((catatan) => {
      for (const c of catatan) if (!c.isIntersecting) c.target.classList.remove("tampil");
    });

    // Huruf K beranda (.blok) memakai animasi CSS sendiri. Saat lepas dari layar animasinya dimatikan,
    // dan saat masuk lagi dinyalakan kembali sehingga kotak-kotaknya tersusun ulang dari awal.
    const wadahBlok = new Set<HTMLElement>();
    for (const b of Array.from(document.querySelectorAll<HTMLElement>(".blok"))) {
      if (b.parentElement) wadahBlok.add(b.parentElement);
    }
    const pengamatBlok = new IntersectionObserver((catatan) => {
      for (const c of catatan) {
        for (const b of Array.from(c.target.querySelectorAll<HTMLElement>(".blok"))) {
          if (c.isIntersecting) b.style.removeProperty("animation-name");
          else b.style.animationName = "none";
        }
      }
    });

    const amati = () => {
      for (const el of sasaran) {
        pengamatMasuk.observe(el);
        pengamatKeluar.observe(el);
      }
      for (const w of wadahBlok) pengamatBlok.observe(w);
    };
    amati();

    // Halaman dibuka kembali dari riwayat (tombol kembali): putar ulang dari awal.
    const bukaKembali = (e: PageTransitionEvent) => {
      if (!e.persisted) return;
      pengamatMasuk.disconnect();
      pengamatKeluar.disconnect();
      pengamatBlok.disconnect();
      for (const el of sasaran) el.classList.remove("tampil");
      for (const w of wadahBlok) {
        for (const b of Array.from(w.querySelectorAll<HTMLElement>(".blok"))) b.style.animationName = "none";
      }
      void akar.offsetHeight;
      amati();
    };
    window.addEventListener("pageshow", bukaKembali);

    return () => {
      window.removeEventListener("pageshow", bukaKembali);
      pengamatMasuk.disconnect();
      pengamatKeluar.disconnect();
      pengamatBlok.disconnect();
      for (const w of wadahBlok) {
        for (const b of Array.from(w.querySelectorAll<HTMLElement>(".blok"))) b.style.removeProperty("animation-name");
      }
      for (const el of sasaran) {
        el.classList.remove("muncul", "tampil");
        el.style.removeProperty("--tunda");
      }
    };
  }, [jalur]);

  return null;
}
