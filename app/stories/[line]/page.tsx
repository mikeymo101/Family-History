import Link from "next/link";
import { notFound } from "next/navigation";
import { PersonRow } from "@/components/ui";
import { lineOf, lines, people, stories } from "@/lib/data";

export const dynamicParams = false;

export function generateStaticParams() {
  return lines.map((l) => ({ line: l.key }));
}

export async function generateMetadata({ params }: { params: Promise<{ line: string }> }) {
  const { line } = await params;
  return { title: `${lineOf(line)?.title ?? "Story"} line` };
}

export default async function LineStory({ params }: { params: Promise<{ line: string }> }) {
  const { line } = await params;
  const l = lineOf(line);
  const html = stories[line];
  if (!l || !html) notFound();
  // Up to great-great-grandparents: the people the story is mostly about.
  const key = people.filter((p) => p.line === line && p.n < 64 && !p.living);
  return (
    <>
      <Link href="/stories" className="font-sans text-sm text-accent">
        ← All stories
      </Link>
      {line === "amedeo" && (
        <Link href="/story/amedeo" className="my-3 block rounded-lg border border-accent bg-card px-3 py-2 font-sans text-sm hover:bg-bg">
          These are the research notes. <span className="font-semibold text-accent">Read the Amedeo story instead →</span>
        </Link>
      )}
      <div className="story" dangerouslySetInnerHTML={{ __html: html }} />
      <h2 className="mb-2 mt-8 text-lg font-bold">People in this story</h2>
      <div className="grid gap-2 sm:grid-cols-2">
        {key.map((p) => (
          <PersonRow key={p.n} p={p} />
        ))}
      </div>
      <Link href={`/people#${line}`} className="mt-3 inline-block font-sans text-sm text-accent">
        Everyone on the {l.title} line →
      </Link>
    </>
  );
}
