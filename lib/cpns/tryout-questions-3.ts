import type { Question } from "./types";
import { QUIZ_QUESTIONS } from "./quiz-questions";

/**
 * Tryout 3 — Kisi-Kisi 2026 (KepmenPANRB 674/2026), paket penuh 110 soal:
 * TWK 30, TIU 35, TKP 45, sama seperti format SKD resmi.
 *
 * Susunan mengikuti subtopik kisi-kisi resmi:
 * - TWK: nasionalisme 6, integritas 5, bela negara 5, empat konsensus
 *   kebangsaan 8 (Pancasila, UUD 1945, NKRI, Bhinneka Tunggal Ika),
 *   Bahasa Indonesia 6.
 * - TIU: verbal 14 (silogisme 4, penalaran induktif 5, analitis 5),
 *   numerik 12 (berhitung 1, deret angka 6, perbandingan kuantitatif 3,
 *   soal cerita 2), figural 9 (serial 3, analogi 3, penalaran matriks 3).
 *   Analogi kata dan sinonim/antonim tidak dipakai karena tidak ada di
 *   kisi-kisi TIU 2026.
 * - TKP: pelayanan publik 8, jejaring kerja 7, sosial budaya 7, adaptasi
 *   teknologi informasi 7, profesionalisme 8, anti radikalisme 8.
 *
 * Sebagian besar soal satu sumber dengan kuis per bab; subtopik yang belum
 * ada di bank kuis (silogisme tambahan, perbandingan kuantitatif, figural
 * serial dan analogi) ditulis baru di berkas ini.
 */

const byId = new Map(QUIZ_QUESTIONS.map((q) => [q.id, q]));

/** Ambil soal kuis per bab berdasarkan id, urutan sesuai daftar. */
function pick(ids: string[]): Question[] {
  return ids.map((id) => {
    const q = byId.get(id);
    if (!q) throw new Error(`Soal kuis tidak ditemukan: ${id}`);
    return q;
  });
}

function range(slug: string, from: number, to: number): string[] {
  const ids: string[] = [];
  for (let n = from; n <= to; n++) ids.push(`${slug}-q${n}`);
  return ids;
}

/** Soal baru untuk subtopik kisi-kisi yang belum ada di bank kuis. */
const NEW_QUESTIONS: Record<string, Question> = {
  "silogisme-baru-1": {
    id: "silogisme-baru-1",
    section: "tiu",
    question:
      "Semua peserta yang lulus SKD berhak mengikuti SKB. Dina adalah peserta yang lulus SKD. Kesimpulan yang pasti benar adalah ...",
    options: [
      "Dina pasti lulus SKB",
      "Dina berhak mengikuti SKB",
      "Semua peserta SKB pasti lulus SKD",
      "Dina adalah peserta dengan nilai SKD tertinggi",
      "Peserta yang tidak lulus SKD tetap boleh mengikuti SKB",
    ],
    answer: 1,
    explanation:
      "Dari premis umum dan premis khusus, kesimpulan deduktifnya hanya satu: Dina berhak mengikuti SKB. Lulus SKB atau nilai tertinggi tidak bisa disimpulkan.",
  },
  "silogisme-baru-2": {
    id: "silogisme-baru-2",
    section: "tiu",
    question:
      "Tidak ada pegawai yang boleh menerima gratifikasi. Pak Rudi adalah pegawai. Kesimpulan yang pasti benar adalah ...",
    options: [
      "Pak Rudi pernah menerima gratifikasi",
      "Pak Rudi tidak boleh menerima gratifikasi",
      "Semua pegawai menolak gratifikasi",
      "Pak Rudi adalah pegawai yang paling jujur",
      "Gratifikasi hanya dilarang untuk pegawai baru",
    ],
    answer: 1,
    explanation:
      "Larangan berlaku untuk semua pegawai, dan Pak Rudi termasuk pegawai, jadi ia tidak boleh menerima gratifikasi.",
  },
  "perbandingan-baru-1": {
    id: "perbandingan-baru-1",
    section: "tiu",
    question: "P = 3/4 dan Q = 5/7. Hubungan yang benar antara P dan Q adalah ...",
    options: ["P > Q", "P < Q", "P = Q", "P = 2Q", "Hubungan P dan Q tidak dapat ditentukan"],
    answer: 0,
    explanation: "3/4 = 0,75 dan 5/7 ≈ 0,714, jadi P lebih besar dari Q.",
  },
  "perbandingan-baru-2": {
    id: "perbandingan-baru-2",
    section: "tiu",
    question:
      "Sebuah persegi panjang berukuran 8 cm × 6 cm. P adalah luasnya dan Q adalah kelilingnya (dalam cm). Hubungan yang benar adalah ...",
    options: ["P < Q", "P > Q", "P = Q", "P = 2Q", "Hubungan P dan Q tidak dapat ditentukan"],
    answer: 1,
    explanation: "Luas = 8 × 6 = 48, keliling = 2 × (8 + 6) = 28, jadi P lebih besar dari Q.",
  },
  "perbandingan-baru-3": {
    id: "perbandingan-baru-3",
    section: "tiu",
    question:
      "Rata-rata nilai 4 siswa adalah 80. P adalah jumlah nilai keempat siswa itu dan Q adalah 320. Hubungan yang benar adalah ...",
    options: ["P > Q", "P < Q", "P = Q", "P = Q + 80", "Hubungan P dan Q tidak dapat ditentukan"],
    answer: 2,
    explanation: "Jumlah nilai = rata-rata × banyak siswa = 80 × 4 = 320, sama dengan Q.",
  },
  "serial-baru-1": {
    id: "serial-baru-1",
    section: "tiu",
    question:
      "Pola gambar berurutan: 1 lingkaran, 2 lingkaran, 4 lingkaran, 7 lingkaran, ... Gambar berikutnya memiliki ... lingkaran.",
    options: ["9", "10", "11", "12", "14"],
    answer: 2,
    explanation:
      "Selisihnya bertambah satu tiap langkah: +1, +2, +3, jadi berikutnya +4, yaitu 7 + 4 = 11 lingkaran.",
  },
  "analogi-baru-1": {
    id: "analogi-baru-1",
    section: "tiu",
    question:
      "Sebuah segitiga berubah menjadi tiga segitiga kecil yang sama persis. Dengan hubungan yang sama, sebuah persegi akan berubah menjadi ...",
    options: [
      "Dua persegi kecil",
      "Tiga persegi kecil yang sama persis",
      "Satu persegi yang lebih besar",
      "Empat segitiga kecil",
      "Satu lingkaran",
    ],
    answer: 1,
    explanation:
      "Hubungannya adalah satu gambar menjadi tiga gambar kecil yang sama bentuknya, jadi persegi menjadi tiga persegi kecil.",
  },
  "analogi-baru-2": {
    id: "analogi-baru-2",
    section: "tiu",
    question:
      "Gambar lingkaran hitam berubah menjadi lingkaran putih dengan ukuran yang sama. Dengan hubungan yang sama, gambar persegi hitam akan berubah menjadi ...",
    options: [
      "Persegi hitam yang lebih besar",
      "Lingkaran putih",
      "Persegi putih dengan ukuran yang sama",
      "Segitiga putih",
      "Persegi hitam dengan ukuran yang sama",
    ],
    answer: 2,
    explanation:
      "Yang berubah hanya warnanya dari hitam menjadi putih, bentuk dan ukurannya tetap, jadi persegi hitam menjadi persegi putih.",
  },
  "analogi-baru-3": {
    id: "analogi-baru-3",
    section: "tiu",
    question:
      "Sebuah anak panah menghadap ke atas, lalu berubah menghadap ke kanan. Dengan hubungan yang sama, anak panah yang menghadap ke bawah akan berubah menghadap ke ...",
    options: ["Atas", "Bawah", "Kiri", "Kanan", "Tetap ke bawah"],
    answer: 2,
    explanation:
      "Perubahannya adalah putaran 90 derajat searah jarum jam. Atas menjadi kanan, jadi bawah menjadi kiri.",
  },
};

function fresh(id: string): Question {
  const q = NEW_QUESTIONS[id];
  if (!q) throw new Error(`Soal baru tidak ditemukan: ${id}`);
  return q;
}

const TWK: Question[] = [
  // Nasionalisme
  ...pick(range("twk-sejarah", 1, 6)),
  // Integritas
  ...pick(range("twk-integritas", 1, 5)),
  // Bela negara
  ...pick(range("twk-bela-negara", 1, 5)),
  // Empat konsensus kebangsaan
  ...pick(["twk-pancasila-q6", "twk-pancasila-q8"]),
  ...pick(["twk-uud-1945-q2", "twk-uud-1945-q5"]),
  ...pick(["twk-nkri-q1", "twk-nkri-q2"]),
  ...pick(["twk-bhinneka-q2", "twk-bhinneka-q3"]),
  // Bahasa Indonesia
  ...pick(range("twk-bahasa-indonesia", 1, 6)),
];

const TIU: Question[] = [
  // Verbal — silogisme
  ...pick(["tiu-verbal-q8", "tiu-verbal-q9"]),
  fresh("silogisme-baru-1"),
  fresh("silogisme-baru-2"),
  // Verbal — penalaran induktif
  ...pick(range("tiu-penalaran-induktif", 1, 5)),
  // Verbal — analitis
  ...pick(range("tiu-analitis", 1, 5)),
  // Numerik — berhitung
  ...pick(["tiu-numerik-q7"]),
  // Numerik — deret angka
  ...pick(range("tiu-numerik", 1, 6)),
  // Numerik — perbandingan kuantitatif
  fresh("perbandingan-baru-1"),
  fresh("perbandingan-baru-2"),
  fresh("perbandingan-baru-3"),
  // Numerik — soal cerita
  ...pick(["tiu-numerik-q8", "tiu-numerik-q9"]),
  // Figural — serial
  ...pick(["tiu-figural-q3", "tiu-figural-q7"]),
  fresh("serial-baru-1"),
  // Figural — analogi
  fresh("analogi-baru-1"),
  fresh("analogi-baru-2"),
  fresh("analogi-baru-3"),
  // Figural — penalaran matriks
  ...pick(range("tiu-penalaran-matriks", 1, 3)),
];

const TKP: Question[] = [
  ...pick(range("tkp-pelayanan-publik", 1, 8)),
  ...pick(range("tkp-jejaring-kerja", 1, 7)),
  ...pick(range("tkp-sosial-budaya", 1, 7)),
  ...pick(range("tkp-teknologi-informasi", 1, 7)),
  ...pick(range("tkp-profesionalisme", 1, 8)),
  ...pick(range("tkp-anti-radikalisme", 1, 8)),
];

const counters: Record<string, number> = {};
export const TRYOUT_QUESTIONS_3: Question[] = [...TWK, ...TIU, ...TKP].map((q) => {
  counters[q.section] = (counters[q.section] ?? 0) + 1;
  const n = String(counters[q.section]).padStart(2, "0");
  return { ...q, id: `tryout3-${q.section}-${n}` };
});
