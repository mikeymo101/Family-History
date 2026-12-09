"use client";

import Link from "next/link";
import { useMemo, useState } from "react";

export type SearchItem = {
  n: number;
  name: string;
  sub: string;
  href: string;
  kinds: string[];
  k: string;
};

// Accents stripped so "Peiffer" finds "Peiffer" and "Trausch" finds "Trausch" however it was typed.
function fold(s: string): string {
  return s.normalize("NFKD").replace(/[̀-ͯ]/g, "").toLowerCase();
}

export function SearchBox({ items }: { items: SearchItem[] }) {
  const [q, setQ] = useState("");
  const folded = useMemo(() => items.map((i) => ({ ...i, f: fold(i.k) })), [items]);
  const terms = fold(q).split(/\s+/).filter(Boolean);
  const hits = terms.length ? folded.filter((i) => terms.every((t) => i.f.includes(t))) : [];

  return (
    <div>
      <input
        autoFocus
        type="search"
        value={q}
        onChange={(e) => setQ(e.target.value)}
        placeholder="Try Frank, Luxembourg, 1880, ship…"
        className="w-full rounded-lg border border-rule bg-card px-4 py-3 font-sans text-base outline-none focus:border-accent"
      />
      {terms.length > 0 && (
        <p className="mt-2 font-sans text-xs text-muted">
          {hits.length} {hits.length === 1 ? "match" : "matches"}
        </p>
      )}
      <ul className="mt-2 space-y-2">
        {hits.slice(0, 80).map((h) => {
          const body = (
            <>
              <div className="font-semibold">{h.name}</div>
              <div className="font-sans text-xs text-muted">{h.sub}</div>
              {h.kinds.length > 0 && <div className="font-sans text-xs text-accent">{h.kinds.join(" · ")}</div>}
            </>
          );
          return (
            <li key={h.n}>
              {h.href ? (
                <Link href={h.href} className="block rounded-lg border border-rule bg-card px-3 py-2 hover:border-accent">
                  {body}
                </Link>
              ) : (
                <div className="rounded-lg border border-rule bg-card px-3 py-2">{body}</div>
              )}
            </li>
          );
        })}
      </ul>
    </div>
  );
}
