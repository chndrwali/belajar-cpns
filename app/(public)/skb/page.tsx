import Link from "next/link";
import { Timer } from "lucide-react";
import { SKB_FORMASI, skbMaterialCounts } from "@/lib/cpns/skb";
import { Reveal, Stagger, StaggerItem } from "@/components/cpns/animate";

export const metadata = { title: "Latihan SKB per Formasi · Belajar CPNS" };

export default function SkbSelectPage() {
  return (
    <div className="mx-auto max-w-3xl px-4 py-10 sm:px-6">
      <Reveal>
        <p className="text-xs font-semibold tracking-[0.2em] text-teal-700 uppercase">
          Seleksi Kompetensi Bidang
        </p>
        <h1 className="mt-2 text-3xl font-bold text-ink">Latihan SKB per Formasi</h1>
        <p className="mt-3 leading-relaxed text-muted-text">
          SKB CAT berisi 100 soal dalam 90 menit, materinya mengikuti jabatan yang kamu lamar.
          Pilih formasimu di bawah ini. Formasi lain menyusul, untuk sekarang baru Pranata
          Komputer Ahli Pertama.
        </p>
      </Reveal>
      <Stagger className="mt-8 grid gap-4">
        {SKB_FORMASI.map((f) => (
          <StaggerItem key={f.slug} className="h-full">
            <Link
              href={`/skb/${f.slug}`}
              className="group flex h-full flex-col rounded-lg border border-ink/10 bg-white p-6 transition hover:border-teal-600 hover:shadow-soft"
            >
              <h2 className="text-xl font-bold text-ink group-hover:text-teal-800">{f.title}</h2>
              <p className="mt-2 text-sm leading-relaxed text-muted-text">{f.subtitle}</p>
              <ul className="mt-4 space-y-1 text-sm text-muted-text">
                {skbMaterialCounts(f).map(({ material, count }) => (
                  <li key={material.key}>
                    {material.label} · {count} soal
                  </li>
                ))}
              </ul>
              <p className="mt-5 inline-flex min-h-11 items-center gap-2 self-start rounded-md bg-brand px-5 py-2.5 text-sm font-semibold text-white shadow-soft transition group-hover:bg-brand-deep">
                <Timer className="h-4 w-4" aria-hidden="true" /> Mulai · {f.questions.length} Soal ·{" "}
                {f.minutes} Menit
              </p>
            </Link>
          </StaggerItem>
        ))}
      </Stagger>
      <p className="mt-6 text-xs leading-relaxed text-muted-text">
        Materi pokok mengikuti Surat MenPANRB B/5457/M.SM.01.00/2024, acuan resmi terakhir yang
        terbit. Soal latihan dibuat sendiri, bukan soal resmi BKN. Hasil latihan tersimpan ke
        akunmu bila login.
      </p>
    </div>
  );
}
