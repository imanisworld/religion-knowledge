"""Prevent indexed search-tool citation markup from leaking into public builds.

The legacy fingerprints are exact, temporary migration debt, not publication
permission. Remove the corresponding allowances when a research fix lands.
"""
import hashlib
import html
import json
import re
from collections import Counter

OPEN = re.compile(r"(?:<|\()cite\s+index\s*=", re.I)
CLOSE = re.compile(r"</cite\s*>", re.I)
SUFFIXES = {".html", ".md", ".json", ".js"}

def inspect(text, file):
    text = html.unescape(text)
    openings = list(OPEN.finditer(text))
    result = []
    for i, match in enumerate(openings):
        limit = openings[i + 1].start() if i + 1 < len(openings) else len(text)
        end = CLOSE.search(text, match.end(), min(limit, match.end() + 4096))
        fragment = text[match.start():end.end() if end else min(limit, match.end() + 160)]
        digest = hashlib.sha256(" ".join(fragment.split()).encode()).hexdigest()
        result.append({"file": file, "line": text.count("\n", 0, match.start()) + 1, "fingerprint": digest})
    return result

def scan_public(root):
    findings = []
    for path in sorted(root.rglob("*")):
        if not path.is_file() or path.suffix.lower() not in SUFFIXES:
            continue
        text = path.read_text(encoding="utf-8")
        file = path.relative_to(root).as_posix()
        findings.extend(inspect(text, file))
    return findings

def evaluate(findings, allowances, strict=False):
    observed = Counter((f["file"], f["fingerprint"]) for f in findings)
    allowed = Counter()
    for row in allowances:
        key = row["file"], row["fingerprint"]
        count = row["count"]
        if key in allowed or not isinstance(count, int) or isinstance(count, bool) or count < 1:
            raise ValueError("Invalid or duplicate citation-markup allowance")
        allowed[key] = count
    excess = observed if strict else observed - allowed
    stale = allowed - observed
    def rows(counter):
        return [{"file": file, "fingerprint": digest, "count": count}
                for (file, digest), count in sorted(counter.items())]
    return {"total": len(findings), "findings": findings, "unexpected": rows(excess),
            "staleAllowances": rows(stale), "strict": strict,
            "passed": not excess and not stale}

def check(root, baseline, strict=False):
    data = json.loads(baseline.read_text(encoding="utf-8"))
    if data.get("schemaVersion") != 1:
        raise ValueError("Unsupported citation-markup baseline")
    return evaluate(scan_public(root), data["allowances"], strict)
