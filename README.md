# Bible Deep Dive — Document Set

*Nine-document research corpus. Last rebuilt September 2026.*

## The two formats, and why it matters

**`.md` files → put these in Project knowledge.** Plain text. Claude reads them cleanly and searches them well.

**`.html` files → do NOT put these in Project knowledge.** They are for *reading* — bookmark them or keep them in a folder. Each one is 60–80% invisible markup (styling, scripts, tooltips). Putting them in Project knowledge fills it with code instead of content and makes searches worse, not better.

The Markdown is canonical. `scripts/build-readers.mjs` deterministically generates all nine reader HTML files, and CI rebuilds them and rejects any committed-reader drift. The reader-sync validator provides an additional structural check for audit cards and checked dates.

## Attribution markers

Attribution markers distinguish source-backed statements, AI reasoning and owner observations:

- **⟨DOCUMENTED⟩** — a named scholar in a named publication. Checkable.
- **⟨INFERENCE⟩** — legacy Claude reasoning; **⟨INFERENCE — ChatGPT⟩** identifies newer ChatGPT reasoning. Neither is evidence of a published conclusion or owner endorsement.
- **⟨YOURS⟩** — your own observation, kept because it survived scrutiny.

Audit entries also carry a `CHECKED` date. Anything without one has not been verified.

**Honest limitation:** the older sections of the Study Notes and Observations predate this convention and are a genuine mix of your notes and Claude's earlier framing. They cannot be cleanly separated after the fact, and each document says so at the top. Everything written from 7 August 2026 onward is marked.

## The documents

| # | Document | What it holds |
|---|---|---|
| 1 | **Study Notes** | Findings and textual analysis from the reading, with audit corrections filed inline beneath the claims they revise |
| 2 | **Observations** | Reading observations, common claims, contextual notes, and questions for conversation |
| 3 | **Historical Framework** | Chronology, historical context, how evidence works, and commonly misstated claims |
| 4 | **Sources & Primary Texts** | What each primary source says, with links to free full texts |
| 5 | **The Strongest Case** | Theologians and apologists worth engaging, plus how the literal/allegorical switch works |
| 6 | **Translations** | Translation philosophies, committee bias, and where versions diverge |
| 7 | **Method & Reference** | Survey method, where to look things up, audit-status tracking, and the reading timeline |
| 8 | **Glossary** | Every technical term in plain English |
| 9 | **Cited Persons** | A source-orientation index showing who cited people are, their positions, and flags requiring verification |

### Personal reflection companion

- **Personal Belief History** — `Personal_Belief_History.md` / `personal-belief-history.html` reconstructs what the user actually remembers believing at different life stages while preserving unknowns. It is **not part of the nine-document research corpus**, is not evidence for or against a religious claim, is excluded from the app dataset, and is deliberately excluded from the scholarly cross-document search index.

### Additional research modules

- **Cursing, Cussing & Classism (unpublished research)** — [Issue #234](https://github.com/imanisworld/religion-knowledge/issues/234) records 14 research passes into language history, biblical speech categories, class/status, profanity legislation, court fines and punishment, wages, and remaining source disputes. [Research-control files](research/cursing-classism/README.md) merged via [PR #246](https://github.com/imanisworld/religion-knowledge/pull/246), including **355 Buckinghamshire name appearances** with unverified person linkage. **There is no public article or Search module yet**; the general consolidation freeze still applies. See [remaining tasks](research/cursing-classism/TODO.md).

- **Gender Over Time** — [readability PR #248](https://github.com/imanisworld/religion-knowledge/pull/248) merged and successfully deployed (neutral light/dark palettes, larger text and textual evidence labels). [Draft QA PR #251](https://github.com/imanisworld/religion-knowledge/pull/251) has passing laptop/phone browser checks and screenshots; **manual visual review remains open**. `research/gender-over-time/index.md` / `gender-over-time.html` tracks culture- and period-specific sex/gender classifications, intersex history, eunuchs, religious roles, reproduction, family status, and law. It is intentionally **outside the nine-document core corpus** during the consolidation freeze. Structured starter records live at `research/gender-over-time/records.json`. It is visible in the deployed research library and the root cross-document Search index, but remains outside the app dataset. **Patterns & Synthesis** is also indexed in Search and available as a separate research reader.

- **Translation Evidence** — `research/translation-evidence/index.md` / `translation-evidence.html` adds source-backed comparisons of original language, English rendering, manuscript variation, publisher revisions, and unknown motives, without duplicating the core Translations essay. Search-indexed and deployed as a research module.
- **Biblical Prophecy Audit** — `research/prophecy-audit/index.md` / `prophecy-audit.html` contains 65 source-linked cases across eleven batches (all 65 reviewed case by case by an AI assistant, not by an independent specialist; the owner accepted the documented limits in place of outside review); the original fifty-locus research seed is fully mapped while wider discovery remains open linking earlier text, historical context, later claimed fulfillment, independent corroboration, and evidence limits. Structured cases in `records.json` and a fixed research expansion queue; included in Search and deployed readers, outside the frozen nine-document corpus. See [current status](research/prophecy-audit/STATUS.md), [remaining tasks](research/prophecy-audit/TODO.md) and [source-review notes](research/prophecy-audit/REVIEW.md).
- **Illness Explanations** — `research/illness-explanations/index.md` / `illness-explanations.html` compares divine punishment, spirit affliction, ritual impurity, contagion, ancient physicians and germ theory. The 13 claims received AI review with qualifications; outside specialist review was waived for this bounded release and the remaining primary-language, Mari tablet and paywalled-source gaps are disclosed. Included in Library and Search, outside the nine-document core and app dataset.

- **Law & Covenant** — `Law_and_Covenant.md` / `law-covenant.html` covers Torah and *berit*, the biblical covenants, Second Temple evidence (4QMMT, covenantal nomism and its critics), Paul's law texts, the main interpretive camps, and Christian continuity frameworks, with four checked audits. It is **outside the nine-document core corpus** and the app dataset: it is generated by `scripts/build-readers.mjs` (so `build-readers` now writes nine files: eight corpus readers plus this module), appears in the reader switcher and the Search index, and consolidates material already in Study Notes §1.5, §9.5, §9.6.3 and Observations §22.9 rather than opening a new research front.

### Two corpus scopes

- **Research corpus:** nine Markdown documents / nine reader HTML documents, including `Cited_Persons.md`.
- **App dataset:** eight canonical sources. Cited Persons is intentionally excluded: its complete 365-name control pass currently classifies 194 entries as documented and 171 as unresolved, and including the index would duplicate person descriptions while presenting unresolved reference leads as app-ready data.

## Reading order for the HTML set

Open `master-notes.html` first. The research readers share the Documents switcher, while public navigation links Library, Search, Religion & Law, and History. The structured review workspace remains available at `/app/` by direct URL; removing its prominent navigation does not restrict access.

## Standalone app bundle

`npm run build:standalone` generates `dist/religion-knowledge-standalone.html` for offline / no-server use. The generated 4+ MB bundle is intentionally not committed; CI builds it to verify that generation still succeeds.

## Current status

- **Current checkpoint / remaining work:** [STATUS.md](STATUS.md) and [TODO.md](TODO.md) record completed site UI improvements (#210 typography/tables, #235 bounded navigation, #248 deployed Gender colors/labels). The outstanding item is **visual review of what was implemented**, not an automatically required second redesign ([UI review record](docs/ui/gender-over-time-followup.md)); source-gated research remains tracked separately.
- **Consolidation freeze:** the whole-document reader generator is now committed and CI-gated, but 171 Cited Persons entries remain unresolved. Keep major expansion paused while those source gaps and the remaining control-layer work are addressed.
- Audit: Study Notes queue closed — 11 of 11 complete (§11.2). Observations queue in progress — see Method & Reference §4.
- Reading: Old Testament complete; New Testament through Acts; Pauline epistles in progress (Acts → Galatians → Romans → Corinthians).
- Standing method at Study Notes §11.1 — applies to everything.

## Development and maintenance

Use [the shared integration and maintenance guide](docs/DEV_INTEGRATION.md) and [agent rules](AGENTS.md). Development work targets `dev`; production promotion is separate.
