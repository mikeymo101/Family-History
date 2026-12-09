import { PersonRow } from "@/components/ui";
import { descendsFrom, lines, people } from "@/lib/data";

export const metadata = { title: "Everyone" };

export default function PeoplePage() {
  const counts = { proven: 0, likely: 0, lead: 0 };
  for (const p of people) if (!p.living) counts[p.badge]++;
  return (
    <>
      <h1 className="text-2xl font-bold">Everyone</h1>
      <p className="mt-1 font-sans text-sm text-muted">
        {people.filter((p) => !p.living).length} ancestors: {counts.proven} proven, {counts.likely} likely,{" "}
        {counts.lead} leads. Sorted by generation.
      </p>
      <div className="mt-2 flex flex-wrap gap-3 font-sans text-sm">
        {lines.map((l) => (
          <a key={l.key} href={`#${l.key}`} className="text-accent">
            {l.title}
          </a>
        ))}
      </div>
      <section className="mt-5">
        <h2 className="mb-2 text-lg font-bold">You and your parents</h2>
        <div className="grid gap-2 sm:grid-cols-2">
          {people.filter((p) => p.n <= 3).map((p) => (
            <PersonRow key={p.n} p={p} />
          ))}
        </div>
      </section>
      {lines.map((l) => (
        <section key={l.key} id={l.key} className="mt-6 scroll-mt-16">
          <h2 className="text-lg font-bold">{l.title}</h2>
          <p className="mb-2 font-sans text-sm text-muted">{l.sub}</p>
          <div className="grid gap-2 sm:grid-cols-2">
            {people
              .filter((p) => descendsFrom(p.n, l.root))
              .map((p) => (
                <PersonRow key={p.n} p={p} />
              ))}
          </div>
        </section>
      ))}
    </>
  );
}
