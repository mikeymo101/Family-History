import Link from "next/link";
import { LINE_BORDER, personHref } from "@/components/ui";
import { child, father, mother, person, years } from "@/lib/data";

const GENS = 5;
const HEADERS = ["", "Parents", "Grandparents", "Great-grandparents", "2x great-grandparents"];

/**
 * Five generations side by side, father above mother, so a whole branch fits on one
 * screen. Each column is one generation; a card spans the rows of all its ancestors,
 * which keeps parents vertically centred on their child without drawing lines.
 */
export function PedigreeChart({ n, focusLabel = "Start" }: { n: number; focusLabel?: string }) {
  if (!person(n)) return null;
  const rows = 2 ** (GENS - 1);
  const cells: { slot: number; g: number; row: number; span: number }[] = [];
  for (let g = 0; g < GENS; g++) {
    const span = 2 ** (GENS - 1 - g);
    for (let i = 0; i < 2 ** g; i++) {
      cells.push({ slot: n * 2 ** g + i, g, row: i * span + 1, span });
    }
  }
  const kid = child(n);

  return (
    <div className="space-y-2">
      <div className="-mx-4 overflow-x-auto px-4 pb-2">
        <div
          className="grid min-w-[820px] gap-x-2 gap-y-1"
          style={{ gridTemplateColumns: `repeat(${GENS}, minmax(0, 1fr))`, gridTemplateRows: `auto repeat(${rows}, minmax(2.6rem, auto))` }}
        >
          {HEADERS.map((h, g) => (
            <div key={g} className="pb-1 font-sans text-[11px] font-semibold uppercase tracking-wide text-muted" style={{ gridColumn: g + 1, gridRow: 1 }}>
              {g === 0 ? focusLabel : h}
            </div>
          ))}
          {cells.map(({ slot, g, row, span }) => (
            <div key={slot} className="flex items-center" style={{ gridColumn: g + 1, gridRow: `${row + 1} / span ${span}` }}>
              <Slot slot={slot} last={g === GENS - 1} root={g === 0} />
            </div>
          ))}
        </div>
      </div>
      <p className="font-sans text-xs text-muted">Scroll sideways on a phone. Tap ↑ to keep climbing a branch.</p>
      {kid && (
        <Link
          href={kid.n === 1 ? "/" : `/tree/${kid.n}`}
          className="block rounded-lg border border-dashed border-rule px-3 py-2 text-center font-sans text-sm text-muted hover:border-accent"
        >
          ↓ Back down to child: <span className="font-semibold text-ink">{kid.name}</span>
        </Link>
      )}
    </div>
  );
}

function Slot({ slot, last, root }: { slot: number; last: boolean; root: boolean }) {
  const p = person(slot);
  if (!p) {
    // Only mark a gap where the child is known; beyond an unknown person there is nothing to find yet.
    if (!person(Math.floor(slot / 2))) return null;
    return (
      <div className="w-full rounded-md border border-dashed border-rule px-2 py-1.5 font-sans text-xs text-muted">
        {slot % 2 === 0 ? "Father" : "Mother"}: not yet found
      </div>
    );
  }
  const href = personHref(p);
  const more = last && Boolean(father(slot) || mother(slot));
  const cls = `block w-full rounded-md border border-rule border-l-4 ${LINE_BORDER[p.line] ?? ""} bg-card px-2 py-1.5 ${root ? "border-2 border-accent" : ""}`;
  const body = (
    <>
      <div className="text-sm font-semibold leading-tight">{p.name}</div>
      {years(p) && <div className="mt-0.5 font-sans text-[11px] text-muted">{years(p)}</div>}
    </>
  );
  return (
    <div className="w-full">
      {href ? (
        <Link href={href} className={`${cls} hover:border-accent`}>
          {body}
        </Link>
      ) : (
        <div className={cls}>{body}</div>
      )}
      {more && (
        <Link href={`/tree/${slot}`} className="mt-0.5 block font-sans text-[11px] font-semibold text-accent">
          ↑ more above
        </Link>
      )}
    </div>
  );
}
