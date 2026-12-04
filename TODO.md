# Repository To-Do — verified working queue

**Checkpoint:** 20 October 2026 (US Eastern) · [Status](STATUS.md) · Canonical branch: `main`

This lists **work still open**, not a request to reopen deployed fixes. Review the current `main` before each branch; respect the general research consolidation freeze and the narrow, separately authorized releases. GitHub workflow success does **not** substitute for manual visual review or historical source verification.

## Active completion track — Religions & Traditions (4 December 2026)

Owner requested completion of existing research before new expansion. Continue [draft PR #257](https://github.com/imanisworld/religion-knowledge/pull/257); see [batch register and exact source gaps](research/traditions/RESEARCH_STATUS.md). This track does not cancel the separate UI and other research queues below.

- [x] Record batches 01–05: comparison calibration; Bosman source locators and editions; Rattray/Opoku/Platvoet disagreement; K'iche' translated maize passage, object-specific evidence and documented modern research; Ugaritic dating alternatives and KTU 1.6 III.
- [x] Batch 06: source-check Ugaritic divine assembly (KTU 1.2 I 19–28) and ritual texts (KTU 1.40 / RS 1.002 and KTU 1.41 / RS 1.003); translations/OCR examined, page images unavailable. Preserve disputed chronology, distinguish literary and prescriptive evidence, and carry forward previous KTU 1.6 findings.
- [x] Reconcile current main and preserve both December audit checkpoints; integrate 12 scoped findings and matching registry entries into the three existing tradition records on draft #257. See `edceaee2` and the module checkpoint.
- [x] Add source-provenance and uncertainty regression tests; timeline and governance workflows passed on integration commit `edceaee2`.
- [x] All three workflows passed on `39f087a`; release source recheck found and corrected the Pardee translation locator (p. 65). Exact checks and limitations recorded in module status.
- [ ] Recheck CI on new corrected head, independent/release review, source-access exceptions and human visual acceptance before merge/deploy.
- [x] Inventory remaining 24 existing profiles in eight groups; see module status. Groups 07–09 draft integrated; next group 10: Mexica, Inca, Guarani.
- [x] Group 07: integrate seven qualified Aksum/Kongo findings with original staged records unchanged; exact source/remaining gaps recorded in batch 07. Verify new CI and review before release.
- [x] Group 08: nine scoped Kongo/Antonian/Ifá findings and registry entries integrated; date semantics corrected. See batch 08; fresh CI and release gates pending.
- [x] Group 09: integrate nine qualified Fon/Shona/Yahwism findings; preserve source gaps and prior drafts. See batch 09; fresh CI pending.
- [ ] Complete finite evidence batches and track each field's disposition (supported, corrected, disputed, blocked, not applicable). Recover existing #196 comparison grids in parallel if originals accessible; compare scoped findings instead of creating another overlapping reader.
- [ ] After every batch, update the module status, relevant root status/TODO and issue/PR handoff. Report checked vs discovered sources, precise gaps, commit/PR and integration state; do not erase earlier decisions or duplicate work in another branch. Check live main and existing PRs before edits.

## Research accuracy audit — carry-forward queue (4 December 2026)

Completed audit passes (do not restart the same review):

- [x] Pass 01 — canonical registry recount and four historical foundations findings: [#258](https://github.com/imanisworld/religion-knowledge/issues/258).
- [x] Pass 02 — targeted Historical Framework chronology/archaeology review and eight correction items: [#259](https://github.com/imanisworld/religion-knowledge/issues/259).
- [x] Pass 03 — targeted witnesses/manuscripts/canon/comparative history review and reasoning findings: [#260](https://github.com/imanisworld/religion-knowledge/issues/260).
- [x] Pass 04 — Josephus, Quran transmission, imperial church and patristic source checks: [#263](https://github.com/imanisworld/religion-knowledge/issues/263).
- [x] Pass 05 — historical examples, bias and direct textual error: [#266](https://github.com/imanisworld/religion-knowledge/issues/266).

Remaining work (not yet corrected or certified):

- [ ] Implement bounded corrections from #258–#260, #263 and #266, reconciling overlapping claims across source Markdown and registry; preserve existing attribution and source uncertainty. Verify sources at the level required by research governance before changing claim status. Rebuild affected reader/search/app artifacts as applicable and pass CI through a PR. Track implementation separately from audit completion; do not close issues on issue creation or search-only evidence.
- [ ] Finish remaining specific source gates listed in #260, #263 and #266; prioritize implementing already supported fixes, including the direct Lev 19:18–19 error, before expanding the audit backlog. Coordinate with website audit AUD-013/014/016; preserve concurrent work. Continue remaining chronology and targeted Method & Reference checks. Do not repeat the five completed targeted passes or the completed Cited Persons triage of 171 unresolved entries.
- [ ] Audit Sources_and_Primary_Texts.md, then Translations.md, Study Notes, Observations (including legacy attribution ambiguity), The Strongest Case and remaining specialist modules. Apply symmetric standards to religious and skeptical claims; preserve personal reflections as personal, not facts.
- [ ] For each subsequent audit or implementation batch update STATUS.md and this queue together, link evidence/issue/PR, record remaining gates and merge/CI/deployment state separately. Check current main before edits and preserve unrelated completed work, including #248 UI and existing consolidation freeze. Do not treat audit as permission to publish new research.

## Priority 0 — December website audit defects and carry-forward

**Website implementation checkpoint (4 Dec 2026):** #265 merged at `7933379aa3c90778074ee160e5695ea635551845`; its exact head `ca491725` passed [full corpus/Chromium validation](https://github.com/imanisworld/religion-knowledge/actions/runs/47377718614) and [research governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47377718480). AUD-013/014 pilot complete on main for Observations §12.4 only. Deployment/live visual acceptance not yet verified; other mapped sections remain open. AUD-015 follow-up: targeted full label scan found 143 malformed leading labels in Observations (135 outside audit/history, 8 inside preserved disclosures). Candidate branch `audit/visible-labels-20261204` repairs the 135 public-facing labels in the generator, regenerates the affected reader and 48 search entries, preserves exact audit/history HTML, canonical Markdown and pilot search record, and adds regression tests. This is a bounded presentation-only repair; the 8 archived labels and source-level cleanup remain open. Full CI required before merge. Do not restart either completed scan.

**Pilot validation checkpoint (4 Dec 2026):** #265 head `3db0ad50` passed [corpus validation](https://github.com/imanisworld/religion-knowledge/actions/runs/47375380957) and [research governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47375380738). Concurrent accuracy passes 04–05 merged via #267 (`9cf998b1`); reconciled STATUS/TODO without dropping either workstream. Added a dedicated browser regression for the corrected Search card, section deep link, default closed historical/audit disclosures, expansion and theme toggle on laptop and phone. The prior CI pass does not certify this new head; integrated CI and browser results required before merge. Human screenshot/live visual review remains separate. Other corrected sections and AUD-015 remain open.

**Pilot follow-up — 4 Dec 2026:** #262 merged at `6f46c226`; #265 retargeted to main, still draft. Candidate adds explicit `correctionStatus` for §12.4, visible Search result label independent of snippet truncation, direct section-anchor navigation without global highlight jumps, and dedicated regression CI step. This is scoped to the mapped section; ordinary results retain their current behavior. Targeted source/index consistency checked. Full generation, CI and rendered browser confirmation remain gates. No new historical claims, audit deletions, or publication-status changes. Do not expand the pilot before these gates.

**Implementation candidate (4 Dec 2026):** AUD-013/014 bounded pilot for Observations §12.4 on branch `audit/corrected-first-pilot-20261204`, stacked on reconciled handoff #262. The reader generator applies an explicit section mapping: current disputed interpretation first, superseded wording in a closed historical disclosure, existing dated audit unchanged. Search uses only that current summary with a flag. Canonical Markdown and normalized app data unchanged. Generated reader/index prepared deterministically from the baseline with matching transformation; regression tests added. Full Node CI, browser testing and review still required; no merge/deploy/visual verification. Other sections and multiple-audit mappings remain open. Do not generalize blindly or restart this pilot.

See [detailed findings, evidence and acceptance criteria](docs/ui/website-audit-20261204.md).

- [x] Baseline inventory, editorial scan across 16 documents, triage of 73 priority Study Notes/Observations candidate lines and static inspection of 40 Comparison Tables local links. Do not restart those completed inspection passes on unchanged content.
- [ ] AUD-013/014: corrected-first reader presentation and correction-aware Search. Retain original claims in historical audits, preserve anchors and statuses; begin with Observations §12.4 and add regression checks before generalizing.
- [ ] AUD-015: repair malformed labels in canonical Markdown, regenerate readers/index/data as applicable, run reader-sync/parser tests.
- [ ] AUD-016 and targeted editorial/accuracy handoff: adjudicate unsupported predictions and categorical or argumentative language; keep owner observations and quotations intact. Coordinate with the separate accuracy/bias review rather than duplicating source checks.
- [ ] AUD-009: integrate approved public Catalog and Traditions in Search, with evidence status; do not include internal or personal reflection data. Reuse current catalog/traditions work.
- [ ] Reconcile existing #245/#220/#196/#95 and draft #257; retain the Timeline publication boundary and unresolved-source gates. No duplicate teaching/comparison batch.
- [ ] Verify rendered mobile/desktop, both themes, and dynamic/external links when accessible. Existing Gender UI acceptance and QA-only #251 remain open below. Do not redo merged #210/#230/#235/#248.
- [ ] Update STATUS, this queue and the detailed audit record with every material change and exact verification evidence; reconcile current main and pass integrated CI before implementation merges. Record deployed and visually verified separately.

## Priority 1 — close remaining *review* of implemented Gender Over Time UI

**Already implemented, not a fresh build queue:** [PR #210](https://github.com/imanisworld/religion-knowledge/pull/210) improved fonts/table readability across the website; [PR #235](https://github.com/imanisworld/religion-knowledge/pull/235) added section-by-section and case-by-case pagination for Gender Over Time and related research pages; [PR #248](https://github.com/imanisworld/religion-knowledge/pull/248) delivered accessible, neutral light/dark colors, larger case text and clear evidence labels and was deployed. The owner thought the UI work was already done, which these merges confirm. The status incorrectly duplicated this work as an unimplemented redesign in PR #254.

- [x] Implement shared accessible typography, mobile tables and readable table style: **merged #210**.
- [x] Replace endless scrolling on specialist research pages with bounded section/case navigation and preserve deep links: **merged #235**.
- [x] Implement neutral, high-contrast Gender Over Time readability improvements: **merged/deployed #248**, [deployment run 39524339537](https://github.com/imanisworld/religion-knowledge/actions/runs/39524339537).
- [x] Build separate automated laptop/phone, light/dark UI checks and generate four screenshots: [draft QA PR #251](https://github.com/imanisworld/religion-knowledge/pull/251), [passing test run](https://github.com/imanisworld/religion-knowledge/actions/runs/39525306997). Creating tests is completed; **PR #251 itself is still unmerged**.
- [ ] **Review actual screenshots / live page** to understand the owner's feedback that the differences were hard to recognize; check both modes and viewport sizes, text labels, cards, navigation and overflow. This is visual acceptance, not an instruction to redo the design.
- [ ] Review/merge **QA-only PR #251** after manual screenshot verification and current-main reconciliation; preserve the released #248 layout and its current palette.
- [ ] **Only if an actual problem remains after comparing the implemented page**, scope a specific follow-up UI change and seek owner feedback on the result. Do not invent or automatically reopen a general redesign task.

[UI implementation and feedback record](docs/ui/gender-over-time-followup.md).

## Priority 1B — post-deployment website spot-check

- [x] Deploy compact document switching, Cited Persons alphabet paging and specialist bounded navigation: merged [PR #230](https://github.com/imanisworld/religion-knowledge/pull/230) and [PR #235](https://github.com/imanisworld/religion-knowledge/pull/235). Phone/laptop browser checks passed.
- [x] Exclude internal review, status and staging documents from the production research file bundle while preserving source data needed by readers (PR #235).
- [x] Confirm successful `main` checkpoint `fa8f1d2c` ([corpus CI](https://github.com/imanisworld/religion-knowledge/actions/runs/39526975598), [Cloudflare deploy](https://github.com/imanisworld/religion-knowledge/actions/runs/39527083916)).
- [ ] **User-led visual walkthrough in progress:** collect specific page/viewport/theme observations and screenshots. Test any reported navigation, evidence label, contrast or long-scroll issue before changing the existing design. See the implemented [Gender UI and review record](docs/ui/gender-over-time-followup.md); avoid reopening a general redesign without an identified problem.

## Priority 2 — source-gated Cursing / Cussing / Classism research

- [x] Record 14 research passes and primary/secondary-source limits in [Issue #234](https://github.com/imanisworld/religion-knowledge/issues/234).
- [x] Merge **research-only** Buckinghamshire transcription-control material (355 appearances, 32 candidate same-name groups): [PR #246](https://github.com/imanisworld/religion-knowledge/pull/246).
- [ ] Continue remaining source checks in the [topic-specific checklist](research/cursing-classism/TODO.md), including facsimiles, repeat identities, competing Christian readings, financial outcomes and class comparison.
- [ ] Prepare a clearly attributed draft historical synthesis **in research/backlog only**; distinguish documented cases, contemporary allegations, scholarly interpretation, and unresolved questions. Do not publish merely because the research data is on `main`.
- [ ] Obtain specific owner authorization / a scoped exception before creating or publishing a major new public reader, and enforce current-main source review and CI.

## Priority 3 — outstanding repository evidence and controls

- [ ] **Religious revelation, psychological experience and authority (comparative research):** Compare Paul's undisputed letters (especially 1 Corinthians 1–6, 14–15; Galatians 1–2; 2 Corinthians 12) with contemporary Jewish and Greco-Roman texts (Philo, Seneca, Josephus), earlier Hippocratic naturalistic accounts, and later criticism by Celsus as preserved by Origen. Examine genre, rhetorical conventions, reported visions, claims of revelation, corroboration, community recognition and authority over conduct; distinguish contemporary evidence from later reception. Review modern peer-reviewed research on religious experience and psychosis, including PMID 23224447 as a starting lead; distinguish clinical criteria from textual features and avoid retrospective diagnosis or assuming supernatural or pathological causes. Verify primary passages and scholarship, record contrary evidence and uncertainty, and keep synthesis in research/backlog pending the existing publication gates.
- [x] **Cited Persons first-pass triage complete:** All 171 unresolved entries were inventoried and reviewed at triage level in [merged PR #216](https://github.com/imanisworld/religion-knowledge/pull/216), with 14 batch files and a source-readiness register. **Do not restart the 171-entry triage.**
- [ ] **Cited Persons passage-verification gate (only where evidence is still missing):** The current canonical markers remain **194 documented / 171 unresolved of 365**. Follow the [existing per-person readiness register](docs/research/cited-persons-source-readiness-20261020.md) to finish exact original-author/page evidence or corrections; do not repeat completed scouting, source discovery, or recorded print checks. The older [PR #212](https://github.com/imanisworld/religion-knowledge/pull/212) is **closed/unmerged**. No promotion merely from a completed triage.
- [ ] **Prophecy Audit:** Follow the separate [21-lead discovery and original-text checklist](research/prophecy-audit/TODO.md). The 65-case bounded edition is already merged/deployed; new lead research remains source-gated.
- [ ] **Apocalyptic expectations and the continuing authority of Jesus's and Paul's teachings:** Cross-link the existing Prophecy Audit (especially Batch 10 and the related delay leads in `research/prophecy-audit/discovery-queue.json`) with the Gospel and Pauline Study Notes. Assess how first-century expectations of the kingdom, parousia, resurrection and the passing of the present world shaped advice on marriage, family, possessions, wealth, suffering and long-term planning (especially 1 Corinthians 7:25–35). Distinguish explicit textual connections from inferred motives; compare historical-critical and theological readings, time constraints, documented outcomes, and later reinterpretations. Evaluate what warrants applying context-dependent advice as timeless moral guidance. Reuse existing cases, complete relevant source checks, and keep new synthesis in research/backlog pending publication gates.
- [ ] **Illness Explanations:** Continue the module's unresolved [original-language, tablet and primary-study checks](research/illness-explanations/STATUS.md); do not restate the AI-reviewed edition as independent external verification.
- [x] **Religion & Law stack reconciliation prepared:** [Draft PR #240](https://github.com/imanisworld/religion-knowledge/pull/240) combines five unmerged state-research drafts, preserves existing Law & Covenant/Cited Persons/navigation changes, and passed both PR workflows on its last tested head. Test-only PR #236 is closed.
- [ ] **Religion & Law release gate:** Draft #240 is **behind latest `main` and reported unmergeable**, so resolve conflicts and rerun CI. Verify Montana original source passages and Texas §21.06-specific legislative motive; keep Texas outside A–E classifications pending evidence. Canonical dataset remains **39 records / 12 states**, **15/50 contexts**, **148 claim IDs**; proposed **59/16**, **50/50** and two new law IDs (150 if merged) are not live. See [Law research status](research/religion-law/README.md).
- [ ] **Operational hygiene:** Resolve legacy `wrangler.toml` deprecation safely, decide how to display commit/date identifiers on public pages, and prepare a versioned release only after documented quality gates. See [STATUS.md](STATUS.md).

**Not queued to redo:** Deployed UI/navigation changes in **#210, #230, #235 and #248**; completed 171-person first-pass triage (#216); Prophecy and Illness releases; or the already merged cursing dataset. **Visual acceptance and source-specific work remain open.** Do not assume another Gender redesign is required before reviewing actual observations.
