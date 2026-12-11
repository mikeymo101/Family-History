import { notFound } from "next/navigation";
import { PedigreeChart } from "@/components/PedigreeChart";
import { people, person } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return people.map((p) => ({ n: String(p.n) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  return { title: `Tree: ${person(Number(n))?.name ?? "Unknown"}` };
}

export default async function TreePage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const num = Number(n);
  if (!person(num)) notFound();
  return (
    <>
      <h1 className="mb-3 text-2xl font-bold">{person(num)?.name}&apos;s ancestors</h1>
      <PedigreeChart n={num} />
    </>
  );
}
