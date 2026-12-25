#!/usr/bin/env python3
"""Validate catalog.json, generate recipe pages, and build the website."""
import json
import pathlib
import sys

import build_site

ROOT = pathlib.Path(__file__).resolve().parent.parent
catalog = json.loads((ROOT / "catalog.json").read_text())

required = {"id", "name", "category", "summary", "transport", "auth",
            "maturity", "risk", "source", "recipe", "prompt"}
ids = set()
for entry in catalog["connectors"]:
    missing = required - entry.keys()
    if missing:
        sys.exit(f"{entry.get('id')}: missing {sorted(missing)}")
    if entry["id"] in ids:
        sys.exit(f"duplicate id {entry['id']}")
    ids.add(entry["id"])
    if entry["id"] == "seerr":
        continue
    recipe = ROOT / entry["recipe"]
    lines = [
        f"# {entry['name']}",
        "",
        entry["summary"],
        "",
        f"- Category: {entry['category']}",
        f"- Transport: {entry['transport']}",
        f"- Auth: {entry['auth']}",
        f"- Maturity: {entry['maturity']}",
        f"- Risk: {entry['risk']}",
        f"- Source: {entry['source']}",
    ]
    if entry.get("attribution"):
        lines.append(f"- Found via: {entry['attribution']}")
    lines.append("")
    if entry["prompt"]:
        lines += [
            "## Setup prompt",
            "",
            "Copy this into Muse, filling in any `<...>` values first. "
            "Enter credentials only in the secure form Muse shows, never in chat.",
            "",
            "```text",
            entry["prompt"],
            "```",
            "",
        ]
    else:
        lines += [
            "## Setup",
            "",
            "Link only. Review the source repository yourself before installing; "
            "this catalog intentionally does not copy its setup prompt.",
            "",
        ]
    lines += [
        "## Safety",
        "",
        "- Start read-only and verify with a harmless call before any write.",
        "- Use the least-privilege credential the service offers.",
        "- Ask before actions that change data, send messages, or spend money.",
        "",
    ]
    recipe.write_text("\n".join(lines))

(ROOT / "docs" / "catalog.json").write_text(json.dumps(catalog, indent=2) + "\n")
build_site.build(catalog)
print(f"ok: {len(catalog['connectors'])} connectors")
