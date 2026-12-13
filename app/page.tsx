import Link from "next/link";
import { PedigreeChart } from "@/components/PedigreeChart";
import { lines, people, person, relativesOf } from "@/lib/data";

export default function Home() {
  const ancestors = people.filter((p) => !p.living);
  const frank = person(8);
  const arrival = frank?.images.find((i) => i.kind === "Arrival");
  const oldest = Math.min(
    ...ancestors.map((p) => Number(p.born.match(/\d{4}/)?.[0] ?? 9999)),
  );

  return (
    <div className="space-y-8">
      <section>
        <h1 className="text-3xl font-bold">The Amedeo family</h1>
        <p className="mt-1 text-muted">
          {ancestors.length} ancestors across four lines, back to {oldest}. Every name has a page with what we know and how sure we are.
        </p>
      </section>

      {frank && arrival && (
        <Link href="/person/8" className="block overflow-hidden rounded-xl border border-rule bg-card hover:border-accent">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src={arrival.src} alt="Frank Amedeo's 1912 arrival record" width={arrival.w} height={arrival.h} className="h-44 w-full object-cover object-top" />
          <div className="px-4 py-3">
            <div className="font-sans text-xs uppercase tracking-wide text-muted">Featured record</div>
            <div className="text-lg font-bold">Frank Amedeo arrives in New York, 1912</div>
            <div className="font-sans text-sm text-accent">See Frank&apos;s page and the ship list →</div>
          </div>
        </Link>
      )}

      <Link href="/story/amedeo" className="block rounded-xl border-2 border-accent bg-card px-4 py-3 hover:bg-bg">
        <div className="font-sans text-xs uppercase tracking-wide text-muted">New · read it like a book</div>
        <div className="text-lg font-bold">The Amedeos: from Misilmeri to Des Plaines</div>
        <div className="font-sans text-sm text-accent">Eight short chapters, with the records beside the story →</div>
      </Link>

      <section>
        <h2 className="mb-2 text-xl font-bold">Family tree</h2>
        <div className="mb-3 flex flex-wrap gap-2 font-sans text-sm">
          {relativesOf(1).map((r) => (
            <span key={r.name} className="rounded-full border border-rule bg-card px-3 py-1">
              <span className="font-semibold">{r.name}</span> <span className="text-muted">({r.relation})</span>
            </span>
          ))}
        </div>
        <PedigreeChart n={1} focusLabel="Mike" />
      </section>

      <section>
        <h2 className="mb-2 text-xl font-bold">The four lines</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {lines.map((l) => (
            <Link key={l.key} href={`/stories/${l.key}`} className="rounded-lg border border-rule bg-card px-3 py-2 hover:border-accent">
              <div className="font-semibold">{l.title}</div>
              <div className="font-sans text-sm text-muted">{l.sub}</div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
