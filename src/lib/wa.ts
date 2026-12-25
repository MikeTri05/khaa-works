const nomor = process.env.NEXT_PUBLIC_WA_ADMIN ?? "";

// Lebih baik build berhenti daripada tombol pesan tayang tanpa nomor.
if (process.env.NODE_ENV === "production" && !/^62\d{8,13}$/.test(nomor)) {
  throw new Error("NEXT_PUBLIC_WA_ADMIN belum benar. Isi dengan nomor WhatsApp berawalan 62, contoh 6281234567890.");
}

export function linkWa(pesan: string) {
  return `https://wa.me/${nomor}?text=${encodeURIComponent(pesan)}`;
}

export const PESAN_UMUM = "Halo Khaa Works, saya mau bertanya soal produknya.";
