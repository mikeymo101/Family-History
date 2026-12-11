import Link from "next/link";
import { notFound } from "next/navigation";
import { BadgePill, PersonRow } from "@/components/ui";
import { BADGE_HELP, child, father, lineOf, mother, people, person, relativeYears, relativesOf, spouse, years } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return people.filter((p) => !p.living).map((p) => ({ n: String(p.n) }));
}

export async function generateMetadata({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  return { title: person(Number(n))?.name ?? "Unknown" };
}

export default async function PersonPage({ params }: { params: Promise<{ n: string }> }) {
  const { n } = await params;
  const p = person(Number(n));
  if (!p || p.living) notFound();

  const family = [
    { label: "Father", who: father(p.n) },
    { label: "Mother", who: mother(p.n) },
    { label: "Spouse", who: spouse(p.n) },
    { label: "Child (our line)", who: child(p.n) },
  ];
  const line = lineOf(p.line);
  const fsUrl = p.fsid ? `https://www.familysearch.org/tree/person/details/${p.fsid}` : "";

  return (
    <article className="space-y-6">
      <header>
        <div className="font-sans text-xs uppercase tracking-wide text-muted">
          {p.gen} · {p.relation}
        </div>
        <h1 className="mt-1 text-3xl font-bold leading-tight">{p.name}</h1>
        <div className="mt-2 flex flex-wrap items-center gap-2 font-sans text-sm">
          {years(p) && <span className="text-base">{years(p)}</span>}
          <BadgePill badge={p.badge} />
          <span className="text-muted">{BADGE_HELP[p.badge]}</span>
        </div>
        {line && (
          <div className="mt-2 font-sans text-sm">
            <Link href={`/stories/${line.key}`} className="text-accent">
              {line.title} line story →
            </Link>
            <Link href={`/tree/${p.n}`} className="ml-4 text-accent">
              See in tree →
            </Link>
          </div>
        )}
      </header>

      {p.notes && (
        <section>
          <h2 className="mb-1 font-sans text-sm font-semibold uppercase tracking-wide text-muted">What we know</h2>
          <ul className="list-disc space-y-1 pl-5 leading-relaxed">
            {p.notes.split("; ").map((s, i) => (
              <li key={i}>{s}</li>
            ))}
          </ul>
        </section>
      )}

      {p.images.length > 0 && (
        <section>
          <h2 className="mb-2 font-sans text-sm font-semibold uppercase tracking-wide text-muted">
            Original records ({p.images.length})
          </h2>
          <div className="grid gap-4 sm:grid-cols-2">
            {p.images.map((img) => (
              <figure key={img.src} className="overflow-hidden rounded-lg border border-rule bg-card">
                <a href={img.src} target="_blank" rel="noreferrer">
                  {/* Plain img: the record scans are pre-sized at build time, so Vercel's image quota stays untouched. */}
                  {/* eslint-disable-next-line @next/next/no-img-element */}
                  <img src={img.src} alt={`${img.collection} record`} width={img.w} height={img.h} loading="lazy" className="h-48 w-full object-cover object-top" />
                </a>
                <figcaption className="px-3 py-2 font-sans text-sm">
                  <span className="font-semibold">{img.kind}</span>
                  <span className="text-muted"> · {img.collection}</span>
                  {img.people.length > 1 && (
                    <div className="text-xs text-muted">Also on this page: {img.people.filter((x) => x !== p.name).join(", ")}</div>
                  )}
                  <div className="text-xs text-accent">Tap to open full size</div>
                </figcaption>
              </figure>
            ))}
          </div>
        </section>
      )}

      {p.records.length > 0 && (
        <section>
          <h2 className="mb-2 font-sans text-sm font-semibold uppercase tracking-wide text-muted">
            Indexed records ({p.records.length})
          </h2>
          <div className="space-y-2">
            {p.records.map((r, i) => (
              <details key={i} className="rounded-lg border border-rule bg-card px-3 py-2">
                <summary className="cursor-pointer font-sans text-sm">
                  <span className="font-semibold">{r.kind}</span>
                  <span className="text-muted"> · {r.collection}</span>
                </summary>
                <ul className="mt-2 space-y-0.5 font-sans text-sm">
                  {r.fields.map((f, j) => (
                    <li key={j}>{f}</li>
                  ))}
                </ul>
                {r.url && (
                  <a href={r.url} target="_blank" rel="noreferrer" className="mt-1 inline-block font-sans text-xs text-accent">
                    View on Ancestry (needs login) →
                  </a>
                )}
              </details>
            ))}
          </div>
        </section>
      )}

      <section>
        <h2 className="mb-2 font-sans text-sm font-semibold uppercase tracking-wide text-muted">Family</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {family.map(({ label, who }) =>
            who ? (
              <div key={label}>
                <div className="mb-0.5 font-sans text-xs text-muted">{label}</div>
                <PersonRow p={who} />
              </div>
            ) : null,
          )}
        </div>
      </section>

      {relativesOf(p.n).length > 0 && (
        <section>
          <h2 className="mb-2 font-sans text-sm font-semibold uppercase tracking-wide text-muted">Brothers, sisters and in-laws</h2>
          <div className="space-y-2">
            {relativesOf(p.n).map((r) => (
              <div key={r.name} className="rounded-lg border border-rule bg-card px-3 py-2">
                <span className="font-semibold">{r.name}</span>
                <span className="ml-2 font-sans text-xs text-muted">
                  {r.relation}
                  {relativeYears(r) && `, ${relativeYears(r)}`}
                </span>
                {r.notes && <p className="mt-1 font-sans text-sm text-muted">{r.notes}</p>}
              </div>
            ))}
          </div>
        </section>
      )}

      {fsUrl && (
        <p className="font-sans text-xs text-muted">
          FamilySearch ID{" "}
          <a href={fsUrl} target="_blank" rel="noreferrer" className="text-accent">
            {p.fsid}
          </a>{" "}
          (shared tree; free login)
        </p>
      )}
    </article>
  );
}
