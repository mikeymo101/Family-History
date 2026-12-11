#!/usr/bin/env python3
"""Build data/people.json and public/records/ from the research vault and the Ancestry archive.

The research lives in Mike-Brain (tree.tsv, build_report.py CORE, report-narrative.html);
this script snapshots it into the site so Vercel never needs the vault.

Run: python3 -I scripts/build-data.py   (re-run after any tree.tsv change)
"""
from __future__ import annotations

import csv
import html
import importlib.util
import json
import os
import re
import subprocess
import sys
import unicodedata
from pathlib import Path

SITE = Path(__file__).resolve().parent.parent
VAULT = Path(os.environ.get("FAMILY_HISTORY_DIR", Path.home() / "Projects/Mike-Brain/03-projects/family-history"))
ARCHIVE = SITE / "archive/ancestry"
OUT = SITE / "data"
RECORDS = SITE / "public/records"

# Verified from original records after the narrative was written (research-log r37 etc.).
PROVEN_EXTRA = {162, 324, 325}

# Ancestry names that don't match the tree by simple token rules.
ALIASES = {
    "Amedeo, Jeannette (= Matutina Campagna)": 9,
    "Campagna, Matutina": 9,
    'Campagna, Matutina "Jeannette"': 9,
    "Ellen M.": 51,
    "Boyle, James": 50,
    'Sinnema, Edmond "Popper" Jr.': 6,
    'Sinnema, Edmond Joseph "Popper" Jr.': 6,
    "Sinnema, Edmond Sr.": 12,
    "Sinnema, Edmond J. Sr.": 12,
    "Linden, Margaret A.": 5,
    "Amedeo, Sam J.": 4,
    "Walker, Theresa Agnes": 7,
    "Madden, Theresa Agnes": 31,
    "Andries, Sjoerd": 392,
    "Sinnema, Vrouwkjen": 195,  # same person as Froukje Annes Sinnema (1827 marriage, research-log line 63)
    "Steenhovius Postma, Sara Pieters": 769,
}

# Living people: shown by name only, never with records or images.
LIVING_NAMES = {"Amedeo, Robert"}

LINES = {4: "amedeo", 5: "linden", 6: "sinnema", 7: "walker"}
LINE_TITLES = {
    "amedeo": ("Amedeo", "Sicily → Des Plaines"),
    "linden": ("Linden & Trausch", "Lorraine & Luxembourg → Chicago"),
    "sinnema": ("Sinnema, Boyle & Hoffman", "Friesland, Ireland & Germany → Paterson NJ"),
    "walker": ("Walker & Page", "Southern Illinois & County Roscommon → Chicago"),
}

LEAD_RX = re.compile(r"\b(LEAD|lead only|unproven|unknown)\b", re.I)
SOURCED_RX = re.compile(r"(\bimg\b|\bact\b|image read|record|bapt|census|\b\d{1,2} [A-Z][a-z]{2,8}\.? \d{4})")


def norm(s: str) -> list[str]:
    s = unicodedata.normalize("NFKD", s).encode("ascii", "ignore").decode().lower()
    return [t for t in re.split(r"[^a-z]+", s) if t]


def load_core() -> dict[int, tuple[str, str, str, str]]:
    spec = importlib.util.spec_from_file_location("build_report", VAULT / "build_report.py")
    if spec is None or spec.loader is None:
        sys.exit("cannot load build_report.py")
    mod = importlib.util.module_from_spec(spec)
    spec.loader.exec_module(mod)
    return dict(mod.CORE)


def split_name(raw: str) -> tuple[str, str]:
    """Move research notes out of the display name: 'Thomas Page (m. ... 1842)' -> name, note."""
    notes = []
    def keep(m: re.Match[str]) -> str:
        inner = m.group(1)
        if re.search(r"\d|LEAD|lead|unproven|unknown|tree says|foundling|^m\.", inner):
            notes.append(inner)
            return ""
        return m.group(0)
    name = re.sub(r"\s*\(([^()]*)\)", keep, raw).strip().rstrip(",")
    return name, "; ".join(notes)


def parse_years(y: str) -> tuple[str, str]:
    # tree.tsv writes "death year only" as "– 1806" (en dash), so normalise before splitting.
    y = y.replace("–", "-").strip()
    if y in ("", "d"):
        return "", ""
    m = re.match(r"^(.*?)-(.*)$", y)
    if not m:
        return y, ""
    born, died = m.group(1).strip(), m.group(2).strip()
    if died == "d":
        died = ""
    return born, died


def is_living(n: int, born: str, died: str) -> bool:
    if n <= 3:
        return True
    by = re.search(r"\d{4}", born)
    return bool(by) and int(by.group()) >= 1925 and not died


def line_of(n: int) -> str:
    while n > 7:
        n //= 2
    return LINES.get(n, "")


def relation(n: int) -> str:
    path = []
    while n > 1:
        path.append("father" if n % 2 == 0 else "mother")
        n //= 2
    if not path:
        return "Mike"
    path.reverse()
    words = "'s ".join(path)
    return "Mike's " + words


def gen_label(n: int) -> str:
    g = n.bit_length() - 1
    return {0: "You", 1: "Parent", 2: "Grandparent", 3: "Great-grandparent"}.get(g, f"{g - 2}x great-grandparent")


def badge(n: int, name: str, notes: str, has_records: bool, in_core: bool) -> str:
    text = f"{name} {notes}"
    if LEAD_RX.search(text) and n not in PROVEN_EXTRA:
        return "lead"
    if n <= 31 or in_core or n in PROVEN_EXTRA:
        return "proven"
    if SOURCED_RX.search(notes) or has_records:
        return "likely"
    return "lead"


def load_people() -> dict[int, dict]:
    rows: dict[int, tuple[str, str, str, str]] = {}
    for line in (VAULT / "tree.tsv").read_text().splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        parts = line.split("|")
        if len(parts) < 5 or parts[2] == "?":
            continue
        rows[int(parts[0])] = (parts[1], parts[2], parts[3], parts[4])
    core = load_core()
    rows.update(core)
    rows.setdefault(1, ("Michael Amedeo", "1984-", "", ""))
    people: dict[int, dict] = {}
    for n, (raw, yrs, place, fsid) in rows.items():
        if "(unknown)" in raw and n > 15:
            continue
        name, name_note = split_name(raw)
        born, died = parse_years(yrs)
        notes = "; ".join(x for x in (place, name_note) if x)
        people[n] = {
            "n": n, "name": name, "born": born, "died": died, "notes": notes,
            "fsid": fsid, "line": line_of(n), "relation": relation(n), "gen": gen_label(n),
            "inCore": n in core, "living": is_living(n, born, died),
            "records": [], "images": [],
        }
    return people


def matcher(people: dict[int, dict]):
    toks = {n: set(norm(p["name"])) for n, p in people.items()}

    def match(anc: str) -> int | None:
        if anc in ALIASES:
            return ALIASES[anc]
        if "," not in anc:
            return None
        sur, given = anc.split(",", 1)
        s, g = norm(sur), norm(given)
        q = set(g) - {"jr", "sr"}
        cands = [n for n, t in toks.items() if set(s) <= t and q & t]
        if "sr" in g:
            cands = [n for n in cands if "jr" not in toks[n]]
        if "jr" in g:
            cands = [n for n in cands if "jr" in toks[n]] or cands
        if not cands:
            return None
        cands.sort(key=lambda n: (-len(q & toks[n]), n))
        return cands[0]
    return match


def web_image(src: Path, num: str) -> dict:
    RECORDS.mkdir(parents=True, exist_ok=True)
    dst = RECORDS / f"{num}.jpg"
    if not dst.exists():
        subprocess.run(["sips", "-s", "format", "jpeg", "-s", "formatOptions", "55", "-Z", "2200",
                        str(src), "--out", str(dst)], check=True, capture_output=True)
    out = subprocess.run(["sips", "-g", "pixelWidth", "-g", "pixelHeight", str(dst)],
                         check=True, capture_output=True, text=True).stdout
    w = int(re.search(r"pixelWidth: (\d+)", out).group(1))
    h = int(re.search(r"pixelHeight: (\d+)", out).group(1))
    return {"src": f"/records/{num}.jpg", "w": w, "h": h}


def kind_of(collection: str) -> str:
    c = collection.lower()
    for key, kind in (("passenger", "Arrival"), ("naturaliz", "Citizenship"), ("draft", "Military draft"),
                      ("census", "Census"), ("death", "Death"), ("marriage", "Marriage"), ("birth", "Birth"),
                      ("grave", "Burial"), ("obituar", "Obituary"), ("yearbook", "School")):
        if key in c:
            return kind
    return "Record"


def main() -> None:
    people = load_people()
    match = matcher(people)
    unmatched: set[str] = set()

    # Record images (chunk 3).
    for r in csv.DictReader((ARCHIVE / "manifest.tsv").open(), delimiter="\t"):
        if r["status"] != "ok":
            continue
        names = [x.strip() for x in r["people"].split(";") if x.strip()]
        if any(x in LIVING_NAMES for x in names):
            continue
        ns = sorted({m for x in names if (m := match(x)) is not None})
        unmatched |= {x for x in names if match(x) is None}
        if not ns:
            continue
        img = web_image(ARCHIVE / r["file"], r["n"].zfill(2))
        entry = {**img, "collection": r["collection"], "kind": kind_of(r["collection"]),
                 "people": [people[n]["name"] for n in ns if not people[n]["living"]]}
        for n in ns:
            if not people[n]["living"]:
                people[n]["images"].append(entry)

    # Index-only record text.
    for r in csv.DictReader((ARCHIVE / "index-records.tsv").open(), delimiter="\t"):
        n = match(r["person"])
        if n is None:
            unmatched.add(r["person"])
            continue
        if people[n]["living"]:
            continue
        fields = [f.strip() for f in r["fields"].split(" ; ") if f.strip()]
        people[n]["records"].append({"collection": r["collection"], "kind": kind_of(r["collection"]),
                                     "fields": fields, "url": r["url"]})

    for p in people.values():
        p["badge"] = badge(p["n"], p["name"], p["notes"], bool(p["records"] or p["images"]), p.pop("inCore"))
        p["images"].sort(key=lambda i: (i["kind"] != "Arrival", i["collection"]))
        if p["living"]:
            p.update(born="", died="", notes="", fsid="", records=[], images=[])

    ordered = [people[n] for n in sorted(people)]
    OUT.mkdir(exist_ok=True)
    (OUT / "people.json").write_text(json.dumps(ordered, ensure_ascii=False, indent=1))
    (OUT / "lines.json").write_text(json.dumps(
        [{"key": k, "title": t, "sub": s, "root": r} for r, k in LINES.items() for t, s in [LINE_TITLES[k]]],
        ensure_ascii=False, indent=1))
    relatives = load_relatives()
    (OUT / "relatives.json").write_text(json.dumps(relatives, ensure_ascii=False, indent=1))
    build_stories()
    check_ancestry_coverage(people, relatives)
    print(f"{len(ordered)} people, {sum(len(p['images']) for p in ordered)} image links, "
          f"{sum(len(p['records']) for p in ordered)} records")
    if unmatched:
        print("UNMATCHED:", "; ".join(sorted(unmatched)))


def load_relatives() -> list[dict]:
    """Mike's own family and ancestors' siblings, from the vault's relatives.tsv (not on the ahnentafel)."""
    out = []
    for line in (VAULT / "relatives.tsv").read_text().splitlines():
        if not line.strip() or line.startswith("#"):
            continue
        of, rel, name, born, died, notes, anc, living = (line.split("|") + [""] * 8)[:8]
        is_living = living.strip() == "yes"
        out.append({"of": int(of), "relation": rel, "name": name,
                    "born": "" if is_living else born, "died": "" if is_living else died,
                    "notes": "" if is_living else notes, "living": is_living, "ancestryId": anc})
    return out


def check_ancestry_coverage(people: dict[int, dict], relatives: list[dict]) -> None:
    """Every person in Mike's Ancestry tree must be on the site, as an ancestor or a relative."""
    mapped: dict[str, int] = {}
    for line in (VAULT / "ancestry-ids.txt").read_text().splitlines():
        parts = line.split()
        if len(parts) == 2 and parts[0].isdigit():
            mapped[parts[1]] = int(parts[0])
    rel_ids = {r["ancestryId"] for r in relatives}
    missing, dangling = [], []
    for r in csv.DictReader((ARCHIVE / "tree-people.tsv").open(), delimiter="\t"):
        a = r["ancestry_id"]
        if a in rel_ids:
            continue
        if a not in mapped:
            missing.append(f"{r['name']} ({a})")
        elif mapped[a] not in people:
            dangling.append(f"{r['name']} -> #{mapped[a]}")
    print(f"Ancestry coverage: {len(mapped) + len(rel_ids)} mapped, {len(missing)} missing, {len(dangling)} dangling")
    for m in missing + dangling:
        print("  NOT ON SITE:", m)


def build_stories() -> None:
    """Split the hand-written narrative into an overview plus one story per line (chunk 4)."""
    text = (VAULT / "report-narrative.html").read_text()
    text = re.sub(r'<div class="stats">.*?</div>\s*</div>', "", text, flags=re.S)
    text = re.sub(r"<h2>Pedigree: five generations</h2>\s*\{\{PEDIGREE\}\}", "", text)
    text = re.sub(r"\{\{[A-Z]+\}\}", "", text)
    parts = re.split(r'(?=<h3><span class="tag t-)', text)
    overview = parts[0]
    stories = {"overview": overview}
    rest = parts[1:]
    for chunk in rest:
        key = re.match(r'<h3><span class="tag t-([a-z]+)', chunk).group(1)
        body, _, tail = chunk.partition("<h2>")
        stories[key] = body
        if tail:
            stories["more"] = "<h2>" + tail
    (OUT / "stories.json").write_text(json.dumps(stories, ensure_ascii=False, indent=1))


if __name__ == "__main__":
    main()
