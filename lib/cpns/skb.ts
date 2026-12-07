import { PRANATA_KOMPUTER_QUESTIONS } from "./skb-pranata-komputer";

/** Satu soal latihan SKB CAT. Soal dibuat sendiri, bukan soal resmi BKN. */
export interface SkbQuestion {
  id: string;
  /** Kunci materi pada formasi ini, mis. "it-enterprise". */
  material: string;
  /** Subtopik singkat, mis. "SPBE" atau "Normalisasi". */
  topic: string;
  question: string;
  options: string[];
  answer: number; // index opsi benar (0-4)
  explanation: string;
}

export interface SkbMaterial {
  key: string;
  label: string;
  desc: string;
}

/**
 * Satu formasi SKB. Formasi baru cukup ditambah sebagai entri baru di
 * SKB_FORMASI dengan berkas soalnya sendiri, halaman dan player sama.
 */
export interface SkbFormasi {
  slug: string;
  title: string;
  subtitle: string;
  /** Acuan kisi-kisi yang dipakai menyusun soal. */
  reference: string;
  materials: SkbMaterial[];
  questions: SkbQuestion[];
  /** Batas waktu menit. SKB CAT: 100 soal dalam 90 menit. */
  minutes: number;
  draftKey: string;
}

export const SKB_FORMASI: SkbFormasi[] = [
  {
    slug: "pranata-komputer-ahli-pertama",
    title: "Pranata Komputer Ahli Pertama",
    subtitle:
      "Latihan SKB CAT untuk jabatan fungsional Pranata Komputer kategori keahlian. Seratus soal dalam 90 menit, sama seperti format SKB CAT BKN.",
    reference:
      "Materi pokok mengikuti Surat MenPANRB B/5457/M.SM.01.00/2024, acuan resmi terakhir yang terbit. Materi SKB 2026 disusun instansi pembina dan bisa berbeda, cek pengumuman resmi instansi yang kamu lamar.",
    materials: [
      {
        key: "it-enterprise",
        label: "IT Enterprise",
        desc: "Arsitektur enterprise, SPBE, Satu Data Indonesia, tata kelola dan strategi TI.",
      },
      {
        key: "manajemen-layanan-ti",
        label: "Manajemen Layanan TI",
        desc: "ITIL, insiden, masalah, perubahan, SLA, dan katalog layanan.",
      },
      {
        key: "pengelolaan-data",
        label: "Pengelolaan Data",
        desc: "Basis data, normalisasi, SQL, transaksi, data warehouse, dan kualitas data.",
      },
      {
        key: "manajemen-risiko-ti",
        label: "Manajemen Risiko TI",
        desc: "Analisis risiko, keamanan informasi, pemulihan bencana, dan audit TI.",
      },
      {
        key: "infrastruktur-ti",
        label: "Infrastruktur TI",
        desc: "Jaringan, subnetting, DNS, virtualisasi, cloud, dan data center.",
      },
      {
        key: "sistem-informasi-multimedia",
        label: "Sistem Informasi dan Multimedia",
        desc: "SDLC, UML, pengujian, algoritma, API, SIG, dan format multimedia.",
      },
    ],
    questions: PRANATA_KOMPUTER_QUESTIONS,
    minutes: 90,
    draftKey: "belajar-cpns:skb-draft-pranata-komputer-ahli-pertama",
  },
];

export function getSkbFormasi(slug: string): SkbFormasi | null {
  return SKB_FORMASI.find((f) => f.slug === slug) ?? null;
}

/** Jumlah soal per materi, dihitung dari data soal. */
export function skbMaterialCounts(formasi: SkbFormasi): { material: SkbMaterial; count: number }[] {
  return formasi.materials.map((material) => ({
    material,
    count: formasi.questions.filter((q) => q.material === material.key).length,
  }));
}
