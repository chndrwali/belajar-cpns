-- Tabel riwayat latihan SKB per formasi (halaman /skb), pola sama
-- seperti tryout_attempt: skor, jawaban, dan benar per materi.
CREATE TABLE "skb_attempt" (
    "id" TEXT NOT NULL,
    "userId" TEXT NOT NULL,
    "formasiSlug" TEXT NOT NULL,
    "correct" INTEGER NOT NULL,
    "totalQuestions" INTEGER NOT NULL,
    "score" INTEGER NOT NULL,
    "durationSeconds" INTEGER NOT NULL,
    "answers" JSONB,
    "materialScores" JSONB,
    "createdAt" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "skb_attempt_pkey" PRIMARY KEY ("id")
);

CREATE INDEX "skb_attempt_userId_idx" ON "skb_attempt"("userId");

ALTER TABLE "skb_attempt" ADD CONSTRAINT "skb_attempt_userId_fkey" FOREIGN KEY ("userId") REFERENCES "user"("id") ON DELETE CASCADE ON UPDATE CASCADE;
