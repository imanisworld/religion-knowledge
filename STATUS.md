# Repository Status

**Canonical branch:** `main`  
**Authoritative deployment config:** `wrangler.jsonc` (supersedes `wrangler.toml` — see note below)  
**Last content audit:** 2026-09-26  
**Last research governance update:** 2026-10-20  
**Research edition:** pre-1.0 (versioned releases pending)

---

## Pauline reading and comparative research queue — 4 December 2026 (US Eastern)

**Owner-requested scope; planned, not researched to publication standard.** [TODO.md](TODO.md) now tracks the comparative study of love (1 Corinthians 13), the body/community metaphor and slavery (12:12–27; 7:20–24), alongside related questions about household holiness and inherited responsibility, bodily autonomy, sex/food restrictions, self-discipline, and gendered hair/head-covering conventions. Check Leviticus, Aristotle, Mozi and Seneca (Letters 47 and 95) against primary texts and relevant scholarship. Reuse existing Galatians 3:27–28 notes and comparative-teaching work (#245/#220/#196/#95; draft #257); no duplicate module or claim promotion. Existing revelation/psychological-experience and apocalyptic-expectations tasks remain separate, open, and cross-linked where relevant. The public roadmap is still queued; only public-safe status summaries may be considered for that page after its release gates. No research findings, registry changes, generated readers, or website publication are authorized by this backlog update. Preserve this entry and the corresponding TODO item during concurrent audit/implementation reconciliation.

---

## Active traditions completion work — 4 December 2026 (draft, not canonical)

[PR #257](https://github.com/imanisworld/religion-knowledge/pull/257) is the active continuation of #220, #196 and #198. Fourteen dated evidence batches are committed on its branch. **Latest candidate: 27 of 27 profiles expanded, 76 source-linked findings, 227 candidate registry entries; no merge or public deployment.** The October canonical publication counts below remain unchanged until an approved merge.

Resume from [the traditions research status and batch register](research/traditions/RESEARCH_STATUS.md). Akan scholarly positions and precise source-access gaps are recorded; K'iche' Maya passage, object and living-tradition evidence is recorded; Ugaritic chronology, KTU 1.6, KTU 1.2 I and ritual texts KTU 1.40/1.41 are recorded with translation/image limits. Next: final integrated release review and existing comparison-grid recovery (#196). Historical checkpoints below are retained as dated audit history. Do not restart these checks, repeat broad source discovery, create duplicate comparison modules, or treat draft findings as published. Reopen a checked finding only for specific contrary evidence, an identified error, or an explicitly outstanding verification step.

Integration commit `edceaee25f099791cb101958442e26d56a11040d`: 12 additional source-specific facts (Akan 3, K’iche’ Maya 4, Ugaritic 5) and 12 matching qualified registry entries; 15 total facts across the three records. Registry candidate 160 vs 148 on `main` at reconciliation. The 27 entity IDs and existing transmission edges are unchanged. Akan earliest attestation remains null; Maya oral-origin range removed because iconography cannot date an oral tradition. Main reconciliation `63b466995654234c385770ca11758f933541abf4` preserves concurrent website and accuracy audit handoffs. The reader and catalog are generated at build time, not committed HTML. Governance run [47376236975](https://github.com/imanisworld/religion-knowledge/actions/runs/47376236975) and timeline run [47376236867](https://github.com/imanisworld/religion-knowledge/actions/runs/47376236867) passed on the integration commit. Corpus run [47376236800](https://github.com/imanisworld/religion-knowledge/actions/runs/47376236800) was in progress at this checkpoint. Recheck final PR head and integrated build, browser tests, source-link access, source/owner review before merge. No deployment or human visual acceptance.

Release review: all three workflows passed on `39f087a73f0dad877306b379bf1e80d35daaf548` ([corpus 47376477882](https://github.com/imanisworld/religion-knowledge/actions/runs/47376477882), [timeline 47376477889](https://github.com/imanisworld/religion-knowledge/actions/runs/47376477889), [governance 47376477921](https://github.com/imanisworld/religion-knowledge/actions/runs/47376477921)). At review, branch was 0 behind main. Source recheck recovered Pardee publisher PDF via indexed link; RS 1.003:48–53 translation is p.65, not pp.56–57 (introduction). Corrected locator and access scope in the candidate data/registry; rerun CI on the new head. Platvoet p.16 and Christenson p.171 page images reread; Princeton, Texas Press, Smithsonian, Louvre and Kim sources reopened. BHL item and Rattray OCR endpoints failed direct reopening; bibliographic metadata accessible. Smith OCR host unstable; Brill edition located, not independently reread in full. Pardee text recovered but page-image requests failed. This is an AI-assisted recheck, not outside review or human visual acceptance. No merge/deployment; owner release gate remains.

Group 07: seven qualified findings integrated into the three existing Aksum/Kongo candidate records; candidate registry 167 (was 160). Both British Museum coin object pages remain blocked, so the original staged coin claims retain their draft and search-snippet status; prior Frumentius and 1517 request drafts also preserved. New direct-readable sources and exact locators are in batch 07. Rufinus composition date removed from surviving-manuscript date field. Six candidate profiles now contain 22 source-linked findings; canonical main/public deployment unchanged. Previous correction head cf809fac passed corpus 47377614002, governance 47377614127 and timeline 47377614114. New group requires its own CI and independent release review. Remaining 21 profiles in groups 08–14; next Kongo traditional religion, Antonianism, Ifá/Orisha. No repeat of completed groups without specific new evidence.

Group 08: nine qualified source-specific findings integrated into three existing records; candidate registry 176 (was 167), nine expanded profiles and 31 source-linked facts. Earlier staged Antonian/Ifá claims preserved as draft. Corrected unverified Kongo and Ifá earliest-attestation ranges and Antonian/Kongo surviving-manuscript date semantics; original ranges remain as historical leads in notes/history. No new relationships. Group 07 head 502205b passed governance 47378270774, timeline 47378270728 and corpus 47378270957. Reconciled eight concurrent website commits at fde35d1, preserving latest main 15afcb8. Group 08 requires fresh CI and release review; no merge or deployment. Next group 09: Fon Vodun, Shona religion, early Israelite Yahwism. Remaining 18 candidate profiles.

Group 09: nine qualified findings integrated into Fon Vodun, Shona religion and early Israelite Yahwism; candidate registry 185, twelve expanded profiles, 40 source-linked facts. Group 08 CI all passed (47379691747 corpus, 47379691744 governance, 47379691724 timeline). Reconciled main 22c4640 TODO update without dropping other work. Removed unverified Fon/Shona attestation and manuscript dates; Fon migration estimate no longer used as religious oral-origin date. Existing relationship edges and staged claims unchanged. Direct translated inscription readings and competing asherah interpretations recorded; no uniform theology or direct borrowing asserted. Remaining 15 profiles; next group 10 Mexica, Inca, Guarani. Fresh CI, release and visual gates pending; no publication.

Group 10: nine qualified source-linked findings added to Mexica, Inca and Guarani; 15 of 27 candidate profiles expanded, 49 findings, 194 candidate registry entries (148 on main at latest checked baseline), 12 profiles remaining. Group 09 passed corpus 47380201523, timeline 47380201285 and governance 47380201277. Reconciled main 93293ea TODO update and preserved public research roadmap task, separate website PR #270 and overlapping accuracy-registry PR #268. Before release, reconcile #268's registry edits by ID; never overwrite them. No new relationship edges; original staged dossiers unchanged. Group 10 CI, independent review and visual acceptance pending. Next group 11: Haudenosaunee, Lakota, Hopi.

Group 11: nine qualified findings integrated into Haudenosaunee, Lakota and Hopi; 18 of 27 candidate profiles expanded, 58 source-linked findings, 203 candidate registry entries, nine remaining. Group 10 all CI passed (47380836326 corpus, 47380836398 timeline, 47380836351 governance). Reconciled four concurrent website commits from main b54044c at 2b97e9c; preserved #268 and #270 work. Three staged dossiers reused; Heard full page accessible, prior staged statuses unchanged. Unverified first-attestation, manuscript and regional origin ranges cleared. Lakota sacred narrative calendar date remains unknown. Onondaga and Hopi public self-descriptions prioritized; no restricted ritual detail. Group 11 fresh CI and independent/community, owner and visual review pending. Next group 12: Anangu Tjukurpa, Arrernte Altyerre, Warlpiri Jukurrpa.

Groups 12–14: initial evidence integration now covers all 27 existing tradition profiles (76 source-linked findings, 73 tradition registry additions, 223 total candidate registry entries against 150 on main). Added 18 scoped findings across nine records. Group 11 passed all three workflows (47382058666 corpus, 47382058707 timeline, 47382058732 governance). Reconciled merged accuracy PR #268 by claim ID at c1c9b815 against main 83b9769: preserved all 150 canonical entries and 55 existing tradition additions; no overlapping changed IDs. Preserved other work and all staged claim statuses/relationship edges. Corrected unsupported contact/publication/occupation-to-origin dates and colonial-only Palawa framing. Anangu explicit no-retelling guidance observed; no restricted ceremonial detail. Arrernte PDF text read, screenshot failed. Final integrated CI, review/permissions, visual acceptance and release gates remain; no merge/deployment. Next: consolidated release audit and #196 existing comparison-grid recovery; do not restart any group. Full-profile completeness is not established.

Consolidated coverage checkpoint: final initial-coverage commit `336fb9896bae27bbfe4820b616621c8945354bdd` passed [corpus/site build and tests](https://github.com/imanisworld/religion-knowledge/actions/runs/47383404030), [timeline validation](https://github.com/imanisworld/religion-knowledge/actions/runs/47383404027), and [research governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47383404234). Confirmed 223 unique registry entries, including all 150 canonical entries unchanged. Reconciled concurrent Pauline comparative queue and other status/TODO updates from main `9479739b`; no content or registry changes in this reconciliation. Recheck CI on the new documentation-only merge head. Initial coverage is complete, not independent historical/community review, human visual acceptance or publication. Remaining: consolidated wording/source/permissions release audit and recovery of existing #196 comparison grids; retain queued Pauline study separately. Do not restart groups 01–14.

Owner direction (2026-12-04): prioritize completion, maintain status/TODO and issue handoffs after every batch, preserve other agents' changes, and carry reviewed corrections forward into canonical profiles and generated readers with tests. Keep existing source/approval gates and the separate website QA track. Check current main and open PRs before edits; reconcile changes, never overwrite unrelated work. This is an operational checkpoint, not a release authorization or a new full-corpus audit.

---

## Research accuracy audit checkpoint — 4 December 2026 (US Eastern)

**Targeted audit passes completed; corrections pending implementation.** This checkpoint supplements (does not replace) the October verified deployment and governance checkpoint below. Five audit passes reviewed the canonical claim registry and selected claims in Historical Framework and Method & Reference. These are AI-assisted source/logic checks, not independent specialist approval or full-document certification.

| Pass | Completed review / record | Remaining gate |
| --- | --- | --- |
| 01 | [Issue #258](https://github.com/imanisworld/religion-knowledge/issues/258): four historical claim precision findings (Nicaea, Merneptah, Sennacherib, Paul); registry recount 148 = 18 verified + 127 verified with qualification + 1 needs qualification + 2 unreviewed. | Apply source-supported wording, update registry and affected generated outputs. |
| 02 | [Issue #259](https://github.com/imanisworld/religion-knowledge/issues/259): eight targeted chronology/archaeology corrections, attribution and confidence findings, Historical Framework §§2.1–2.6. | Apply corrections and source anchors; remaining timeline rows not certified. |
| 03 | [Issue #260](https://github.com/imanisworld/religion-knowledge/issues/260): targeted Historical Framework §§3–12 review; seven evidence/precision items plus reasoning and attribution findings. | Resolve source gates, correct contradictions and overgeneralizations; no blanket approval. |
| 04 | [Issue #263](https://github.com/imanisworld/religion-knowledge/issues/263): Josephus, Quranic transmission, Roman religious restrictions, Origen and Maximus. | Apply qualified corrections; retain original-source and scholarly-access gates. |
| 05 | [Issue #266](https://github.com/imanisworld/religion-knowledge/issues/266): historical examples and bias, including direct Leviticus verse-number error. | Apply bounded corrections; distinguish incomplete source checks from confirmed textual errors. |

**Governance checkpoint:** #261 merged at `0ab28dd8be6b47751396c0b620dc257b56d0a880` after both CI workflows passed. #264 was superseded by #267, merged at `9cf998b1`; both audit workstreams are preserved on main. No public content correction or deployment is implied.

**Carry-forward rule:** Before new work, read this checkpoint, TODO.md, the open audit issues and current main. Preserve earlier findings, source limitations, completed triage and unrelated verified UI/research changes. Do not repeat completed passes unless underlying evidence or content has materially changed. Use current source line anchors and inspect overlapping corrections before editing. Issue creation does not mean content correction, deployment, or source verification is complete. The five audit passes themselves did not modify content; subsequent implementation batch 01 is now merged. Unregistered claims remain unreviewed; do not promote a claim based on a search excerpt, automated test or audit label alone.

**Implementation batch 01 — [PR #268](https://github.com/imanisworld/religion-knowledge/pull/268) MERGED:** five correction groups (Nicaea, Sennacherib, Paul, 311/313 toleration, Lev 19:18–19), four canonical documents, readers, Search and normalized app records synchronized. Exact reconciled head `fb1fd369` passed [full corpus CI](https://github.com/imanisworld/religion-knowledge/actions/runs/47381968881) and [research governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47381968879); merged at `83b976933351bf2904f427424a64355ec27824fa`. Registry now 150 entries (18 verified, 129 verified with qualification, 1 needs qualification, 2 unreviewed); 2,029 normalized records, 108 review-required, zero generator warnings on tested candidate. Original-language and full monograph limits remain. Seven concurrent website Search changes retained. No claim of confirmed production deployment/live review. Do not restart these five corrections.

**Implementation batch 02 — [PR #272](https://github.com/imanisworld/religion-knowledge/pull/272) MERGED:** twelve bounded correction groups from #258–#260: Egyptian chronology, Merneptah/Berlin pedestal, highland/faunal evidence, Jerusalem dating, Tel Dan, Septuagint, Asherah, Tacitus, manuscript counts/reconstruction, Marcion, Muratorian Fragment, Origen/Eusebius. Three source documents, registry, three readers, 16 Search entries (796 preserved), three normalized chunks and manifest synchronized. Generated outputs recovered from exact CI diffs and hash-verified; edited/new registry HTML anchors checked. Exact head `d07d3964` passed [full corpus CI](https://github.com/imanisworld/religion-knowledge/actions/runs/47384350624) and [governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47384351122); merged at `506b34fb08086a0fb99480a450c3be3c725e46de`. Registry now 154 (17 verified, 134 verified with qualification, 1 needs qualification, 2 unreviewed); 2,028 normalized records, 108 review-required, zero generator warnings. Original inscription/manuscript/monograph and abstract-only limits remain. Deployment and live review not confirmed. Preserve completed corrections.

**Next — batch 03:** implement remaining targeted findings in #260 (Ibn Ishaq, early testimony, rhetoric and gender inference), #263 (Josephus, Quran transmission, Roman religious restrictions, Origen and Maximus) and #266 (slavery/abolition, Crusades, science, Hypatia, Alexandria, Christmas, martyrdom and pagan parallels). Source leads rechecked: Schmidt 2025 appendix on Antiquities 20.200 (OUP book 60034/chapter 513641505), Mason 2026 DOI 10.1177/00211400251411327, van Putten 2019 DOI 10.1017/S0041977X19000338, St Andrews Encyclopaedia on paganism, Constantinople II translated acts and Allen/Neil §7 on Maximus. These are re-located sources, not completed new research or original-language verification. Then continue outstanding chronology, Method & Reference and other document source gates. Coordinate with existing website, comparative and Pauline research; preserve consolidation freeze. Update STATUS/TODO at substantive checkpoints and distinguish merge, CI, deployment and live review.

---

## Website audit checkpoint — 4 December 2026 (US Eastern)

**Expanded correction batch (4 Dec 2026):** #270 original head `f17137b8` passed [corpus](https://github.com/imanisworld/religion-knowledge/actions/runs/47379426263) and [governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47379426417). Reconciled both concurrent TODO additions (`22c46407`, `93293ea7`), preserving apocalyptic expectations and the public roadmap queue. Added four explicit reviewed-audit presentation mappings for §§12.2, 12.9, 12.12, 13.4 to the same PR, now seven additional sections (eight total including merged §12.4). Jeremiah §12.2 uses a distinct chronology-corrected label; the other three retain disputed-interpretation labels, with project inference distinguished. Preserved audit dates of 12, 13, 12 and 10 August respectively. Exact original section prose and dated audits remain intact; only four additional Search entries changed in this update. No canonical source or claim status promotion. Integrated CI must pass on this new head; prior passes do not certify it. Other complex/multiple-audit sections require individually reviewed mappings; avoid automatic replacement. Public roadmap is queued, not authorized for publication; do not duplicate the research workstreams.

**Second corrected-first batch (4 Dec 2026):** AUD-015 visible-label repair #269 merged at `15afcb8cde789b88c61378a88fdf8f489d110c7e` after [corpus](https://github.com/imanisworld/religion-knowledge/actions/runs/47378338441) and [governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47378338504) passed. 135 visible labels repaired; 8 historical labels/source cleanup still open. #265 remains merged. Branch `audit/corrected-first-batch-02-20261204` adds explicit presentation-only mappings for Observations §§12.7, 12.10, 12.11, using the existing 12 Aug audits. Preserves original section prose, full audits, canonical Markdown, pilot and all other index entries. Three additional Search entries become correction-aware; four total if merged. Full-section drift guards require review when source changes; no blind promotion or new research claims. Targeted output comparison passed; full integrated CI, deployment and human visual acceptance remain separate. Do not restart previous fixes. Active accuracy implementation #268 overlaps STATUS/TODO and other source files; reconcile before merge; do not overwrite.

**Website implementation checkpoint (4 Dec 2026):** #265 merged at `7933379aa3c90778074ee160e5695ea635551845`; its exact head `ca491725` passed [full corpus/Chromium validation](https://github.com/imanisworld/religion-knowledge/actions/runs/47377718614) and [research governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47377718480). AUD-013/014 pilot complete on main for Observations §12.4 only. Deployment/live visual acceptance not yet verified; other mapped sections remain open. AUD-015 follow-up: targeted full label scan found 143 malformed leading labels in Observations (135 outside audit/history, 8 inside preserved disclosures). Candidate branch `audit/visible-labels-20261204` repairs the 135 public-facing labels in the generator, regenerates the affected reader and 48 search entries, preserves exact audit/history HTML, canonical Markdown and pilot search record, and adds regression tests. This is a bounded presentation-only repair; the 8 archived labels and source-level cleanup remain open. Full CI required before merge. Do not restart either completed scan.

**Pilot validation checkpoint (4 Dec 2026):** #265 head `3db0ad50` passed [corpus validation](https://github.com/imanisworld/religion-knowledge/actions/runs/47375380957) and [research governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47375380738). Concurrent accuracy passes 04–05 merged via #267 (`9cf998b1`); reconciled STATUS/TODO without dropping either workstream. Added a dedicated browser regression for the corrected Search card, section deep link, default closed historical/audit disclosures, expansion and theme toggle on laptop and phone. The prior CI pass does not certify this new head; integrated CI and browser results required before merge. Human screenshot/live visual review remains separate. Other corrected sections and AUD-015 remain open.

**Pilot follow-up — 4 Dec 2026:** #262 merged at `6f46c226`; #265 retargeted to main, still draft. Candidate adds explicit `correctionStatus` for §12.4, visible Search result label independent of snippet truncation, direct section-anchor navigation without global highlight jumps, and dedicated regression CI step. This is scoped to the mapped section; ordinary results retain their current behavior. Targeted source/index consistency checked. Full generation, CI and rendered browser confirmation remain gates. No new historical claims, audit deletions, or publication-status changes. Do not expand the pilot before these gates.

**Implementation candidate (4 Dec 2026):** AUD-013/014 bounded pilot for Observations §12.4 on branch `audit/corrected-first-pilot-20261204`, stacked on reconciled handoff #262. The reader generator applies an explicit section mapping: current disputed interpretation first, superseded wording in a closed historical disclosure, existing dated audit unchanged. Search uses only that current summary with a flag. Canonical Markdown and normalized app data unchanged. Generated reader/index prepared deterministically from the baseline with matching transformation; regression tests added. Full Node CI, browser testing and review still required; no merge/deploy/visual verification. Other sections and multiple-audit mappings remain open. Do not generalize blindly or restart this pilot.

**Read first:** [Website audit and agent handoff](docs/ui/website-audit-20261204.md). Baseline `58a4907`; documentation of completed inspection and open defects only. This supplements the October checkpoint below and does not invalidate prior deployed fixes or change research approval status.

- Completed: project inventory, 16-document editorial screening (98 higher-priority / 539 broad candidate lines), triage of the 73 Study Notes/Observations priority matches, static inspection of 40 Comparison Tables links, and inspection of generated Observations HTML/Search output. Do not repeat these baseline passes without a changed scope or regression purpose.
- **Highest priority confirmed defects:** AUD-013 (superseded original claims visible before collapsed corrections), AUD-014 (Search surfaces superseded claims without a warning), AUD-015 (literal Markdown labels), and AUD-016 (untested study prediction presented categorically). Existing §12.4 correction can be reused; preserve audit history. Implementation is still open.
- Discovery gaps: Catalog/Traditions absent from global Search; interactive Timeline intentionally not deployed. Coordinate coverage and teaching comparisons through #245, #220, #196 and #95. Draft [#257](https://github.com/imanisworld/religion-knowledge/pull/257) already advances passage-checked tradition teachings; no duplicate batch, no canonical/public promotion without gates.
- Visual acceptance remains blocked/unverified; October UI work (#210/#230/#235/#248) stays implemented. QA-only #251 remains draft at inspection. No redesign without a specific demonstrated defect.
- Agent rule: carry forward completed work, preserve concurrent work and source restrictions, reconcile against latest main, update this status and TODO in each relevant change. Distinguish inspection, implementation, merge, CI, deployment and visual verification.

---

## Latest verified checkpoint — 20 October 2026 (US Eastern)

The following are distinct statuses: **merged to `main`**, **deployed**, **automated-test passed**, **human visual-reviewed**, and **research approved for public publication**. One status does not imply another.

| Workstream | Verified state | Remaining gate |
| --- | --- | --- |
| **Gender Over Time readability** | [PR #248](https://github.com/imanisworld/religion-knowledge/pull/248) **merged** at `2a61696f`; [Cloudflare deployment run 39524339537](https://github.com/imanisworld/religion-knowledge/actions/runs/39524339537) **succeeded** for that exact commit. The neutral light/dark palettes, larger case text and textual evidence labels are on `main`. | A separate unauthenticated live-page visual inspection was unavailable. Preserve this exact styling in future branches and deployments; do not use the pre-#248 colors. |
| **Gender browser visual QA** | [Draft PR #251](https://github.com/imanisworld/religion-knowledge/pull/251) **open and unmerged**. Its [browser QA run 39525306997](https://github.com/imanisworld/religion-knowledge/actions/runs/39525306997) passed Chromium DOM/layout checks at **1280×800 / 390×844** in both light/dark modes and uploaded screenshot artifacts; corpus and research-governance checks also passed for the PR head. | **Human review of the four screenshots** for typography, case-card spacing, label readability and overflow, followed by review/merge of #251 if acceptable. No claim of completed human visual QA. |
| **Gender Over Time — implemented UI improvements / owner feedback** | **IMPLEMENTED ON `main`** through [PR #210](https://github.com/imanisworld/religion-knowledge/pull/210) (readable typography, responsive table treatment), [PR #235](https://github.com/imanisworld/religion-knowledge/pull/235) (bounded section/case navigation, reducing endless scroll), and [PR #248](https://github.com/imanisworld/religion-knowledge/pull/248) (neutral accessible colors, larger case text, clearer evidence labels; deployed). These are real layout, navigation, and styling changes. | **Owner reported the difference was hard to see.** Assess existing live page and before/after screenshots rather than incorrectly scheduling the same redesign again. Further design changes are conditional on identifying an actual remaining visual/usability problem. The independent screenshot-review gate for QA-only [PR #251](https://github.com/imanisworld/religion-knowledge/pull/251) remains open. See [UI review notes](docs/ui/gender-over-time-followup.md). |
| **Cursing / cussing / classism historical dataset** | [PR #246](https://github.com/imanisworld/religion-knowledge/pull/246) **merged** to `main` as **internal research/control files only** (CSV, identity-review notes, tests). Its Buckinghamshire dataset has **355 recorded name appearances** from **34 indexed pages**, **350 index-weighted references**, **52 explicit fines totaling 172 nominal shillings**, and **32 candidate repeated-name groups**. | Original manuscript/facsimile verification, row-level error review, actual person linkage, and scholarly review; **355 is not 355 unique defendants or convictions**, nor an observed class-specific prosecution rate. |
| **Cursing / cussing / classism wider research** | [Issue #234](https://github.com/imanisworld/religion-knowledge/issues/234) remains **open**, with **14 recorded research passes** covering biblical/textual categories, legal rank tiers, named paid fines, stocks and Bridewell news reports, parish redistribution and historical wage comparisons. | A sourced synthesis with distinct documented/inference/unresolved labels; additional original-text checks and authorization under the consolidation freeze before creating a public module. **No public reader, Search module or app-data promotion.** |
| **Cited Persons source gate** | **First-pass triage of all 171 completed** and recorded in [merged PR #216](https://github.com/imanisworld/religion-knowledge/pull/216): 14 source-audit batches and a per-person readiness register. This was **queue coverage, not 171 source-verified upgrades**; canonical markers remain **194 documented / 171 unresolved of 365**. [PR #212](https://github.com/imanisworld/religion-knowledge/pull/212) is closed/unmerged. | **Do not repeat the completed first-pass queue.** Remaining work is only specific original-author passage checks and individually justified repairs from the [register](docs/research/cited-persons-source-readiness-20261020.md); a triage-complete label never changes a `UNRESOLVED` marker. |

| **Cross-site navigation / public build files** | [PR #230](https://github.com/imanisworld/religion-knowledge/pull/230) and [PR #235](https://github.com/imanisworld/religion-knowledge/pull/235) **merged**: compact switching, page/case navigation, alphabetic Cited Persons browsing, phone/laptop checks, and deployment allowlist excluding internal audit/staging records. `main` checkpoint `fa8f1d2c` passed [corpus CI](https://github.com/imanisworld/religion-knowledge/actions/runs/39526975598) and [Cloudflare deployment](https://github.com/imanisworld/religion-knowledge/actions/runs/39527083916). | **User visual walkthrough is in progress**, not fully signed off. Assess actual usability feedback, including Gender's existing design, before proposing further changes. |
| **Religion & Law source-gated stack** | [Draft PR #240](https://github.com/imanisworld/religion-knowledge/pull/240) integrates stacked drafts #218/#219/#221/#223/#225 and passed two validation workflows on its prior head. Canonical `main`: **39 state-law records / 12 states**, **15/50 coded contexts**, **148 claims**. Candidate only: **59 / 16**, **50/50**, one unclassified Texas §21.06 record and two new law claim IDs (would total 150). | **Draft / unmerged / undeployed.** GitHub currently reports it **behind `main` and unmergeable**; reconcile, rerun CI and complete Montana primary-source and Texas provision-specific causation checks before release. |

**UI status clarification (correction to #254):** The existing visible UI work was *already implemented* in #210, #235 and #248. PR #254 mistakenly documented the owner's difficulty identifying the change as proof that another redesign had **not been implemented**. Do not reopen completed layout/navigation work or treat QA-only #251 as a new design. The owner's visual feedback and manual screenshot review remain open; an additional UI change needs a specific identified remaining issue. 

**To-do source:** [Repository TODO](TODO.md); specific historical follow-up: [Cursing & Classism TODO](research/cursing-classism/TODO.md). Other module-owned queues (for example the [Prophecy Audit TODO](research/prophecy-audit/TODO.md)) remain separate. **General consolidation freeze remains in force** except explicitly authorized bounded releases. This status update does not itself authorize a new public research chapter or an unrelated deployment.

---

## Prophecies and Illness — bounded research releases (20 October 2026)

- **PR #202 merged:** Biblical Prophecy Audit, 65 AI-reviewed research cases and 70 Search sections. The original 50-locus seed is mapped; 21 additional leads and further original-language/scholarly source checking remain open. See `research/prophecy-audit/STATUS.md`.
- **PR #213 merged:** Illness Explanations, 13 AI-reviewed claims (4 internally verified and 9 qualified), a nine-section public reader, and 9 Search sections. At that release the registry increased from 126 to **139** entries; **current `main` has 148** after later separate work. Two proposed Law additions in draft #240 are not yet canonical. See `research/illness-explanations/STATUS.md`.
- **Release checks:** Both corpus and research-governance checks passed on merge commit `cf756397`. [Cloudflare deployment workflow](https://github.com/imanisworld/religion-knowledge/actions/runs/39492093720) succeeded for that commit, serving the `religion-knowledge` worker. A separate unauthenticated HTTP check of the live pages could not be completed from the review environment.
- **Evidence controls:** The owner accepted source limitations and waived outside specialist review for these bounded editions only. Unchecked original-language passages, unread paywalled studies and the primary Mari tablets remain flagged. PR #212 was closed without merge; its unverified Cited Persons promotions are not canonical. The broader consolidation freeze remains in force.

---

## Canonical Branch and Publication Policy

`main` is the only branch that is considered canonical, deployable, and citable. All other branches are working branches — experimental, in-progress, or awaiting review. No branch other than `main` should be linked to, cited, or treated as reflecting the project's current research state.

Every change to research content on `main` must arrive through a pull request. The `.github/pull_request_template.md` checklist is required for any PR that adds or changes a factual or interpretive claim.

---

## Deployment Configuration

This repository contains both `wrangler.jsonc` and `wrangler.toml`. **`wrangler.jsonc` is the authoritative configuration.** `wrangler.toml` is a legacy stub retained temporarily during migration. Once the `wrangler.jsonc` configuration has been validated in production, `wrangler.toml` should be deleted and this note updated.

---

## Research Review Status

| Document | Last fact-check | Status | Unresolved items |
|---|---|---|---|
| `Method_and_Reference.md` | 2026-08-10 | ✅ Reviewed | None |
| `Historical_Framework.md` | Pending | ⚠️ Unreviewed | Full audit in progress |
| `Translations.md` | Pending | ⚠️ Unreviewed | Full audit in progress |
| `The_Other_Side.md` | Pending | ⚠️ Unreviewed | Full audit in progress |
| `Bible_Deep_Dive_Master_Notes.md` | Partial (see Method §3–4) | 🔄 Partial | §1, §2, §5, §7, §8.6 audited; others pending |
| `Field_Guide_Conversation_Reference.md` | Partial (see Method §4) | 🔄 Partial | §3.1, §4.1, §8, §13 audited; §1,2,5,9–12,14–17 pending |
| `Sources_and_Primary_Texts.md` | Pending | ⚠️ Unreviewed | Full audit in progress |
| `Cited_Persons.md` | 2026-10-20 marker recount; independent review incomplete | 🔄 Partial | 194 documented / 171 unresolved of 365 (six Paul-and-the-law entries corrected in PR #212 but held unresolved pending original author passages); five-entry source follow-up does not close a case |
| `Glossary.md` | Pending | ⚠️ Unreviewed | Full audit in progress |

## Religion & Law Coverage (20 October 2026)

The U.S. research has **50 first-pass state profiles**, including **8 expanded priority states**. Its structured `us-state-starter.json` currently contains **39 state-law records from 12 states**. The separate `us-state-context.json` has **50 state slots**, of which **15 have verified first-pass demographic/officeholder context** and **35 remain uncoded**. This is partial research coverage; the record count must not be presented as completed legal coverage of every state.

The earlier Texas, Maine, Montana and cross-state gap-closure work is included in [draft PR #240](https://github.com/imanisworld/religion-knowledge/pull/240) with the stacked Law PRs. Technical tests passed on its prior candidate head, but it is **behind `main`, unmergeable, and unmerged/undeployed**. Its proposed 59 law records / 16 states, 50/50 context profiles, and Texas pending-causation record must not be represented as canonical coverage until the branch is reconciled and the historical source gates are met.

---

## Cited Persons Follow-up (20 October 2026)

A separate five-entry source-discovery batch addressed Archer, Barton, Briggs, MacDonald, and MacIntyre. Bibliographic information was corroborated for some entries, but the needed source-page checks remain outstanding. **All five remain `UNRESOLVED`.** The current canonical snapshot is **194 documented / 171 unresolved of 365**. An earlier follow-up note referenced a proposed **200/165** state associated with [PR #212](https://github.com/imanisworld/religion-knowledge/pull/212), which is **closed without merge**; do not use that proposal as a completed source upgrade. See `docs/research/cited-persons-five-entry-followup-20261020.md`.

---

## Claim Provenance Layer

A machine-readable claim registry lives at `docs/research/claim-registry.json`. It records individual factual and interpretive claims, their source support, confidence levels, claim type, public location, and review date. The schema is at `docs/research/claim-registry.schema.json`. The `scripts/validate-claim-registry.mjs` script enforces structural integrity and is run by CI on every PR and push to `main`.

Claims not yet entered into the registry should be treated as unreviewed regardless of whether they appear in an audited section.

---

## Correction Policy

Corrections from readers are accepted via GitHub Issues using the correction label. A correction submission must include:

1. The exact claim being disputed
2. The public page and section where it appears
3. The proposed correction
4. A source supporting the correction (author, title, page or URL)

Test or spam submissions will be closed with label `invalid/test` without prejudice. All substantive corrections are tracked and credited.

---

## Versioning

This project does not yet have tagged public releases. Until versioning is established, readers should note the commit SHA shown in the site footer (once implemented) to identify the exact research state they are reading. Tagged releases (`v1.0`, etc.) are planned once the core research documents complete their first full audit pass.

---

## Known Open Issues

- `wrangler.toml` deprecation not yet completed
- Search indexing is CI-verified against the committed readers and research modules; generated results are checked for drift on every PR and push to `main`.
- Several research sections listed above are unreviewed — see `docs/research/claim-registry.json` for tracking
- Site footer does not yet display commit SHA or content-build timestamp
- Versioned public releases not yet tagged
