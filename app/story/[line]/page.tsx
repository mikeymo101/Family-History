import Link from "next/link";
import { notFound } from "next/navigation";
import { Fragment, type ReactNode } from "react";
import { BadgePill } from "@/components/ui";
import { amedeoStory, type Beat, type Story } from "@/content/amedeo-story";
import { people, person } from "@/lib/data";

const STORIES: Record<string, Story> = { amedeo: amedeoStory };

export const dynamicParams = false;

export function generateStaticParams() {
  return Object.keys(STORIES).map((line) => ({ line }));
}

export async function generateMetadata({ params }: { params: Promise<{ line: string }> }) {
  const { line } = await params;
  return { title: STORIES[line]?.title ?? "Story" };
}

// Record scans are sized once by the data build; reuse those dimensions so images don't jump.
const imageSize = new Map(people.flatMap((p) => p.images.map((i) => [i.src, { w: i.w, h: i.h }] as const)));

/** Just enough markdown for the story text: **bold** and *italic*. */
function inline(text: string): ReactNode[] {
  return text.split(/(\*\*\*[^*]+\*\*\*|\*\*[^*]+\*\*|\*[^*]+\*)/g).map((part, i) => {
    if (part.startsWith("***")) return <strong key={i}><em>{part.slice(3, -3)}</em></strong>;
    if (part.startsWith("**")) return <strong key={i}>{part.slice(2, -2)}</strong>;
    if (part.startsWith("*") && part.length > 2) return <em key={i}>{part.slice(1, -1)}</em>;
    return <Fragment key={i}>{part}</Fragment>;
  });
}

function BeatBlock({ beat }: { beat: Beat }) {
  const size = beat.figure ? imageSize.get(beat.figure.src) : undefined;
  return (
    <div className={beat.figure ? "grid gap-3 md:grid-cols-[minmax(0,1fr)_15rem] md:gap-5" : ""}>
      <p className="text-[1.08rem] leading-relaxed">
        {beat.badge && (
          <span className="mr-2 align-middle">
            <BadgePill badge={beat.badge} />
          </span>
        )}
        {inline(beat.text)}
      </p>
      {beat.figure && (
        <figure className="md:pt-1">
          <a href={beat.figure.src} target="_blank" rel="noreferrer" className="block overflow-hidden rounded-lg border border-rule bg-card hover:border-accent">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src={beat.figure.src} alt={beat.figure.caption} width={size?.w} height={size?.h} loading="lazy" className="max-h-56 w-full object-cover object-top" />
          </a>
          <figcaption className="mt-1 font-sans text-xs text-muted">{beat.figure.caption} · tap to enlarge</figcaption>
        </figure>
      )}
    </div>
  );
}

export default async function StoryPage({ params }: { params: Promise<{ line: string }> }) {
  const { line } = await params;
  const story = STORIES[line];
  if (!story) notFound();

  return (
    <article className="space-y-10">
      <header className="space-y-3 border-b border-rule pb-6">
        <div className="font-sans text-xs uppercase tracking-widest text-muted">A family story</div>
        <h1 className="text-4xl font-bold">{story.title}</h1>
        <p className="text-lg text-muted">{story.subtitle}</p>
        <p className="leading-relaxed">{story.intro}</p>
      </header>

      <section aria-labelledby="journey">
        <h2 id="journey" className="mb-3 font-sans text-sm font-semibold uppercase tracking-wide text-muted">The journey</h2>
        <ol className="grid gap-3 sm:grid-cols-5">
          {story.journey.map((s, i) => (
            <li key={s.place} className="relative rounded-lg border border-rule bg-card px-3 py-2">
              <div className="font-sans text-[11px] font-semibold text-accent">
                {i + 1}. {s.year}
              </div>
              <div className="font-semibold leading-tight">{s.place}</div>
              <div className="mt-1 font-sans text-xs text-muted">{s.what}</div>
            </li>
          ))}
        </ol>
      </section>

      <nav aria-label="Chapters" className="rounded-lg border border-rule bg-card px-4 py-3">
        <div className="mb-1 font-sans text-xs font-semibold uppercase tracking-wide text-muted">Chapters</div>
        <ol className="grid gap-x-6 gap-y-1 font-sans text-sm sm:grid-cols-2">
          {story.chapters.map((c, i) => (
            <li key={c.id}>
              <a href={`#${c.id}`} className="text-accent">
                {i + 1}. {c.title}
              </a>{" "}
              <span className="text-muted">({c.years})</span>
            </li>
          ))}
        </ol>
      </nav>

      {story.chapters.map((c, i) => (
        <section key={c.id} id={c.id} className="scroll-mt-20 space-y-4">
          <div>
            <div className="font-sans text-xs uppercase tracking-widest text-muted">
              Chapter {i + 1} · {c.place} · {c.years}
            </div>
            <h2 className="text-2xl font-bold">{c.title}</h2>
          </div>
          {c.beats.map((b, j) => (
            <BeatBlock key={j} beat={b} />
          ))}
          <div className="flex flex-wrap gap-2 font-sans text-xs">
            {c.people.map((n) => {
              const p = person(n);
              return p ? (
                <Link key={n} href={`/person/${n}`} className="rounded-full border border-rule bg-card px-2.5 py-1 hover:border-accent">
                  {p.name} →
                </Link>
              ) : null;
            })}
          </div>
          <details className="font-sans text-xs text-muted">
            <summary className="cursor-pointer font-semibold">Sources for this chapter</summary>
            <ul className="mt-1 list-disc space-y-0.5 pl-5">
              {c.sources.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ul>
          </details>
        </section>
      ))}

      <section className="rounded-lg border border-dashed border-rule px-4 py-3">
        <h2 className="mb-2 text-lg font-bold">Still unanswered</h2>
        <ul className="list-disc space-y-1 pl-5">
          {story.openQuestions.map((q) => (
            <li key={q}>{q}</li>
          ))}
        </ul>
        <Link href={`/stories/${story.line}`} className="mt-3 inline-block font-sans text-sm text-accent">
          The full research notes for this line →
        </Link>
      </section>
    </article>
  );
}
