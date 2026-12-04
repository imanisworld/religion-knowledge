# CLAUDE.md — Bible Deep Dive

Instructions for Claude Code working in this repo. Read this before touching anything.

## What this is

A long-running critical study of the Bible and religious belief systems, approached historically and analytically rather than devotionally. The research corpus has nine cross-linked Markdown/reference-reader pairs. Eight canonical sources feed the app dataset; `Cited_Persons.md` is intentionally excluded while its entries remain under review.

Write for curious readers who may know nothing about the Bible, ancient history, or academic terminology. Use plain language without talking down to anyone. Be direct, preserve necessary uncertainty, and correct errors openly. Do not soften evidence to be agreeable. Past audits uncovered several real mistakes, so factual accuracy takes priority over confident-sounding prose.

**Current phase: consolidation.** The whole-document Markdown-to-reader generator now exists and is CI-gated, but 171 Cited Persons entries remained unresolved at the October 2026 control count. Do not add major new research sections until that verification queue and the control-layer debt are materially reduced. Corrections, source audits, reader synchronization, and control-layer work are allowed.

**Scoped release exception (owner authorization, 20 Oct 2026):** The bounded Biblical Prophecy Audit (PR #202) and Illness Explanations (PR #213) may progress through integration and publication with their AI-reviewed evidence limitations explicitly disclosed. Outside specialist review is waived for these two editions only. This does not relax source-attribution requirements, authorize unverifiable Cited Persons promotions on PR #212, or lift the general consolidation freeze for other new research. Preserve existing Traditions navigation and generated outputs, and require current-main reconciliation plus green integrated CI before each merge.

## Development integration and production promotion — owner direction, 4 Dec 2026

- `dev` is the shared integration branch. New implementation and research PRs target dev, based on its current head. Existing stacked PRs retain their dependency order until reconciled; do not merge duplicate branches or overwrite newer changes.
- Merge compatible changes into dev for integrated QA; incomplete/draft research remains explicitly labeled and publication-gated. Integration does not establish source verification, specialist approval, or permission to publish. Keep unpublished material out of public build outputs.
- Run corpus and governance checks on dev, then perform combined desktop/mobile and light/dark visual review, navigation and external source-link review, editorial/attribution checks, source/publication gates, and regression checks against the exact candidate. Fix findings in dev; record acceptance evidence and unresolved items in STATUS/TODO. Freeze a candidate commit for the promotion review.
- `main` remains the production branch. Only an explicit owner-approved release PR from dev to main may promote the reviewed candidate; require both current integrated checks and a release checklist. The existing main-only deployment trigger remains unchanged. No automatic promotion, direct main feature merges, or claims of live acceptance from CI. Administrative branch protection is a separate, unverified control.
- The repository is public. Dev is not a confidentiality boundary. Do not add private material or publish a hosted development Worker until access restriction and a distinct deployment target are verified. Until then, review the dev build locally (npm ci; npm run generate-records; npm run build:reader-site; serve dist/reader-site locally). CI validates dev without deploying it.
- Start new work from dev and read dev's STATUS.md, TODO.md, CLAUDE.md and detailed audit; also inspect main for concurrent changes and preserve all owner queues. Existing #274 and #280 implementations are included in the initial dev candidate with commit ancestry retained. Their PRs are not a production release. Coordinate #281, #257, #251, #250 and #240; integrate in dependency order after scope/conflict checks; do not automatically merge the older law stack #218/#219/#221/#223/#225 or publish gated claims.


**Recurring editorial and link controls (owner direction):** Run the existing integrated corpus checks, including reader/source sync, corrected-first output, label repair, Search discovery, Law routes, source identity, contrast, local links and browser tests. New `tests/search-destinations.test.mjs` hard-checks each generated Search result's file, anchor or explicit Law route. `python3 scripts/audit-site-quality.py` inventories all built HTML/Markdown/JSON public references and flags formulaic contrasts and malformed leading labels in eligible rendered copy. Quotes, code, hidden/archive disclosures and scripts are excluded from editorial scanning, not from evidence review. Findings are candidates, not verdicts; no global rewriting or deletion of warranted distinctions. Use stable finding IDs and `--baseline <previous inventory>` for delta review; close/retain reasons per reviewed finding, review new/changed findings before promotion. Separate dev-push external-link workflow checks all deduplicated HTTP targets with bounded concurrency and records redirects, missing candidates, restrictions, inconclusive statuses and unchecked coverage. If an interrupted audit leaves gaps, use `--network --start N --limit 300` or rerun the full inventory on the frozen candidate; confirm missing links manually and preserve original citations. Reachability does not establish source identity, full-text access, passage support or claim accuracy. Never check untrusted PR URLs with production credentials; no production deployment from these checks. No automated visual, historical or editorial sign-off. Before production promotion record full external-link coverage, disposition of new editorial findings and human visual review for exact candidate.

## Continuous research execution — all agents

**Continuous research execution — all agents (owner direction, 4 Dec 2026):** Work autonomously through the current shared queue in substantive batches, not one answer or one approval request per finding. Before each batch read latest dev TODO/STATUS/CLAUDE and related issues/PRs, compare main for owner additions, and claim a non-overlapping scope in the shared coordination issue #284 or the owning issue. Continue through independent tasks when a particular source is blocked; record precise access gaps, never invent evidence. Commit durable research notes, source locators, and TODO/STATUS/module checkpoints to a scoped branch and open/update a PR targeting dev; reconcile concurrent changes, validate the exact revision using existing applicable checks, and integrate only when the existing gates permit. Release the claim and move to the next unclaimed task. Use the repository's existing evidence/change checklist and publication controls; no direct main writes, automatic production promotion, private material, invented completion or bypass of review. Stop for actual authorization/credential/access/merge-conflict blockers that prevent all remaining safe work, exhausted execution limits or an empty eligible queue, not routine transitions. At any stop, leave a GitHub checkpoint identifying the last verified commit, completed scope, unresolved items and exact next action. This is a workflow instruction, not proof that an external service is connected or scheduled.

## Repeatable integration safeguards

Use [docs/DEV_INTEGRATION.md](docs/DEV_INTEGRATION.md) for future updates. Use the registry helper and unified regeneration, exact revision artifacts, and current dev ancestry. Preserve review gates and other agents' work.

**Review carry-forward:** maintain `docs/ui/site-quality-review.json` for exact editorial IDs and external URLs. Report prior dispositions alongside current findings; do not suppress new failures or certify source support based on reachability. A changed editorial fingerprint requires review; retained quotations and owner wording need not be rewritten. Preserve historical source citations until exact replacements are established.

## Current website audit / agent carry-forward (4 Dec 2026)

Before opening a new branch or changing public content, read [STATUS.md](STATUS.md), [TODO.md](TODO.md) and [the December website audit](docs/ui/website-audit-20261204.md), then check current dev, production main, and related active PRs. Continue the existing queue rather than repeating completed baseline scans, research triage, or merged UI changes. Update the three tracking records with every material change, including exact commit/PR, what was implemented, validation evidence, blockers and remaining work. Never label a draft, CI pass or prior deployment as current visual acceptance.

Current priority: AUD-013/014, corrected-first reader presentation and correction-aware Search. The original claims, audit dates, attribution, source qualifications and audit trail remain preserved in canonical Markdown under convention 3 below. Public presentation should lead with the reviewed current conclusion and clearly label historical superseded statements; Search should not surface a known superseded claim as current. Implement this in the generators with regression tests, not by manually editing generated HTML or erasing historical records. Where multiple audits or unresolved claims prevent a safe current conclusion, retain uncertainty and require an explicit reviewed mapping.

Follow the existing plain-language rule; remove formulaic contrasts and AI commentary without altering quotations or substantive scholarly distinctions. Coordinate accuracy/bias review for claims requiring new evidence. Preserve #210/#230/#235/#248; #251 is QA-only, and #257 already carries an internal tradition-teachings/comparison batch. Retain consolidation freeze and publication gates. No automatic Timeline publication, data promotion, or second redesign.

## Repo structure

```
*.md                          source of truth — edit these
scripts/build-readers.mjs     generates all nine reader HTML files
scripts/build-search-index.mjs generates search-index.json from the readers
scripts/build-reader-site.mjs builds the deployable site
*.html                        GENERATED — never edit by hand
```

## Build

```bash
npm ci
npm run build:readers -- --output .
npm run build:search-index
npm run generate-records
npm run build:standalone
npm run build:reader-site
```

The reader build numbers and IDs headings, converts `#### ⚑ AUDIT` blocks into collapsible cards with status badges, preserves explicit section links, inserts configured cross-document “Connects to” blocks, and generates the sidebar navigation. Bare `§X.Y` text is not auto-linked because a section number alone does not identify its owning reader.

## Verifying a build

Always check for broken anchors after building:

```python
from playwright.sync_api import sync_playwright
with sync_playwright() as p:
    b = p.chromium.launch()
    for f in ['master-notes','field-guide','history','sources','other-side','translations','method-reference','glossary']:
        pg = b.new_page(); pg.goto(f'file://{PATH}/{f}.html'); pg.wait_for_timeout(1500)
        bad = pg.evaluate('''() => [...document.querySelectorAll('a[href^="#"]')]
            .map(a => a.getAttribute('href'))
            .filter(h => h.length > 1 && !document.getElementById(h.slice(1)))''')
        print(f, bad or 'ok')
```

## Non-negotiable conventions

### 1. The scholarly survey method

Follow the corrected canonical method in [Method & Reference §1](Method_and_Reference.md#1-scholarly-survey-method-mirrored-from-study-notes-11) and the [research change checklist](docs/research/RESEARCH_CHANGE_TEMPLATE.md). Record actual access, exact source/edition/locator and limits; search is discovery, not verification. Assess disciplinary context where supported, give competing views appropriate to evidence, distinguish dates and actual source dependence, and apply the same evidence standard to critical and religious claims. Unresolved evidence is a legitimate conclusion. Do not infer an author's motives or identity from a rendering, affiliation or conclusion.

### 2. Attribution markers

- `⟨DOCUMENTED⟩` — attributed source claim, not certification of its truth.
- `⟨INFERENCE⟩` — project reasoning, with evidence and assumptions stated separately.
- `⟨YOURS⟩` — recorded owner observation; never infer authorship from mixed legacy prose.

For new/changed registry entries use the evidence contract described in the research README. Keep source-access and status distinct; record incomplete or conflicting evidence rather than promoting it. Preserve archived claims and corrections; update every linked current location.

### 3. Audit format — never overwrite, always append

Original claims are preserved verbatim. Corrections go beneath them as a `#### ⚑ AUDIT — <title>` block, immediately after the section being corrected, followed by `---`.

Required fields, in order:

```markdown
#### ⚑ AUDIT — Short Title

`CHECKED <D Mon YYYY>`

**AS RECORDED:** the original claim, verbatim, with its section reference

**STATUS: Holds / Overstated / Collapses** — one line

**AUDIT**

Named scholars on every side with camp labels. Strongest traditional case included.

**CORRECTED:** *the version that survives, in italics*

**WHY IT LOOKED RIGHT** ⟨INFERENCE⟩**:** what made the original framing attractive
```

The status word drives the badge colour, so it must appear in the STATUS line. `CHECKED` is parsed out and rendered as a date chip — omit it and the audit shows as unverified.

The `WHY IT LOOKED RIGHT` field is the point of the whole exercise. It tracks the pattern of error, not just the error.

### 4. Editing rules

- Edit `.md` only. HTML is generated.
- Adding a section changes the numbering. `scripts/build-readers.mjs` derives IDs from heading numbers (`## 3.2 Foo` → `id="s3-2"`), so renumbering can break every `§3.2` link. Run the anchor and reader-sync checks after structural edits.
- Add technical terms to `Glossary.md`, then regenerate the readers and search index.
- Cross-document links live in `RELATED_BY_DOC` in `scripts/build-readers.mjs`, keyed by output filename.

## Outstanding work

### Task 0 — CLOSED

The original `build.py` and `glossary_data.py` scripts were never committed and are lost. They have been replaced by `scripts/build-readers.mjs`, which generates all nine checked-in reader files from the canonical Markdown. CI regenerates the readers and fails on drift. Do not resume direct HTML maintenance.

### Task 1 — finish the audit queue (the main job)

Seven of roughly thirteen claims are audited. Remaining, from `Bible_Deep_Dive_Master_Notes.md §11.2`, in priority order:

1. Luke softening Roman culpability (§6.3) — medium exposure. Defensible but with real pushback in the literature.
2. Matthew's use of prophecy (§6.2) — the mechanism is well documented; "retrofitted" is loaded framing and should be tested.
3. Isaiah 7:14 — almah / parthenos (§2) — expected to hold, but the conservative counterargument has never been recorded. Cross-reference `Translations.md §5`, which already covers the translation history.
4. Galatians 2 vs. Acts 15 contradiction (§9.3) — real; the degree is argued.
5. Markan priority (§6.1) — near-consensus, likely holds. Note that "most human Jesus" is interpretive gloss, not a finding.
6. ha-satan as adversarial role rather than cosmic villain (§1.3, §2) — expected to hold.

Each gets the full method above. Expect some to survive intact — record that outcome explicitly, since "holds" is a real result and the badge exists for it.

> **Status note (7 Aug 2026):** items 1, 2, 4, 5, and 6 above have since been audited and inserted into `Bible_Deep_Dive_Master_Notes.md` (§11.1/§11.2 now read "11 of 11 complete, queue empty"). Item 3 (Isaiah 7:14 — almah/parthenos) was not part of that batch and is still open.
>
> **Status note (11 Aug 2026):** item 3 (Isaiah 7:14 — almah/parthenos) has since been audited too, closing out Task 1 entirely — Study Notes §11.2 now reads "11 of 11 complete, queue empty," matching the other five. STATUS: Holds — 'almah does not mean virgin, but the "virgin" reading is not Matthew's invention; the Septuagint's parthenos rendering predates him by two centuries. Named sources: Hans Wildberger [CRITICAL], Alec Motyer [CONSERVATIVE-EVANGELICAL]. This correction was also missing from `README.md` and `Method_and_Reference.md` §3, both of which still listed the Study Notes queue as partially open — both corrected in the same pass.

### Task 2 — audit the Observations

`Field_Guide_Conversation_Reference.md §8.4` lists twelve unaudited sections. Two are flagged for early attention:

- §12.8 John 8:44 — must say anti-Jewish, not antisemitic. Antisemitism is a modern racial category (the term dates to 1879) and applying it to a first-century text is anachronistic; it invites a correction that discredits the surrounding argument. Run the case on reception history, which does not require establishing authorial intent. See `Bible_Deep_Dive_Master_Notes.md §8.5`.
- §13 Trinity / Nicaea — verify against `Historical_Framework.md §7`. Nicaea did not vote on the canon and did not invent Jesus's divinity. The documented history concerns an emperor convening a theological dispute, enforcing its outcome, and exiling dissenters.

> **Status note (7 Aug 2026):** the §13 Nicaea/canon mixup has since been corrected in `Field_Guide_Conversation_Reference.md`. §12.8 (John 8:44) is still open.

> **Status note (10 Aug 2026):** the rest of §13 has since been run through a full scholarly-survey audit — four `#### ⚑ AUDIT` blocks inserted at §13.2 (adoptionism-in-Mark: overstated, corrected), §13.3 (Nicaea attendance/dissent numbers: holds, strengthened with real figures), §13.4 (logical questions: overstated by omission — traditional/Chalcedonian answers were missing and are now supplied), and §13.5 (where high Christology comes from: overstated — the late-Hellenistic-import thesis was stated as settled when Hurtado/Bauckham's early-high-Christology case is the mainstream challenger). §12.8 (John 8:44) has since been audited too — terminology corrected to anti-Jewish (not antisemitic, an anachronistic modern racial category), the synagogue-expulsion explanation flagged as Martyn's contested reconstruction rather than settled fact, and the "Judeans" translation explicitly rejected as a fix, following the sourcing already established at `Bible_Deep_Dive_Master_Notes.md` §8.5. Both items originally flagged for early attention under Task 2 are now closed.

### Task 3 — retroactive attribution

`Bible_Deep_Dive_Master_Notes.md §0–§9` and `Field_Guide_Conversation_Reference.md §1–§17` predate the marker convention and are a genuine mix of the owner's notes and Claude's earlier framing. Both documents say so at the top.

Do not fabricate attribution. Where provenance is genuinely unrecoverable, leave it unmarked and leave the disclaimer in place. Where a claim is clearly sourced or clearly analytical, mark it. Accuracy beats coverage here.

### Task 4 — reading continues

Old Testament complete. New Testament through Acts. Currently in the Pauline epistles: Acts → Galatians → Romans → Corinthians.

Galatians, Romans, 1–2 Corinthians are all in the undisputed seven — this is Paul's own voice. The three-tier pseudonymity problem only becomes live at Ephesians and Colossians. See the audit under §6.5.

The live scholarly fault line for this stretch is the New Perspective on Paul — Sanders (1977), Dunn, Wright versus the traditional Lutheran reading. Worth a full survey entry when the reading reaches it.

Also pending from an earlier session: a Deuteronomy review.

> **Status note (7 Aug 2026):** a Galatians opening entry (§9.5, "The Angriest Letter in the Canon") has since been added to `Bible_Deep_Dive_Master_Notes.md`. Galatians 3 (the Abraham argument, the curse of the law, 3:28) and Galatians 4 (the Hagar/Sarah allegory) are queued as the next unit.

## Things that have gone wrong before — do not repeat

- Presenting a hypothesis as a finding. The eleph census argument was recorded as a critical finding. It is primarily an evangelical apologetic tool, and scholars applying the same method get answers spanning 5,550 to 72,000.
- Building a causal story on correlated facts. The delay-of-the-parousia thesis was stated as settled. It is a mid-twentieth-century framework that has been substantially dismantled.
- Repeating a misreading everyone repeats. Thucydides 1.22.1 was cited as licensing invented speeches. He claims fidelity to the general sense of what was said. Both sides misuse it.
- Assuming the "safer" correction is safer. Translating Ioudaioi as "Judeans" looked like a sharpening. Reinhartz and Levine argue against it, and it has been weaponised in a worse direction than the original.
- Citing unverified recall. Two claims were written from memory and flagged as unverified. One was later checked and turned out stronger than written; the other collapsed. Search first.

## Public-facing writing and readability

**Write so a reader unfamiliar with religion or history can understand the page.** Accurate research and plain English should coexist.

- Begin each page or section with the answer or a brief explanation of what the reader will learn. Use ordinary headings that name the subject.
- Prefer short, straightforward sentences. Explain specialized words the first time they appear (e.g., *monolatry*: worship of one god while recognizing others); retain original Hebrew/Greek and academic terminology where they matter to the evidence.
- Let readers see the essential fact, place, date, and significance first. Keep citations, interpretation, counterarguments, manuscript variants, and research-method detail available in a clearly marked second layer.
- Use a short introduction and clear column headings for comparison tables. Show units, regions, dating uncertainty and what each row represents. Large tables must work on a phone, with visible side-scroll guidance and accessible heading cells. Avoid dumping hundreds of rows without navigation, search or expandable sections.
- Use natural language: remove formulaic constructions such as **"it's not X, it's Y," "not just X," "more than just," "this isn't merely,"** and generic sales-style/AI-style grand conclusions. Rewrite them as positive, specific statements. Preserve quoted language, faithfully attributed positions, and analytical contrasts needed for accuracy.
- Do not pad pages with repeated warnings or slogans. Give a concise explanation of evidence status and point to fuller methods when the reader needs them. Explain terms like `claim`, `verified`, `publication`, `tradition` in context rather than expecting readers to know the internal database.
- Avoid over-designed cards, badges, controls, and decorative callouts. Choose a usable navigation flow, legible text, appropriate contrast and sufficient spacing.
- Keep distinctions between evidence, inference, faith claims, and unresolved points explicit. Never simplify away a source limitation or imply that a research check equals independent validation.
- A new public page should pass a **reader test**: Can someone explain what the page is about and how to use it within 15 seconds? Can someone find a specific person, culture, deity or religion on a phone? Are the links understandable? If not, simplify before publishing.

For internal audits, retain precise citations, scholarly positions and direct conclusions. Label opinion as opinion. If the best-supported finding conflicts with previous project claims, correct it openly.

---

## Note on mobile responsiveness (added 12 Aug 2026)

The original eight `*.html` reader files had a mobile breakpoint at `max-width:1080px` that collapsed the sidebar correctly, but several CSS rules inside the content caused horizontal overflow on phone screens. Fixed in PR #43 (merged 12 Aug 2026), applied uniformly to those eight files; `cited-persons.html` was added afterward and must satisfy the same responsive requirements:

- `.camp{white-space:nowrap}` → `white-space:normal` at mobile breakpoint. Some camp labels are paragraph-length strings; nowrap forced horizontal scroll.
- `.related a{white-space:nowrap}` → `white-space:normal` at mobile breakpoint.
- `.audit .atitle{min-width:14rem}` → `min-width:0` at mobile breakpoint.
- `td:first-child{white-space:nowrap}` → `white-space:normal` at mobile breakpoint.
- `#here` (section-name chip in the sticky toolbar) hidden at mobile breakpoint — was up to `max-width:20rem` and pushed the toolbar past screen edge.
- Added `#overlay` backdrop (semi-transparent, z-index:39) that appears behind the sidebar when open; tapping it closes the sidebar. JS updated to toggle overlay on menu button, dismiss it on overlay click, and clear it on TOC link click.

**Important for anyone changing reader presentation:** edit the CSS/HTML templates in `scripts/build-readers.mjs`, not the generated reader files. Mobile fixes must live in the generator or the next build will overwrite them.

`dist/religion-knowledge-standalone.html` is a separate build (generated by `scripts/build-standalone.mjs` from `app/`) and is already mobile-ready — no changes needed. It was designed mobile-first with `@media (min-width: 720px)` and `@media (min-width: 1024px)` breakpoints scaling up, verified at 375px and 390px with zero horizontal overflow (12 Aug 2026).


---

## Note on the current in-repo pipeline (added 7 Aug 2026)

The replacement reader pipeline is fully committed. `npm run build:readers -- --output .` regenerates all nine reader files from Markdown. CI performs that rebuild, fails on any reader diff, runs `npm run validate:reader-sync`, rebuilds `search-index.json`, and fails on index drift. `npm run sync:reader-audits` remains available for targeted audit-card work but is no longer the only synchronization control.

Separately, the mobile app has a fully committed and CI-enforced pipeline: `scripts/import/parse-markdown.mjs` → `scripts/import/generate-records.mjs` → `data/normalized/generated/records.*.js`, validated by `scripts/import/validate-corpus.mjs`, `scripts/import/validate-app-data.mjs`, `tests/parser.test.mjs`, and `scripts/test-browser.sh` on every PR and direct push to `main`. Its eight-source allowlist intentionally excludes Cited Persons. It recognizes the same `⟨DOCUMENTED⟩` / `⟨INFERENCE⟩` / `⟨YOURS⟩` markers and `#### ⚑ AUDIT` format.
