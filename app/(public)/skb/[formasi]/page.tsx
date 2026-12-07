import { notFound } from "next/navigation";
import { SkbPlayer } from "@/components/cpns/skb-player";
import { getSkbFormasi } from "@/lib/cpns/skb";

export async function generateMetadata({ params }: { params: Promise<{ formasi: string }> }) {
  const { formasi } = await params;
  const f = getSkbFormasi(formasi);
  return { title: f ? `SKB ${f.title} · Belajar CPNS` : "Latihan SKB · Belajar CPNS" };
}

export default async function SkbFormasiPage({ params }: { params: Promise<{ formasi: string }> }) {
  const { formasi } = await params;
  const f = getSkbFormasi(formasi);
  if (!f) notFound();
  return <SkbPlayer formasi={f} />;
}
