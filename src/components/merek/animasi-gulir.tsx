"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/*
 * Animasi muncul saat digulir, untuk semua halaman.
 * Setiap bagian (section, footer, dan div langsung di bawah main) dipecah menjadi blok-blok isinya.
 * Isi grid dan daftar (ol/ul) dianimasikan satu per satu dengan jeda bertahap.
 * Blok yang sudah terlihat saat halaman dibuka tidak disembunyikan, supaya tidak berkedip.
 * Pasang data-tanpa-animasi pada elemen yang tidak boleh ikut dianimasikan.
 */

const JEDA_MS = 90;
const JEDA_MAKS = 5;

function berupaKumpulan(el: Element) {
  const gaya = getComputedStyle(el);
  // Daftar yang digeser ke samping dianimasikan utuh, karena isinya di luar layar tidak pernah "terlihat".
  if (gaya.overflowX === "auto" || gaya.overflowX === "scroll") return false;
  if (el.tagName === "OL" || el.tagName === "UL") return true;
  return gaya.display === "grid" || gaya.display === "inline-grid";
}

function kumpulkan(el: Element, hasil: Element[], kedalaman: number) {
  if (el.closest("[data-tanpa-animasi]") || el.querySelector(".blok")) return;
  if (kedalaman < 2 && el.children.length > 1 && berupaKumpulan(el)) {
    for (const anak of Array.from(el.children)) kumpulkan(anak, hasil, kedalaman + 1);
    return;
  }
  hasil.push(el);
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

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    if (!("IntersectionObserver" in window)) return;

    const sasaran: Element[] = [];
    const AKAR = "section, footer, main > div";
    for (const bagian of Array.from(document.querySelectorAll(AKAR))) {
      if (bagian.parentElement?.closest(AKAR)) continue;
      for (const anak of Array.from(wadahIsi(bagian).children)) kumpulkan(anak, sasaran, 0);
    }

    const tinggiLayar = window.innerHeight;
    const pengamat = new IntersectionObserver(
      (catatan) => {
        for (const c of catatan) {
          if (!c.isIntersecting) continue;
          const el = c.target as HTMLElement;
          pengamat.unobserve(el);
          el.classList.add("tampil");
          const selesai = (e: TransitionEvent) => {
            if (e.target !== el || e.propertyName !== "opacity") return;
            el.removeEventListener("transitionend", selesai);
            el.classList.remove("muncul", "tampil");
            el.style.removeProperty("--tunda");
          };
          el.addEventListener("transitionend", selesai);
        }
      },
      { rootMargin: "0px 0px -8% 0px" },
    );

    const urutan = new Map<Element | null, number>();
    for (const el of sasaran) {
      if (el.getBoundingClientRect().top < tinggiLayar) continue;
      const induk = el.parentElement;
      const ke = urutan.get(induk) ?? 0;
      urutan.set(induk, ke + 1);
      const h = el as HTMLElement;
      h.style.setProperty("--tunda", `${Math.min(ke, JEDA_MAKS) * JEDA_MS}ms`);
      h.classList.add("muncul");
      pengamat.observe(h);
    }

    return () => {
      pengamat.disconnect();
      for (const el of document.querySelectorAll(".muncul")) {
        el.classList.remove("muncul", "tampil");
        (el as HTMLElement).style.removeProperty("--tunda");
      }
    };
  }, [jalur]);

  return null;
}
