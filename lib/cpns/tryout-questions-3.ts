import type { Question } from "./types";
import { QUIZ_QUESTIONS } from "./quiz-questions";

/** 25 soal Tryout 3 — Kisi-Kisi 2026 (TWK 10 + TIU 15). Satu sumber dengan kuis per bab: soal-soal ini adalah soal kuis 5 materi baru, disusun ulang jadi satu paket tryout campuran. */
const ORDER = ["twk-integritas", "twk-bela-negara", "tiu-penalaran-induktif", "tiu-analitis", "tiu-penalaran-matriks"] as const;

const counters: Record<string, number> = {};
export const TRYOUT_QUESTIONS_3: Question[] = ORDER.flatMap((slug) =>
  QUIZ_QUESTIONS.filter((q) => q.id.startsWith(`${slug}-q`)).map((q) => {
    counters[q.section] = (counters[q.section] ?? 0) + 1;
    const n = String(counters[q.section]).padStart(2, "0");
    return { ...q, id: `tryout3-${q.section}-${n}` };
  }),
);
