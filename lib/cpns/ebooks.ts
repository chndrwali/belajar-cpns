import type { EbookReference } from "./types";

/** Referensi bacaan (ebook) — alternatif belajar selain video. */
export const EBOOK_REFERENCES: EbookReference[] = [
  {
    title: "Kumpulan Ebook CPNS",
    desc: "Kumpulan ebook dan latihan soal CPNS di Google Drive — alternatif belajar lewat bacaan selain video.",
    items: [
      "E-Book CPNS 1",
      "E-Book CPNS 2",
      "Latihan Soal CPNS 1",
      "Latihan Soal CPNS 2",
      "Latihan Soal SKD CPNS",
      "Paket Bongkar CPNS",
    ],
    url: "https://drive.google.com/drive/folders/1mK4x6Xl8f2ITdbfiUmVeizyf10n1ut11",
  },
  {
    title: "Kisi-Kisi SKD 2026 (KepmenPANRB 674/2026)",
    desc: "Dokumen resmi KemenPANRB berisi materi SKD 2026 dan nilai ambang batas. Semua soal di situs ini disusun mengikuti kisi-kisi ini.",
    items: [
      "TWK 30 soal",
      "TIU 35 soal",
      "TKP 45 soal",
      "Nilai ambang batas SKD",
    ],
    url: "https://data-jdih.menpan.go.id/dokumen/2026kepmenpanrb674.pdf",
  },
];
