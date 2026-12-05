import type { Question, SkdSection } from "./types";
import { PASSING_GRADE } from "./types";
import { TRYOUT_QUESTIONS } from "./tryout-questions";
import { TRYOUT_QUESTIONS_2 } from "./tryout-questions-2";
import { TRYOUT_QUESTIONS_3 } from "./tryout-questions-3";

export interface TryoutConfig {
  id: "1" | "2" | "3";
  /** Judul lengkap di halaman intro tryout. */
  title: string;
  /** Label singkat untuk kartu pilihan. */
  shortTitle: string;
  /** Penjelasan singkat di kartu pilihan dan intro. */
  subtitle: string;
  /** Label level di kartu pilihan. */
  level: string;
  questions: Question[];
  /** Batas waktu dalam menit. */
  minutes: number;
  /** Kunci draf localStorage — dipisah per tryout supaya draf Tryout 1
   * tidak tertukar dengan draf Tryout 2. */
  draftKey: string;
}

/** Rentang soal per bagian, dihitung dari urutan soal (TWK, TIU, TKP). */
export interface SectionRange {
  key: SkdSection;
  label: string;
  color: string;
  start: number;
  end: number;
}

const SECTION_META: Record<SkdSection, { label: string; color: string }> = {
  twk: { label: "TWK", color: "bg-teal-700" },
  tiu: { label: "TIU", color: "bg-amber-800" },
  tkp: { label: "TKP", color: "bg-blue-700" },
};

export function sectionRanges(questions: Question[]): SectionRange[] {
  const ranges: SectionRange[] = [];
  questions.forEach((q, i) => {
    const last = ranges[ranges.length - 1];
    if (last && last.key === q.section) {
      last.end = i + 1;
    } else {
      ranges.push({ key: q.section, label: SECTION_META[q.section].label, color: SECTION_META[q.section].color, start: i, end: i + 1 });
    }
  });
  return ranges;
}

/** Jumlah soal penuh SKD per bagian (KepmenPANRB 674/2026: TWK 30, TIU 35, TKP 45). */
const FULL_COUNT: Record<SkdSection, number> = { twk: 30, tiu: 35, tkp: 45 };

/**
 * Passing grade untuk satu paket tryout. Bila jumlah soal per bagian sama
 * dengan SKD penuh, pakai passing grade resmi. Bila lebih sedikit (latihan
 * fokus seperti Tryout 3), targetnya proporsional dengan passing grade
 * resmi, dibulatkan ke atas. Bagian yang tidak ada soalnya bernilai 0.
 * Dipakai client (player) dan server (progress router) supaya konsisten.
 */
export function passingGradeFor(questions: Question[]): { twk: number; tiu: number; tkp: number } {
  const out = { twk: 0, tiu: 0, tkp: 0 };
  (Object.keys(FULL_COUNT) as SkdSection[]).forEach((key) => {
    const count = questions.filter((q) => q.section === key).length;
    if (count === 0) {
      out[key] = 0;
      return;
    }
    if (count === FULL_COUNT[key]) {
      out[key] = PASSING_GRADE[key];
      return;
    }
    out[key] = Math.ceil((PASSING_GRADE[key] / (FULL_COUNT[key] * 5)) * (count * 5));
  });
  return out;
}

export const TRYOUTS: Record<"1" | "2" | "3", TryoutConfig> = {
  "1": {
    id: "1",
    title: "Tryout SKD 1 — Dasar",
    shortTitle: "Tryout 1",
    subtitle:
      "Soal dasar SKD: TWK 30, TIU 35, TKP 45. Cocok untuk pemanasan dan mengukur kemampuan awalmu.",
    level: "Dasar",
    questions: TRYOUT_QUESTIONS,
    minutes: 100,
    draftKey: "belajar-cpns:tryout-draft-1",
  },
  "2": {
    id: "2",
    title: "Tryout SKD 2 — HOTS",
    shortTitle: "Tryout 2",
    subtitle:
      "Soal HOTS (Higher Order Thinking Skills) dari ebook latihan CPNS: analisis lebih dalam, pengecoh lebih rapat, hitungan multi-langkah. Lebih susah dari Tryout 1.",
    level: "HOTS · Lebih susah",
    questions: TRYOUT_QUESTIONS_2,
    minutes: 100,
    draftKey: "belajar-cpns:tryout-draft-2",
  },
  "3": {
    id: "3",
    title: "Tryout SKD 3 — Kisi-Kisi 2026",
    shortTitle: "Tryout 3",
    subtitle:
      "Paket penuh 110 soal sesuai kisi-kisi resmi KepmenPANRB 674/2026: TWK 30, TIU 35, TKP 45, mencakup semua subtopik kisi-kisi termasuk Integritas, Bela Negara, Penalaran Induktif, Analitis, dan Matriks.",
    level: "Kisi-Kisi 2026",
    questions: TRYOUT_QUESTIONS_3,
    minutes: 100,
    draftKey: "belajar-cpns:tryout-draft-3",
  },
};

export function getTryout(id: string): TryoutConfig | null {
  return id === "1" || id === "2" || id === "3" ? TRYOUTS[id] : null;
}
