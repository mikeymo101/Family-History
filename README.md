# Family Site

A private family history website for the Amedeo, Linden, Sinnema and Walker lines. It replaces Ancestry so the family can browse every ancestor, record and photo from a shared link, with no subscription.

## Why it exists
Mike's Ancestry trial ends soon. Everything worth keeping (record images and the research) lives here instead, and the site will be free to host and share.

## Status
| Chunk | What | State |
|---|---|---|
| 1 | Save the evidence (Ancestry record images and index text) | **Done 2026-12-09.** 67 images (65 downloads + 2 screenshots) and the text of all 218 index-only records |
| 2 | Skeleton: tree + person pages from `tree.tsv` | **Done 2026-12-09.** 249 people, a tap-to-climb tree, a page per ancestor |
| 3 | Documents and photos on person pages | **Done 2026-12-09.** 64 record scans resized for phones (50 MB), 217 indexed records; Frank's 1912 arrival featured on the home page |
| 4 | Stories and search | **Done 2026-12-09.** Overview plus one story per line; live search over names, places, years and record types |
| 5 | Launch on Vercel with a password gate, plus README | **Live 2026-12-10**, open by Mike's choice (no password) |
| 6 | Catch up with Ancestry: 5-generation chart, Kristen and the girls, ancestors' brothers and sisters, coverage check | **Done 2026-12-11.** All 222 Ancestry people accounted for |
| 7 | Story mode, v1: the Amedeo line told as an 8-chapter story, records beside the text (idea from FamilyBound, a family-history book studio) | **Done 2026-12-13.** `/story/amedeo`. Other three lines, print/PDF, interviews and audio are not in v1 |

## What's here
| Path | What |
|---|---|
| `archive/ancestry/images/` | Record images saved from Mike's Ancestry tree. Named `NN_Person_Collection.jpg`; one image can cover several people (see `people` in the manifest) |
| `archive/ancestry/manifest.tsv` | One row per image: number, Ancestry dbid/imageKey, file, size, people, collection |
| `archive/ancestry/images.tsv` | All 119 image-backed attachments in the Ancestry tree (person to image) |
| `archive/ancestry/download-list.tsv` | The 67 unique images Mike approved for download, with status |
| `archive/ancestry/download-map.tsv` | Raw log from the download run (original filenames) |
| `archive/ancestry/index-card-text.md` | Transcriptions of the two naturalization index cards |
| `archive/ancestry/index-records.tsv` | Text of the 218 index-only Ancestry records (no image): person, collection, dbid, recordId, url, fields verbatim. Some tree attachments look mismatched; fields were copied as-is |
| `archive/ancestry/index-progress.md` | Log of the index-text capture run |

The research itself (tree data, sources, report) lives in the Mike-Brain vault at `03-projects/family-history/` (`tree.tsv`, `research-log.md`, `report.html`).

## How to run
```
cd ~/Projects/family-site && npm run dev
```
Then open http://localhost:3000. Locally there is no password unless you set `SITE_PASSWORD`.

**After the research changes** (`tree.tsv`, `build_report.py` or `report-narrative.html` in the vault), refresh the site data, then check the build:
```
cd ~/Projects/family-site && python3 -I scripts/build-data.py && npm run build
```
The script prints any Ancestry name it could not match to a tree person; add those to `ALIASES` in `scripts/build-data.py`.

**Keeping up with Ancestry.** `archive/ancestry/tree-people.tsv` is a snapshot of every person on Mike's Ancestry tree (213804347; id, name, birth, death; scraped 2026-12-11 from the "list of all people" page). The build checks each one is on the site: either a tree person (vault `ancestry-ids.txt` maps Ancestry id → Ahnentafel number) or a relative (vault `relatives.tsv`). Anyone missing prints as `NOT ON SITE`. When Ancestry grows, re-scrape the list, then add the new people to `tree.tsv`, `ancestry-ids.txt` or `relatives.tsv`.

`relatives.tsv` (vault) holds people who are not direct ancestors: Mike's own family (living, name only) and ancestors' brothers, sisters and in-laws. Columns: `of|relation|name|born|died|notes|ancestry_id|living`, where `of` is the ancestor's number.

## What the site has
| Page | What |
|---|---|
| `/` | Featured record (Frank's arrival), Kristen, Frankie Mae and Bobbie, a 5-generation chart starting at Mike, the four lines |
| `/tree/[n]` | Five generations above one person, side by side (scrolls sideways on a phone). "↑ more above" climbs further; "Back down" returns to the child. Unknown parents show as "not yet found" |
| `/person/[n]` | Facts, confidence badge, record scans (tap for full size), indexed records, family links, brothers and sisters, FamilySearch ID |
| `/people` | Everyone, grouped by line |
| `/story/amedeo` | The Amedeo line as a story to read start to finish: journey, 8 chapters, record scans beside the passages they prove, sources per chapter, open questions. Text lives in `content/amedeo-story.ts`; edit it there (bold `**x**`, italic `*x*`). Facts must come from the vault research |
| `/stories`, `/stories/[line]` | The research write-up split into an overview, one story per line, timeline and open leads |
| `/search` | Live search. Also finds record types by everyday words ("ship", "army", "citizen") |
| `/login` | Family password page |

People are numbered the genealogy way (Ahnentafel): Mike is 1, a person's father is 2n, mother 2n+1.

## How sure is each name (badges)
| Badge | Rule used by `scripts/build-data.py` |
|---|---|
| **Proven** | Up to great-great-grandparents (n ≤ 31), anyone in the report's hand-checked core, and the Linden ancestors read from original Luxembourg records (`PROVEN_EXTRA`) |
| **Likely** | Older generations whose notes cite a record (image, act, baptism, census, exact date) or who have Ancestry records attached |
| **Lead** | Shared-tree names with nothing cited, or anything marked lead/unproven in the research |

This is a heuristic, not a hand review of all 249 people. To promote someone after checking a record, add their number to `PROVEN_EXTRA`.

## Privacy
- Mike, his parents and anyone born 1925 or later with no death date count as living: name only, no dates, notes, records or page.
- Robert's 1970 yearbook image (archive #9) is never copied to the site.
- **The site is open (Mike, 2026-12-10):** not listed in search engines, so only people with the link find it. Optional gate: with `SITE_PASSWORD` set, every page and image needs the password (`middleware.ts`). The password is not case sensitive, for older relatives on phones. It is remembered for a year.
- `robots: noindex` on every page.
- The original full-size scans (97 MB) stay in `archive/`; the site serves resized copies from `public/records/`.

## Deploy (needs Mike's go)
**Live 2026-12-10:** https://family-history-five-lemon.vercel.app (Vercel project `family-history`, repo `mikeymo101/Family-History`). Free Vercel Hobby plan. Pushing to `main` redeploys.
1. Create a private GitHub repo and push:
   ```
   cd ~/Projects/family-site && gh repo create mikeymo101/family-site --private --source . --push
   ```
2. Import it at vercel.com/new (or `npx vercel` from the folder).
3. Optional: to add a password later, set `SITE_PASSWORD` in Vercel → Settings → Environment Variables (Production), then redeploy.
4. Deploy, open the URL on a phone, enter the password, and check Frank's page.

`archive/` is in the repo (the evidence backup) but is not served by the site.

## Rules
- Local only; no remote until Mike says go. Record images and living people's details stay private.
- Living people appear by name only on the site.
- Free hosting only (Vercel), password gate via Next.js middleware.
