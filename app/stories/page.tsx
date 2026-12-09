import Link from "next/link";
import { lines, stories } from "@/lib/data";

export const metadata = { title: "Stories" };

export default function StoriesPage() {
  return (
    <>
      {/* Story HTML is our own research write-up, generated at build time, never user input. */}
      <div className="story" dangerouslySetInnerHTML={{ __html: stories.overview ?? "" }} />
      <div className="my-6 grid gap-2 sm:grid-cols-2">
        {lines.map((l) => (
          <Link key={l.key} href={`/stories/${l.key}`} className="rounded-lg border border-rule bg-card px-3 py-2 hover:border-accent">
            <div className="font-semibold">{l.title}</div>
            <div className="font-sans text-sm text-muted">{l.sub}</div>
          </Link>
        ))}
      </div>
      <div className="story" dangerouslySetInnerHTML={{ __html: stories.more ?? "" }} />
    </>
  );
}
