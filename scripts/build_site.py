"""Render the website into docs/: one ready-made HTML page, no frameworks or packages."""
import html
import json
import pathlib
import re
import shutil

ROOT = pathlib.Path(__file__).resolve().parent.parent
SITE, DOCS = ROOT / "site", ROOT / "docs"
REPO = "https://github.com/JaiminBrahmbhatt/muse-custom-connectors"

# Hero picture: where each app sits (x, y) on a 480 x 420 canvas, wired to Muse in the middle.
HERO = {
    "home-assistant": (74, 72), "immich": (240, 44), "jellyfin": (406, 78),
    "openlore": (44, 212), "n8n": (436, 218),
    "seerr": (80, 348), "paperless-ngx": (240, 376), "composio": (400, 350),
}


def full_prompt(entry):
    """The prompt people send. A packaged recipe keeps its complete prompt in a file, so inline it."""
    path = pathlib.PurePosixPath(entry["recipe"])
    if path.name != "setup-prompt.md":
        return entry["prompt"]
    body = (ROOT / path).read_text().split("\n", 1)[1].strip()
    return f"{body}\n\nThe package mentioned above is this folder: {REPO}/tree/main/{path.parent}"


def squeeze_css(css):
    css = re.sub(r"/\*.*?\*/", "", css, flags=re.S)
    css = re.sub(r"\s+", " ", css)
    return re.sub(r"\s*([{};,])\s*", r"\1", css).replace(";}", "}").strip()


def squeeze_js(js):
    lines = (line.strip() for line in js.splitlines())
    return "\n".join(line for line in lines if line and not line.startswith("//"))


TINTS = ("#d9f5ef", "#dfe8ff", "#eae2ff", "#ffe1f3")


def tile(c, px):
    if not c["logo"]:  # no logo file: show the first letter
        return f'<span class="tile" style="background:{c["tile"]}">{html.escape(c["title"][0])}</span>'
    return (f'<span class="tile" style="background:{c["tile"]}"><img src="{c["logo"]}" alt="" '
            f'width="{px}" height="{px}" style="width:{c["size"]};height:{c["size"]}"></span>')


def build(catalog):
    extras = json.loads((SITE / "connectors.json").read_text())
    connectors = {}
    for entry in catalog["connectors"]:
        x = extras.get(entry["id"], {})
        connectors[entry["id"]] = {
            "title": x.get("name", entry["name"]),
            "does": x.get("does", entry["summary"]),
            "need": x.get("need", entry["auth"]),
            "note": x.get("note", entry["risk"]),
            "logo": "logos/" + x["logo"] if x.get("logo") else "",
            "size": x.get("size", "100%"),
            "tile": x.get("tile", "#fff" if x.get("logo") else TINTS[sum(map(ord, entry["id"])) % len(TINTS)]),
            "prompt": full_prompt(entry),
            "source": entry["source"] if entry["source"].startswith("http") else "",
            "_text": f'{entry["name"]} {x.get("name", "")} {entry["summary"]} {x.get("does", "")}'.lower(),
        }
    ids = sorted(connectors, key=lambda i: connectors[i]["title"].lower())
    items = "\n".join(
        f'<li data-text="{html.escape(c["_text"])}"><a href="#{i}" data-id="{i}">'
        f'{tile(c, 56)}<span><strong>{html.escape(c["title"])}</strong>{html.escape(c["does"])}</span></a>'
        f'<button class="like" type="button" aria-pressed="false" aria-label="Like {html.escape(c["title"])}" hidden>'
        f'<svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 20S3.500 15 3.500 9A4.700 4.700 0 0 1 12 6.300 4.700 4.700 0 0 1 20.500 9C20.500 15 12 20 12 20z"/></svg>'
        f'<span></span></button></li>'
        for i, c in ((i, connectors[i]) for i in ids))

    hero = {i: p for i, p in HERO.items() if i in connectors}
    wires = "".join(f'<path pathLength="1" d="M{x} {y}Q{x} {(y + 210) // 2} 240 210"/>' if abs(x - 240) > 20
                    else f'<path pathLength="1" d="M{x} {y}V210"/>' for x, y in hero.values())
    nodes = "".join(
        tile(connectors[i], 72).replace('style="', f'style="left:{x / 4.8:.1f}%;top:{y / 4.2:.1f}%;', 1)
        for i, (x, y) in hero.items())

    data = {i: {k: v for k, v in connectors[i].items() if k != "_text"} for i in ids}
    page = (SITE / "template.html").read_text()
    for key, value in {
        "css": squeeze_css((SITE / "style.css").read_text()),
        "js": squeeze_js((SITE / "app.js").read_text()),
        "data": json.dumps(data, ensure_ascii=False, separators=(",", ":")).replace("<", "\\u003c"),
        "items": items, "wires": wires, "nodes": nodes, "repo": REPO,
    }.items():
        page = page.replace("{{" + key + "}}", value)
    (DOCS / "index.html").write_text(page)
    for folder in (SITE / "static").iterdir():
        shutil.rmtree(DOCS / folder.name, ignore_errors=True)
        shutil.copytree(folder, DOCS / folder.name)
