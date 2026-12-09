import Link from "next/link";
import { BadgePill, LINE_BORDER } from "@/components/ui";
import { child, father, mother, person, type Person, years } from "@/lib/data";

/**
 * Three generations centred on one ancestor, ancestors on top so it reads like
 * a family tree on a phone. Every card re-centres the tree; the focus card opens the page.
 */
export function Pedigree({ n }: { n: number }) {
  const focus = person(n);
  if (!focus) return null;
  const parents = [2 * n, 2 * n + 1];
  const grands = [4 * n, 4 * n + 1, 4 * n + 2, 4 * n + 3];
  const kid = child(n);

  return (
    <div className="space-y-3">
      <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
        {grands.map((g) => (
          <TreeCard key={g} slot={g} small />
        ))}
      </div>
      <Connector />
      <div className="grid grid-cols-2 gap-2">
        {parents.map((p) => (
          <TreeCard key={p} slot={p} />
        ))}
      </div>
      <Connector />
      <FocusCard p={focus} />
      {kid && (
        <>
          <Connector />
          <Link
            href={`/tree/${kid.n}`}
            className="block rounded-lg border border-dashed border-rule px-3 py-2 text-center font-sans text-sm text-muted hover:border-accent"
          >
            ↓ Child: <span className="font-semibold text-ink">{kid.name}</span>
          </Link>
        </>
      )}
    </div>
  );
}

function Connector() {
  return <div className="mx-auto h-3 w-px bg-rule" aria-hidden />;
}

function TreeCard({ slot, small = false }: { slot: number; small?: boolean }) {
  const p = person(slot);
  const label = slot % 2 === 0 ? "Father" : "Mother";
  if (!p) {
    return (
      <div className="rounded-lg border border-dashed border-rule px-3 py-2 font-sans text-xs text-muted">
        {label}: not yet found
      </div>
    );
  }
  const hasMore = Boolean(father(slot) || mother(slot));
  return (
    <Link
      href={`/tree/${slot}`}
      className={`block rounded-lg border border-rule border-l-4 ${LINE_BORDER[p.line] ?? ""} bg-card px-3 py-2 hover:border-accent`}
    >
      <div className={`font-semibold leading-tight ${small ? "text-sm" : "text-base"}`}>{p.name}</div>
      <div className="mt-0.5 font-sans text-xs text-muted">
        {years(p) || label}
        {hasMore && <span className="ml-1">↑</span>}
      </div>
    </Link>
  );
}

function FocusCard({ p }: { p: Person }) {
  return (
    <div className={`rounded-xl border-2 border-accent border-l-8 ${LINE_BORDER[p.line] ?? ""} bg-card px-4 py-3`}>
      <div className="font-sans text-xs uppercase tracking-wide text-muted">{p.relation}</div>
      <div className="text-xl font-bold">{p.name}</div>
      {!p.living && (
        <div className="mt-1 flex flex-wrap items-center gap-2 font-sans text-sm text-muted">
          <span>{years(p)}</span>
          <BadgePill badge={p.badge} />
          <Link href={`/person/${p.n}`} className="ml-auto font-semibold text-accent">
            Open page →
          </Link>
        </div>
      )}
    </div>
  );
}
