import Link from "next/link";
import { BADGE_HELP, BADGE_LABEL, type Badge, type Person, years } from "@/lib/data";

const BADGE_CLASS: Record<Badge, string> = {
  proven: "bg-emerald-100 text-emerald-900 dark:bg-emerald-900/50 dark:text-emerald-100",
  likely: "bg-amber-100 text-amber-900 dark:bg-amber-900/50 dark:text-amber-100",
  lead: "bg-violet-100 text-violet-900 dark:bg-violet-900/50 dark:text-violet-100",
};

export const LINE_BORDER: Record<string, string> = {
  amedeo: "border-l-amedeo",
  linden: "border-l-linden",
  sinnema: "border-l-sinnema",
  walker: "border-l-walker",
};

export function BadgePill({ badge }: { badge: Badge }) {
  return (
    <span
      title={BADGE_HELP[badge]}
      className={`inline-block rounded-full px-2 py-0.5 font-sans text-[11px] font-semibold ${BADGE_CLASS[badge]}`}
    >
      {BADGE_LABEL[badge]}
    </span>
  );
}

/** Living relatives get a name and nothing else, and never a page of their own. */
export function personHref(p: Person): string | undefined {
  return p.living ? undefined : `/person/${p.n}`;
}

export function PersonRow({ p }: { p: Person }) {
  const href = personHref(p);
  const body = (
    <>
      <span className="font-semibold">{p.name}</span>
      <span className="ml-2 font-sans text-xs text-muted">{years(p)}</span>
      {!p.living && (
        <span className="ml-2">
          <BadgePill badge={p.badge} />
        </span>
      )}
      <div className="font-sans text-xs text-muted">{p.relation}</div>
    </>
  );
  const cls = `block rounded-lg border border-rule border-l-4 ${LINE_BORDER[p.line] ?? ""} bg-card px-3 py-2`;
  return href ? (
    <Link href={href} className={`${cls} hover:border-accent`}>
      {body}
    </Link>
  ) : (
    <div className={cls}>{body}</div>
  );
}
