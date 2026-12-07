"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { ArrowLeft, ArrowRight, Check, Flag, RotateCcw, Timer } from "lucide-react";
import type { SkbFormasi } from "@/lib/cpns/skb";
import { skbMaterialCounts } from "@/lib/cpns/skb";
import { useTRPC } from "@/trpc/client";
import { friendlyProgressError, useDashboardProgress } from "@/components/cpns/progress-hooks";

const LETTERS = ["A", "B", "C", "D", "E"];

// Draf latihan SKB yang sedang berjalan disimpan di perangkat ini saja
// (jawaban, tanda ragu, posisi, tenggat) supaya refresh tidak menghapus
// latihan 90 menit. Hasil akhir disimpan ke database lewat tRPC
// (skb_attempt) untuk user yang login, sama seperti tryout SKD.
type SkbDraft = {
  answers: Record<number, number>;
  flagged: Record<number, boolean>;
  index: number;
  endsAt: number;
  savedAt: number;
};

function readDraft(draftKey: string): SkbDraft | null {
  try {
    const raw = window.localStorage.getItem(draftKey);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as SkbDraft;
    if (!parsed || typeof parsed.endsAt !== "number" || parsed.endsAt <= Date.now()) {
      window.localStorage.removeItem(draftKey);
      return null;
    }
    return parsed;
  } catch {
    return null;
  }
}

function clearDraft(draftKey: string) {
  try {
    window.localStorage.removeItem(draftKey);
  } catch {
    // Draf hanya kenyamanan, latihan tetap jalan tanpanya.
  }
}

function formatTime(s: number): string {
  const m = Math.floor(s / 60);
  const sec = s % 60;
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
}

export function SkbPlayer({ formasi }: { formasi: SkbFormasi }) {
  const QUESTIONS = formasi.questions;
  const TOTAL = QUESTIONS.length;
  const TOTAL_SECONDS = formasi.minutes * 60;
  const counts = skbMaterialCounts(formasi);
  const materialLabel = (key: string) =>
    formasi.materials.find((m) => m.key === key)?.label ?? key;

  const [phase, setPhase] = useState<"intro" | "running" | "result">("intro");
  const [index, setIndex] = useState(0);
  const [answers, setAnswers] = useState<Record<number, number>>({});
  const [flagged, setFlagged] = useState<Record<number, boolean>>({});
  const [secondsLeft, setSecondsLeft] = useState(TOTAL_SECONDS);
  const [usedSeconds, setUsedSeconds] = useState(0);
  const [draft, setDraft] = useState<SkbDraft | null>(null);
  const [saveState, setSaveState] = useState<"idle" | "saving" | "saved" | "failed" | "guest">("idle");
  const { isLoggedIn } = useDashboardProgress();
  const trpc = useTRPC();
  const queryClient = useQueryClient();
  const historyQuery = useQuery(
    trpc.progress.getSkbHistory.queryOptions(
      { formasiSlug: formasi.slug },
      { enabled: isLoggedIn },
    ),
  );
  const saveMutation = useMutation(
    trpc.progress.saveSkbAttempt.mutationOptions({
      onSuccess: () => {
        setSaveState("saved");
        queryClient.invalidateQueries({
          queryKey: trpc.progress.getSkbHistory.queryKey({ formasiSlug: formasi.slug }),
        });
      },
      onError: () => setSaveState("failed"),
    }),
  );
  const endsAtRef = useRef(0);
  const submittedRef = useRef(false);
  const answersRef = useRef<Record<number, number>>({});
  const secondsLeftRef = useRef(TOTAL_SECONDS);

  useEffect(() => {
    answersRef.current = answers;
  }, [answers]);
  useEffect(() => {
    secondsLeftRef.current = secondsLeft;
  }, [secondsLeft]);
  useEffect(() => {
    setDraft(readDraft(formasi.draftKey));
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  useEffect(() => {
    if (phase !== "running" || !endsAtRef.current) return;
    try {
      const d: SkbDraft = { answers, flagged, index, endsAt: endsAtRef.current, savedAt: Date.now() };
      window.localStorage.setItem(formasi.draftKey, JSON.stringify(d));
    } catch {
      // Abaikan, draf hanya kenyamanan.
    }
  }, [phase, answers, flagged, index, formasi.draftKey]);

  function submit() {
    if (submittedRef.current) return;
    submittedRef.current = true;
    clearDraft(formasi.draftKey);
    setDraft(null);
    const durationSeconds = TOTAL_SECONDS - secondsLeftRef.current;
    setUsedSeconds(durationSeconds);
    setPhase("result");
    if (!isLoggedIn) {
      setSaveState("guest");
      return;
    }
    setSaveState("saving");
    saveMutation.mutate({
      formasiSlug: formasi.slug,
      durationSeconds,
      answers: Object.entries(answersRef.current).map(([index, chosen]) => ({
        index: Number(index),
        chosen,
      })),
    });
  }

  function retrySave() {
    setSaveState("saving");
    saveMutation.mutate({
      formasiSlug: formasi.slug,
      durationSeconds: usedSeconds,
      answers: Object.entries(answers).map(([index, chosen]) => ({
        index: Number(index),
        chosen,
      })),
    });
  }

  useEffect(() => {
    if (phase !== "running") return;
    const timer = setInterval(() => {
      setSecondsLeft((s) => {
        if (s <= 1) {
          clearInterval(timer);
          setTimeout(() => submit(), 0);
          return 0;
        }
        return s - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [phase]);

  function start() {
    submittedRef.current = false;
    setAnswers({});
    setFlagged({});
    setIndex(0);
    setSecondsLeft(TOTAL_SECONDS);
    setSaveState("idle");
    clearDraft(formasi.draftKey);
    setDraft(null);
    endsAtRef.current = Date.now() + TOTAL_SECONDS * 1000;
    setPhase("running");
  }

  function resumeDraft(d: SkbDraft) {
    submittedRef.current = false;
    setAnswers(d.answers ?? {});
    setFlagged(d.flagged ?? {});
    setIndex(Math.min(Math.max(0, d.index ?? 0), TOTAL - 1));
    setSecondsLeft(Math.max(1, Math.ceil((d.endsAt - Date.now()) / 1000)));
    endsAtRef.current = d.endsAt;
    setPhase("running");
  }

  const answeredCount = Object.keys(answers).length;
  const flaggedCount = Object.values(flagged).filter(Boolean).length;

  if (phase === "intro") {
    const draftAnswered = draft ? Object.keys(draft.answers ?? {}).length : 0;
    const draftSecondsLeft = draft ? Math.max(0, Math.ceil((draft.endsAt - Date.now()) / 1000)) : 0;
    return (
      <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
        <Link href="/skb" className="text-sm font-semibold text-teal-700 hover:underline">
          ← Pilih formasi SKB lain
        </Link>
        {draft ? (
          <div className="mt-4 mb-6 rounded-lg border border-amber-200 bg-amber-50 p-6">
            <p className="font-bold text-ink">Kamu punya latihan SKB yang belum selesai</p>
            <p className="mt-1 text-sm leading-relaxed text-muted-text">
              Terakhir disimpan {new Date(draft.savedAt).toLocaleString("id-ID")}, sudah dijawab{" "}
              {draftAnswered} dari {TOTAL} soal, sisa waktu {formatTime(draftSecondsLeft)}.
            </p>
            <div className="mt-4 flex flex-wrap gap-3">
              <button
                type="button"
                onClick={() => resumeDraft(draft)}
                className="inline-flex min-h-11 items-center gap-2 rounded-md bg-brand px-6 py-2.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-deep"
              >
                <Timer className="h-4 w-4" aria-hidden="true" /> Lanjutkan · {formatTime(draftSecondsLeft)}
              </button>
              <button
                type="button"
                onClick={() => {
                  clearDraft(formasi.draftKey);
                  setDraft(null);
                }}
                className="inline-flex min-h-11 items-center rounded-md border border-ink/15 bg-white px-5 py-2.5 text-sm font-semibold text-ink transition hover:bg-paper"
              >
                Hapus draf
              </button>
            </div>
          </div>
        ) : null}
        <div className="mt-4 rounded-lg border border-ink/10 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-[0.2em] text-teal-700 uppercase">Latihan SKB CAT</p>
          <h1 className="font-display mt-2 text-3xl font-extrabold text-ink">{formasi.title}</h1>
          <p className="mt-3 leading-relaxed text-muted-text">{formasi.subtitle}</p>
          <div className="mt-6 grid gap-3 sm:grid-cols-2">
            {counts.map(({ material, count }) => (
              <div key={material.key} className="rounded-md bg-brand-soft p-4">
                <p className="font-bold text-teal-800">
                  {material.label} · {count} soal
                </p>
                <p className="mt-1 text-sm text-teal-900/70">{material.desc}</p>
              </div>
            ))}
          </div>
          <ul className="mt-6 space-y-2 text-sm text-muted-text">
            <li>· Timer {formasi.minutes} menit berjalan mundur, latihan otomatis terkumpul saat waktu habis.</li>
            <li>· Benar bernilai 5 poin, salah atau kosong 0. Skor tertinggi {TOTAL * 5}.</li>
            <li>· Kamu bisa lompat ke soal mana pun lewat grid nomor dan menandai soal yang ragu-ragu.</li>
            <li>· Setelah selesai, skor tiap materi dan pembahasan semua soal tampil di halaman hasil.</li>
            <li>· Jawaban tersimpan otomatis di perangkat ini selama latihan. Hasil akhir tersimpan ke akunmu bila login.</li>
          </ul>
          <button
            type="button"
            onClick={start}
            className="mt-8 inline-flex min-h-11 items-center gap-2 rounded-md bg-brand px-8 py-3.5 text-sm font-semibold text-white shadow-soft transition hover:bg-brand-deep"
          >
            <Timer className="h-4 w-4" aria-hidden="true" /> Mulai Latihan SKB · {formasi.minutes} Menit
          </button>
          <p className="mt-4 text-xs leading-relaxed text-muted-text">{formasi.reference}</p>
          <p className="mt-1 text-xs text-muted-text">
            Soal latihan dibuat sendiri untuk belajar, bukan soal resmi BKN. SKB tidak memakai
            passing grade, hasil akhir ditentukan peringkat nilai.
          </p>
        </div>
        {isLoggedIn && historyQuery.data && historyQuery.data.length > 0 ? (
          <div className="mt-6 rounded-lg border border-ink/10 bg-white p-6">
            <h2 className="font-bold text-ink">Riwayat latihan SKB-mu</h2>
            <p className="mt-1 text-sm text-muted-text">
              Klik salah satu untuk melihat lagi jawaban dan pembahasannya, tanpa bisa mengubah
              jawaban.
            </p>
            <ul className="mt-3 space-y-2 text-sm">
              {[...historyQuery.data].reverse().map((h) => (
                <li key={h.id}>
                  <button
                    type="button"
                    onClick={() => {
                      setAnswers(
                        Object.fromEntries(h.answers.map((a) => [a.index, a.chosen])),
                      );
                      setUsedSeconds(h.durationSeconds);
                      setSaveState("idle");
                      setPhase("result");
                    }}
                    className="flex min-h-11 w-full flex-wrap items-center justify-between gap-2 rounded-md bg-paper px-4 py-3 text-left transition hover:bg-brand-soft"
                  >
                    <span className="text-muted-text">
                      {new Date(h.date).toLocaleString("id-ID")} · Benar {h.correct}/
                      {h.totalQuestions}
                    </span>
                    <span className="font-bold text-ink">Skor {h.score}</span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
        ) : null}
      </div>
    );
  }

  if (phase === "result") {
    const correct = QUESTIONS.filter((q, i) => answers[i] === q.answer).length;
    const score = correct * 5;
    return (
      <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6">
        <div className="rounded-lg bg-ink p-8 text-center text-white">
          <p className="text-xs font-semibold tracking-[0.2em] text-white/60 uppercase">
            Hasil latihan SKB · {formasi.title}
          </p>
          <h1 className="font-display mt-3 text-4xl font-extrabold">
            Skor {score} <span className="text-xl font-bold text-white/60">dari {TOTAL * 5}</span>
          </h1>
          <p className="mt-2 text-white/80">
            Benar {correct} dari {TOTAL} soal · Waktu dipakai {Math.floor(usedSeconds / 60)} menit{" "}
            {usedSeconds % 60} detik
          </p>
          <p className="mt-1 text-sm text-white/60">
            SKB tidak memakai passing grade. Angka ini untuk mengukur kesiapanmu, bukan penentu lolos.
          </p>
        </div>
        <div className="mt-4 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {counts.map(({ material, count }) => {
            const right = QUESTIONS.filter(
              (q, i) => q.material === material.key && answers[i] === q.answer,
            ).length;
            const pct = count === 0 ? 0 : Math.round((right / count) * 100);
            return (
              <div key={material.key} className="rounded-lg border border-ink/10 bg-white p-5">
                <p className="text-sm font-bold text-teal-800">{material.label}</p>
                <p className="font-mono mt-1 text-2xl font-bold text-ink">
                  {right}/{count}
                </p>
                <div
                  className="mt-2 h-2 overflow-hidden rounded-full bg-ink/10"
                  role="img"
                  aria-label={`${material.label}: ${right} benar dari ${count} soal, ${pct} persen`}
                >
                  <div className="h-full bg-brand" style={{ width: `${pct}%` }} />
                </div>
                <p className="mt-1 text-xs text-muted-text">{pct}% benar</p>
              </div>
            );
          })}
        </div>
        <div className="mt-6 flex flex-wrap justify-center gap-3">
          <button
            type="button"
            onClick={start}
            className="inline-flex min-h-11 items-center gap-2 rounded-md bg-ink px-6 py-3 text-sm font-semibold text-white"
          >
            <RotateCcw className="h-4 w-4" aria-hidden="true" /> Ulangi Latihan
          </button>
          <Link
            href="/skb"
            className="inline-flex min-h-11 items-center rounded-md border border-ink/15 bg-white px-6 py-3 text-sm font-semibold text-ink"
          >
            Formasi SKB lain
          </Link>
        </div>
        {saveState === "guest" ? (
          <p className="mt-6 rounded-md bg-amber-50 p-4 text-sm leading-relaxed text-amber-900">
            Login untuk menyimpan hasil SKB ini ke akunmu. Tanpa login, hasil hanya tampil di
            halaman ini.{" "}
            <Link href="/login" className="font-bold underline">
              Login sekarang
            </Link>
          </p>
        ) : saveState === "saving" ? (
          <p className="mt-6 text-center text-sm text-muted-text">Menyimpan hasil SKB ke akunmu…</p>
        ) : saveState === "saved" ? (
          <p className="mt-6 text-center text-sm font-medium text-success">
            Hasil SKB tersimpan di akunmu.
          </p>
        ) : saveState === "failed" ? (
          <p className="mt-6 rounded-md bg-danger-soft p-4 text-sm leading-relaxed text-danger">
            {friendlyProgressError(saveMutation.error)} Hasilmu tetap terlihat di halaman ini,
            tapi belum tercatat.{" "}
            <button type="button" onClick={retrySave} className="font-bold underline">
              Coba simpan lagi
            </button>
          </p>
        ) : null}
        <h2 className="mt-10 text-xl font-bold text-ink">Pembahasan semua soal</h2>
        <ol className="mt-4 space-y-3">
          {QUESTIONS.map((q, i) => {
            const chosen = answers[i];
            const ok = chosen === q.answer;
            return (
              <li key={q.id} className="rounded-md border border-ink/10 bg-white p-5 text-sm">
                <p className="font-semibold text-ink">
                  {i + 1}. [{materialLabel(q.material)} · {q.topic}] {q.question}{" "}
                  <span className={ok ? "text-success" : "text-danger"}>
                    {chosen === undefined
                      ? "(Tidak dijawab)"
                      : ok
                        ? "(Benar)"
                        : `(Jawabanmu ${LETTERS[chosen]})`}
                  </span>
                </p>
                <p className="mt-1 text-muted-text">
                  Jawaban benar: {LETTERS[q.answer]}. {q.options[q.answer]}
                </p>
                <p className="mt-1 text-muted-text">{q.explanation}</p>
              </li>
            );
          })}
        </ol>
      </div>
    );
  }

  const q = QUESTIONS[index];
  const picked = answers[index];
  const isFlagged = flagged[index] ?? false;
  const lowTime = secondsLeft <= 300;
  const ranges = counts
    .map(({ material, count }) => ({ material, count }))
    .reduce<{ material: (typeof counts)[number]["material"]; start: number; end: number }[]>(
      (acc, { material, count }) => {
        const start = acc.length === 0 ? 0 : acc[acc.length - 1].end;
        acc.push({ material, start, end: start + count });
        return acc;
      },
      [],
    );

  return (
    <div className="min-h-screen bg-paper">
      <div className="sticky top-16 z-30 bg-ink text-white shadow">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3 sm:px-6">
          <div className="flex items-center gap-2">
            <span className="rounded-full bg-brand px-2.5 py-1 text-xs font-bold text-white">
              {materialLabel(q.material)}
            </span>
            <span className="font-mono text-sm font-semibold">
              Soal {index + 1} dari {TOTAL}
            </span>
            <span className="hidden text-sm text-white/70 sm:inline">
              · Dijawab {answeredCount} · Ragu-ragu {flaggedCount}
            </span>
          </div>
          <div
            className={`flex items-center gap-1.5 rounded-full px-3 py-1 font-mono text-sm font-bold ${lowTime ? "bg-danger" : "bg-white/15"}`}
            aria-label={`Sisa waktu ${formatTime(secondsLeft)}`}
          >
            <Timer className="h-4 w-4" aria-hidden="true" /> {formatTime(secondsLeft)}
          </div>
        </div>
        <div className="h-1.5 bg-white/10">
          <div className="h-full bg-brand transition-all" style={{ width: `${(answeredCount / TOTAL) * 100}%` }} />
        </div>
      </div>

      <div className="mx-auto grid max-w-6xl gap-6 px-4 py-6 sm:px-6 lg:grid-cols-[1fr_280px]">
        <div className="rounded-lg border border-ink/10 bg-white p-6 sm:p-8">
          <p className="text-xs font-semibold tracking-wider text-muted-text uppercase">
            {materialLabel(q.material)} · {q.topic}
          </p>
          <p className="mt-3 text-base leading-relaxed font-medium text-ink sm:text-lg">{q.question}</p>
          <div className="mt-6 space-y-3">
            {q.options.map((opt, oi) => {
              const isPicked = picked === oi;
              return (
                <button
                  key={oi}
                  type="button"
                  aria-pressed={isPicked}
                  onClick={() => setAnswers((a) => ({ ...a, [index]: oi }))}
                  className={`flex min-h-11 w-full items-start gap-3 rounded-md border-2 p-4 text-left transition ${
                    isPicked ? "border-brand bg-brand-soft" : "border-ink/10 bg-white hover:border-brand"
                  }`}
                >
                  <span
                    className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full border-2 text-sm font-bold ${isPicked ? "border-brand bg-brand text-white" : "border-ink/15 bg-white text-muted-text"}`}
                  >
                    {isPicked ? <Check className="h-4 w-4" aria-hidden="true" /> : LETTERS[oi]}
                  </span>
                  <span className="text-sm leading-relaxed text-ink sm:text-base">{opt}</span>
                </button>
              );
            })}
          </div>
          <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
            <div className="flex flex-wrap gap-2">
              <button
                type="button"
                onClick={() => setIndex((i) => Math.max(0, i - 1))}
                disabled={index === 0}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md border border-ink/15 px-4 py-2 text-sm font-semibold text-ink disabled:opacity-40"
              >
                <ArrowLeft className="h-4 w-4" aria-hidden="true" /> Sebelumnya
              </button>
              <button
                type="button"
                aria-pressed={isFlagged}
                onClick={() => setFlagged((f) => ({ ...f, [index]: !isFlagged }))}
                className={`inline-flex min-h-11 items-center gap-1.5 rounded-md border px-4 py-2 text-sm font-semibold ${isFlagged ? "border-amber-400 bg-amber-50 text-amber-800" : "border-ink/15 text-ink"}`}
              >
                <Flag className="h-4 w-4" aria-hidden="true" /> {isFlagged ? "Ragu-ragu" : "Tandai ragu"}
              </button>
            </div>
            {index < TOTAL - 1 ? (
              <button
                type="button"
                onClick={() => setIndex((i) => Math.min(TOTAL - 1, i + 1))}
                className="inline-flex min-h-11 items-center gap-1.5 rounded-md bg-brand px-5 py-2 text-sm font-semibold text-white"
              >
                Selanjutnya <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </button>
            ) : (
              <button
                type="button"
                onClick={() => {
                  if (answeredCount < TOTAL) {
                    const firstUnanswered = QUESTIONS.findIndex((_, i) => answers[i] === undefined);
                    if (firstUnanswered >= 0) setIndex(firstUnanswered);
                    return;
                  }
                  submit();
                }}
                className="inline-flex min-h-11 items-center rounded-md bg-brand px-5 py-2 text-sm font-semibold text-white"
              >
                {answeredCount < TOTAL
                  ? `Selesai · masih ${TOTAL - answeredCount} belum dijawab`
                  : "Selesai & Lihat Hasil"}
              </button>
            )}
          </div>
        </div>

        <aside className="rounded-lg border border-ink/10 bg-white p-5 lg:sticky lg:top-32 lg:self-start">
          <h2 className="text-sm font-bold text-ink">Navigasi Soal</h2>
          <div className="mt-3 space-y-4">
            {ranges.map(({ material, start, end }) => (
              <div key={material.key}>
                <p className="mb-1.5 text-xs font-bold text-muted-text">
                  {material.label} · Soal {start + 1}–{end}
                </p>
                <div className="grid grid-cols-5 gap-1.5">
                  {Array.from({ length: end - start }, (_, k) => {
                    const i = start + k;
                    const answeredQ = answers[i] !== undefined;
                    const active = i === index;
                    const fl = flagged[i];
                    return (
                      <button
                        key={i}
                        type="button"
                        aria-label={`Ke soal ${i + 1}`}
                        aria-current={active ? "true" : undefined}
                        onClick={() => setIndex(i)}
                        className={`flex h-11 items-center justify-center rounded-lg font-mono text-xs font-bold transition ${
                          active
                            ? "bg-brand text-white"
                            : fl
                              ? "bg-amber-100 text-amber-800"
                              : answeredQ
                                ? "bg-success-soft text-success"
                                : "bg-ink/5 text-muted-text hover:bg-ink/10"
                        }`}
                      >
                        {i + 1}
                      </button>
                    );
                  })}
                </div>
              </div>
            ))}
          </div>
          <div className="mt-4 flex flex-wrap gap-3 text-xs text-muted-text">
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-success-soft" aria-hidden="true" /> Dijawab
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-amber-100" aria-hidden="true" /> Ragu-ragu
            </span>
            <span className="flex items-center gap-1.5">
              <span className="h-3 w-3 rounded bg-brand" aria-hidden="true" /> Aktif
            </span>
          </div>
        </aside>
      </div>
    </div>
  );
}
