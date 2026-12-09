import { SearchBox, type SearchItem } from "@/components/SearchBox";
import { people, years } from "@/lib/data";

export const metadata = { title: "Search" };

// Words people actually type that don't appear in the records themselves.
const KIND_ALIASES: Record<string, string> = {
  Arrival: "ship boat immigration immigrant arrived passenger ellis island",
  Citizenship: "naturalization naturalized citizen papers",
  "Military draft": "army war ww1 ww2 wwii draft card military",
  Census: "census household home address",
  Death: "died death obituary",
  Marriage: "married wedding marriage",
};

export default function SearchPage() {
  const items: SearchItem[] = people.map((p) => {
    const kinds = [...new Set([...p.images, ...p.records].map((r) => r.kind))];
    const text = p.living
      ? [p.name, p.relation]
      : [
          p.name,
          years(p),
          p.relation,
          p.gen,
          p.notes,
          p.line,
          ...kinds,
          ...kinds.map((k) => KIND_ALIASES[k] ?? ""),
          ...p.images.map((i) => i.collection),
          ...p.records.flatMap((r) => [r.collection, ...r.fields]),
        ];
    return {
      n: p.n,
      name: p.name,
      sub: p.living ? p.relation : [years(p), p.relation].filter(Boolean).join(" · "),
      href: p.living ? "" : `/person/${p.n}`,
      kinds,
      k: text.join(" ").toLowerCase(),
    };
  });
  return (
    <>
      <h1 className="text-2xl font-bold">Search</h1>
      <p className="mb-3 font-sans text-sm text-muted">Names, places, years, or record types like &ldquo;ship&rdquo; or &ldquo;census&rdquo;.</p>
      <SearchBox items={items} />
    </>
  );
}
