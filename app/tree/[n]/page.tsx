import { notFound } from "next/navigation";
import { Pedigree } from "@/components/Pedigree";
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
      <p className="mb-3 font-sans text-sm text-muted">Tap a name to move up the tree.</p>
      <Pedigree n={num} />
    </>
  );
}
