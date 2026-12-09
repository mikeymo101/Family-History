# Family Site

A private family history website for the Amedeo, Linden, Sinnema and Walker lines. It replaces Ancestry so the family can browse every ancestor, record and photo from a shared link, with no subscription.

## Why it exists
Mike's Ancestry trial ends soon. Everything worth keeping (record images and the research) lives here instead, and the site will be free to host and share.

## Status
| Chunk | What | State |
|---|---|---|
| 1 | Save the evidence (Ancestry record images and index text) | **Done 2026-12-09.** 67 images (65 downloads + 2 screenshots) and the text of all 218 index-only records |
| 2 | Skeleton: tree + person pages from `tree.tsv` | Not started |
| 3 | Documents and photos on person pages | Not started |
| 4 | Stories and search | Not started |
| 5 | Launch on Vercel with a password gate, plus README | Not started |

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
Nothing to run yet. To browse the archive:

```
cd ~/Projects/family-site && open archive/ancestry/images
```

## Rules
- Local only; no remote until chunk 5. Record images and living people's details stay private.
- Living people appear by name only on the site.
- Free hosting only (Vercel), password gate via Next.js middleware.
