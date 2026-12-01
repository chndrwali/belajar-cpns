export type SkdSection = "twk" | "tiu" | "tkp";

export interface Material {
  slug: string;
  section: SkdSection;
  sectionName: string;
  title: string;
  short: string;
  estimatedMinutes: number;
  keyPoints: string[];
  example: string;
  exampleAnswer: string;
}

/** Satu bagian materi bacaan — pola yang sama seperti Belajar Islam. */
export interface MaterialSection {
  heading: string;
  /** 2–3 paragraf prosa per bagian. */
  body: string[];
}

/** Materi bacaan panjang per materi (ditulis sendiri, bukan salinan ebook). */
export interface MaterialReading {
  sections: MaterialSection[];
  /** Rujukan yang dipakai — pasal, kitab, atau sumber resmi (tanpa nomor yang dikarang). */
  sources: string[];
}

export interface YoutubeChannel {
  name: string;
  handle?: string;
  specialty: string;
  forWhom: string;
  topics: SkdSection[];
  searchUrl: string;
}

export interface EbookReference {
  title: string;
  desc: string;
  /** Daftar isi di dalam folder/koleksi. */
  items: string[];
  url: string;
}

export interface Question {
  id: string;
  section: SkdSection;
  question: string;
  options: string[];
  answer: number; // index of correct option (0-4); for TKP this is the 5-point option
  explanation: string;
  /** TKP only: points per option, index 0..4. If absent, correct option = 5 pts, others 0. */
  points?: number[];
}

export interface ChecklistItem {
  id: string;
  title: string;
  detail: string;
  category: "Identitas" | "Pendidikan" | "Foto & Dokumen" | "Pernyataan";
}

/** Satu hasil tryout SKD — bentuk yang dikembalikan tRPC progress.getDashboard. */
export interface TryoutResult {
  /** id baris tryout_attempt — dipakai untuk membuka halaman review jawaban. */
  id: string;
  /** Tryout yang dikerjakan: "1" (Dasar), "2" (HOTS), atau "3" (Kisi-Kisi 2026). */
  tryoutId: "1" | "2" | "3";
  date: string; // ISO string
  twk: number;
  tiu: number;
  tkp: number;
  total: number;
  passed: boolean;
  durationSeconds: number;
}

export const PASSING_GRADE = { twk: 65, tiu: 80, tkp: 166 } as const;
export const TRYOUT_TOTAL = 110;
export const TRYOUT_MINUTES = 100;

/** Score a TWK/TIU question: 5 if correct, else 0. */
export function scoreKnowledge(q: Question, chosen: number): number {
  return chosen === q.answer ? 5 : 0;
}

/** Score a TKP question: points[chosen] (1-5). */
export function scoreTkp(q: Question, chosen: number): number {
  if (q.points) return q.points[chosen] ?? 0;
  return chosen === q.answer ? 5 : 0;
}

export function ytSearch(query: string): string {
  return `https://www.youtube.com/results?search_query=${encodeURIComponent(query)}`;
}
