import peopleJson from "@/data/people.json";
import linesJson from "@/data/lines.json";
import storiesJson from "@/data/stories.json";
import relativesJson from "@/data/relatives.json";

export type Badge = "proven" | "likely" | "lead";

export type RecordImage = {
  src: string;
  w: number;
  h: number;
  collection: string;
  kind: string;
  people: string[];
};

export type IndexRecord = {
  collection: string;
  kind: string;
  fields: string[];
  url: string;
};

export type Person = {
  n: number;
  name: string;
  born: string;
  died: string;
  notes: string;
  fsid: string;
  line: string;
  relation: string;
  gen: string;
  living: boolean;
  records: IndexRecord[];
  images: RecordImage[];
  badge: Badge;
};

export type Line = { key: string; title: string; sub: string; root: number };

export const people: Person[] = peopleJson as Person[];
export const lines: Line[] = linesJson as Line[];
export const stories: Record<string, string> = storiesJson as Record<string, string>;

const byN = new Map(people.map((p) => [p.n, p]));

export function person(n: number): Person | undefined {
  return byN.get(n);
}

export function father(n: number): Person | undefined {
  return byN.get(2 * n);
}

export function mother(n: number): Person | undefined {
  return byN.get(2 * n + 1);
}

/** The ancestor's child on Mike's direct line (ahnentafel n / 2). */
export function child(n: number): Person | undefined {
  return n > 1 ? byN.get(Math.floor(n / 2)) : undefined;
}

export function spouse(n: number): Person | undefined {
  return n > 1 ? byN.get(n ^ 1) : undefined;
}

export function years(p: Person): string {
  if (p.living) return "";
  if (!p.born && !p.died) return "";
  if (!p.died) return `b. ${p.born}`;
  if (!p.born) return `d. ${p.died}`;
  return `${p.born} – ${p.died}`;
}

export function descendsFrom(n: number, root: number): boolean {
  let x = n;
  while (x > root) x = Math.floor(x / 2);
  return x === root;
}

export function lineOf(key: string): Line | undefined {
  return lines.find((l) => l.key === key);
}

export const BADGE_LABEL: Record<Badge, string> = {
  proven: "Proven",
  likely: "Likely",
  lead: "Lead",
};

export const BADGE_HELP: Record<Badge, string> = {
  proven: "Checked against an original record",
  likely: "Backed by indexed records or a cited source, not yet read in the original",
  lead: "From a shared online tree; still to be verified",
};

export type Relative = {
  of: number;
  relation: string;
  name: string;
  born: string;
  died: string;
  notes: string;
  living: boolean;
  ancestryId: string;
};

export const relatives: Relative[] = relativesJson as Relative[];

/** Mike's own family and ancestors' brothers and sisters, attached to the ancestor they belong to. */
export function relativesOf(n: number): Relative[] {
  return relatives.filter((r) => r.of === n);
}

export function relativeYears(r: Relative): string {
  if (r.living || (!r.born && !r.died)) return "";
  if (!r.died) return `b. ${r.born}`;
  if (!r.born) return `d. ${r.died}`;
  return `${r.born} – ${r.died}`;
}
