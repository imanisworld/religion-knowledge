# Website audit — 4 December 2026

**Baseline:** [`58a4907`](https://github.com/imanisworld/religion-knowledge/commit/58a4907069079d1ea544992d02eda22357eacb93) (canonical main at inspection).
**Scope:** editorial, public presentation, information architecture and link coverage. This is a documentation handoff, not a source-level approval, implementation, live deployment or visual sign-off. The accuracy/bias workstream owns passage-level factual and interpretive adjudication.

## Completed inspection — do not restart unchanged work

- Inventory: 657 tracked files and 21 committed HTML pages; additional pages are generated at build time. The Timeline app is an internal prototype, not a production release.
- Screened 16 Markdown research/reflection documents for contrast constructions: 98 higher-priority candidate lines, 539 broader candidate lines. These are heuristic matches, not defect counts. Study Notes (20) and Observations (53) account for 73/98; reviewed those 73 candidate lines for triage. Do not rerun that same screening on the unchanged baseline as if it were new work. Remaining work is passage-specific disposition, fixes and a regression scan on changed files.
- Comparison Tables: checked 40 local links, including 25 static anchors and 4 anchors present in scripts; 2 dynamic hash routes require browser testing, 5 links to home/catalog/search require generated-site verification, and 4 other links target existing pages. No missing destination identified in that static sample. No sitewide live navigation pass claimed.
- Inspected reader generator, shared styles, Search generator, committed Observations HTML and committed search index. Confirmed defects below.
- Rendered desktop/mobile visual QA is still open: live inspection unavailable; no new browser run or screenshot sign-off. Existing October CI and deployment evidence is preserved in STATUS.md and docs/ui/gender-over-time-followup.md.

## Prioritized findings and disposition

| ID | Severity | Evidence / scope | Status and next action |
| --- | --- | --- | --- |
| AUD-013 | High | Observations §12.4, canonical Markdown L1007–1059; generated field-guide.html places the original failure claim before a closed `details.audit[data-status="overstated"]` correction. | Confirmed in source/output. Surface the existing corrected conclusion first; preserve original claim and dated audit verbatim in history. Start with an explicit tested example, then generalize only after checking multiple-audit and unaudited cases. |
| AUD-014 | High | search-index.json entry `field-guide.html#s12-4` repeats the superseded conclusion in its snippet and has `flag:false`. scripts/build-search-index.mjs truncates generic section text to 600 characters. | Confirmed. Search must index the current corrected conclusion and preserve evidence status; never silently present superseded claims as current. Verify generated index and rendered results, including audit-anchor navigation. |
| AUD-015 | Medium | 34 generated Observations paragraphs matched literal malformed emphasis for Commonly used for / What it actually says / Why it matters / Reference labels. Example §12.4, `**Why it matters: **`. | Confirmed sampled patterns in field-guide.html. Repair canonical Markdown and add generator regression tests; regenerate outputs. Count is a scoped pattern count, not exhaustive. |
| AUD-016 | High | Observations §21.6–21.7, L2320–2345 predicts an unperformed study's outcome and treats trainability as negating supernatural explanations. | Confirmed wording; hand off substantive scientific/philosophical review to accuracy/bias workstream. Mark hypothesis and uncertainty; do not assert a future result. |
| AUD-001 / 012 | Medium | Repetitive rhetorical contrasts, argumentative AI commentary, unqualified claims; candidate scan and triage above. | Open. Edit only after identifying attribution and evidence function. Preserve quotations, owner observations, warranted distinctions and audit history. |
| AUD-002 / 003 / 010 | High | 24/27 traditions lack checked public source-specific profile summaries per research/traditions/RESEARCH_STATUS.md; comparison hub lacks direct teaching/practice grid. | Existing issues #220, #196, #198 and draft PR #257 cover active research. Do not start duplicate research or publish draft material. |
| AUD-004 / 011 | Medium | site-shell.css L116–117 and L573–576: .7rem mobile navigation/badges, .68rem attribution marks (11.2/10.88 CSS px at 16px root). | Source-level usability concern, not measured accessibility failure. Inspect current rendered pages before any redesign. |
| AUD-005 | Medium | tests/public-links.test.mjs excludes external URLs and dynamic hash routes from static anchor resolution. | Confirmed test scope gap; test dynamic navigation and sample scholarly links without declaring external availability from static checks. |
| AUD-006 | Medium | STATUS.md records missing public commit/date identifiers and untagged releases. | Existing operational queue; retain. |
| AUD-007 | High | October visibility audit recorded 51 of 179 Timeline entity rows outside five catalog families. Current catalog generator includes a coverage disclosure. | Reconcile through existing #245; deliberate withholding is not automatically a bug. No blanket promotion. |
| AUD-008 | High priority decision | timeline-app/README.md explicitly identifies internal prototype; scripts/build-reader-site.mjs excludes its files. | Intentional publication boundary, not broken public route. Existing #95; owner decision and evidence gates before production. |
| AUD-009 | High | scripts/build-search-index.mjs DOC_META omits generated catalog and traditions profiles; global Search has separate Religion & Law handling. | Confirmed scope gap. Add source-status-aware public discovery after correction/search integrity work; keep internal data and Personal Belief History out of scholarly search. |

## Passage-specific editorial/accuracy handoff

Line references are for the baseline only; re-anchor after edits. Findings describe the language and evidentiary presentation, not independently verified historical conclusions.

- Observations §9.2 (L572): moral argument about eternal punishment; retain as an attributed argument or conversation prompt, not an empirical fact.
- §12.4 (L1007–1059): use the existing 12 Aug 2026 correction; original failed-fulfillment framing remains disputed. Do not repeat the completed scholarly survey solely to fix its visibility.
- §15.8 (L2036): “inverse proof” and DOCUMENTED marker on an interpretive synthesis require attribution/evidence review.
- §21.6–21.7 (L2320–2345): untested prediction, categorical trainability inference and assumptions about cross-cultural divine speech require review.
- §22 (L2341): “constructed to patch” imputes motive; distinguish history of the theological position from critique.
- Study Notes §5.2 (L321–334): categorical authorship, eyewitness and theological-origin statements require source review.
- Study Notes §9.5.3 (L824): remove conversational framing while retaining the actual distinctions among scholars.
- Editorial candidates include Historical Framework L33, L102; Method & Reference L49; The Strongest Case L99; Patterns & Synthesis L79, L87; Observations L350. Proposed positive phrasing must preserve evidentiary qualifications and attribution.

## Implementation sequence / acceptance

1. Corrected-first presentation + Search regression (AUD-013/014). Keep historical Markdown claims and dated audit records intact; select or explicitly designate reviewed current conclusions in the rendering/indexing pipeline. Avoid blind extraction of one audit paragraph as a replacement for all section context. Preserve existing anchors, badges, attribution, citations, and chapter navigation. Test multiple corrections, superseded/collapsed claims, unaudited sections and Search results. No direct generated HTML editing.
2. Repair literal Markdown labels (AUD-015); regenerate and verify readers, search index, normalized records and applicable standalone/site output. Check parser and reader-sync tests.
3. Targeted editorial changes; source-review handoff for substantive claims (AUD-016 and passage list above). Do not convert unverified hypotheses to conclusions.
4. Add approved public catalog/traditions discovery and links; reconcile #257, #220, #196, #245 before starting new work.
5. Visual acceptance of existing layout on desktop and phone, light/dark: typography, evidence labels, overflow, controls, keyboard navigation and usable deep links. Review previous screenshots and run current-main browser checks before narrowing any new design change.
6. Reconcile all generated outputs and current-main CI before merging implementation PRs; verify exact deployed commit and rendered behavior before marking fixed/verified.

## Preservation and agent handoff

- Read STATUS.md, TODO.md, CLAUDE.md and relevant open PRs/issues before changing a file. Record baseline SHA, changed paths, findings, completed checks, limitations, remaining tasks, PR/commit, merge/CI/deploy and visual status separately.
- Preserve merged UI improvements #210, #230, #235, #248; #251 is QA-only and remains a draft at inspection. No second generic redesign. Preserve prior Cited Persons triage #216, existing source gate, Law draft #240, and bounded Prophecy/Illness releases.
- Draft #257 (first passage-checked tradition teachings/comparison batch) is internal research only; its head at inspection was a755110bd4676d32f77627fa40661b879256388f. It advances #220/#196/#198 without closing them. Exact edition/folio, scholarly context, CI and owner gate remain; coordinate with that branch, never represent it as published.
- Consolidation freeze, research provenance, original audit trail and cultural permission boundaries remain in force. No research or UI implementation changed by this handoff.
- When work progresses, update this record and the central STATUS/TODO queue in the same change; mark findings as open, implementation candidate, merged, deployed or verified only with evidence. Reconcile other agents' changes against current main; carry forward earlier fixes and outstanding decisions, never replace the queue with a generic restart.

## Implementation candidate — AUD-013/014 pilot

**Implementation candidate (4 Dec 2026):** AUD-013/014 bounded pilot for Observations §12.4 on branch `audit/corrected-first-pilot-20261204`, stacked on reconciled handoff #262. The reader generator applies an explicit section mapping: current disputed interpretation first, superseded wording in a closed historical disclosure, existing dated audit unchanged. Search uses only that current summary with a flag. Canonical Markdown and normalized app data unchanged. Generated reader/index prepared deterministically from the baseline with matching transformation; regression tests added. Full Node CI, browser testing and review still required; no merge/deploy/visual verification. Other sections and multiple-audit mappings remain open. Do not generalize blindly or restart this pilot.

## Pilot Search interaction follow-up

**Pilot follow-up — 4 Dec 2026:** #262 merged at `6f46c226`; #265 retargeted to main, still draft. Candidate adds explicit `correctionStatus` for §12.4, visible Search result label independent of snippet truncation, direct section-anchor navigation without global highlight jumps, and dedicated regression CI step. This is scoped to the mapped section; ordinary results retain their current behavior. Targeted source/index consistency checked. Full generation, CI and rendered browser confirmation remain gates. No new historical claims, audit deletions, or publication-status changes. Do not expand the pilot before these gates.

## Pilot validation and browser regression

**Pilot validation checkpoint (4 Dec 2026):** #265 head `3db0ad50` passed [corpus validation](https://github.com/imanisworld/religion-knowledge/actions/runs/47375380957) and [research governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47375380738). Concurrent accuracy passes 04–05 merged via #267 (`9cf998b1`); reconciled STATUS/TODO without dropping either workstream. Added a dedicated browser regression for the corrected Search card, section deep link, default closed historical/audit disclosures, expansion and theme toggle on laptop and phone. The prior CI pass does not certify this new head; integrated CI and browser results required before merge. Human screenshot/live visual review remains separate. Other corrected sections and AUD-015 remain open.

## Merged pilot and bounded formatting follow-up

**Website implementation checkpoint (4 Dec 2026):** #265 merged at `7933379aa3c90778074ee160e5695ea635551845`; its exact head `ca491725` passed [full corpus/Chromium validation](https://github.com/imanisworld/religion-knowledge/actions/runs/47377718614) and [research governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47377718480). AUD-013/014 pilot complete on main for Observations §12.4 only. Deployment/live visual acceptance not yet verified; other mapped sections remain open. AUD-015 follow-up: targeted full label scan found 143 malformed leading labels in Observations (135 outside audit/history, 8 inside preserved disclosures). Candidate branch `audit/visible-labels-20261204` repairs the 135 public-facing labels in the generator, regenerates the affected reader and 48 search entries, preserves exact audit/history HTML, canonical Markdown and pilot search record, and adds regression tests. This is a bounded presentation-only repair; the 8 archived labels and source-level cleanup remain open. Full CI required before merge. Do not restart either completed scan.

## Second corrected-first batch

**Second corrected-first batch (4 Dec 2026):** AUD-015 visible-label repair #269 merged at `15afcb8cde789b88c61378a88fdf8f489d110c7e` after [corpus](https://github.com/imanisworld/religion-knowledge/actions/runs/47378338441) and [governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47378338504) passed. 135 visible labels repaired; 8 historical labels/source cleanup still open. #265 remains merged. Branch `audit/corrected-first-batch-02-20261204` adds explicit presentation-only mappings for Observations §§12.7, 12.10, 12.11, using the existing 12 Aug audits. Preserves original section prose, full audits, canonical Markdown, pilot and all other index entries. Three additional Search entries become correction-aware; four total if merged. Full-section drift guards require review when source changes; no blind promotion or new research claims. Targeted output comparison passed; full integrated CI, deployment and human visual acceptance remain separate. Do not restart previous fixes. Active accuracy implementation #268 overlaps STATUS/TODO and other source files; reconcile before merge; do not overwrite.

## Expanded correction batch and parallel queue reconciliation

**Expanded correction batch (4 Dec 2026):** #270 original head `f17137b8` passed [corpus](https://github.com/imanisworld/religion-knowledge/actions/runs/47379426263) and [governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47379426417). Reconciled both concurrent TODO additions (`22c46407`, `93293ea7`), preserving apocalyptic expectations and the public roadmap queue. Added four explicit reviewed-audit presentation mappings for §§12.2, 12.9, 12.12, 13.4 to the same PR, now seven additional sections (eight total including merged §12.4). Jeremiah §12.2 uses a distinct chronology-corrected label; the other three retain disputed-interpretation labels, with project inference distinguished. Preserved audit dates of 12, 13, 12 and 10 August respectively. Exact original section prose and dated audits remain intact; only four additional Search entries changed in this update. No canonical source or claim status promotion. Integrated CI must pass on this new head; prior passes do not certify it. Other complex/multiple-audit sections require individually reviewed mappings; avoid automatic replacement. Public roadmap is queued, not authorized for publication; do not duplicate the research workstreams.
