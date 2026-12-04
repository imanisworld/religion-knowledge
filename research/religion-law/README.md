# Religion and Law Research

An isolated, source-audited research workspace for mapping legal relationships between religion and law.

## Scope

This project separates five distinct relationships:

1. **A — Explicit religious legal basis:** religion, doctrine, a sacred source, religious court, or religion-specific legal category appears in the legal text.
2. **B — Historical religious origin:** strong evidence connects the original enactment to a religious practice, doctrine, or movement.
3. **C — Mixed religious influence:** religion materially shaped advocacy or legal development alongside nonreligious causes.
4. **D — Religion-limiting rule:** the rule limits establishment, religious tests, coercion, or official religious exercise, or protects religious exercise from government burden.
5. **E — Principally secular documented purpose:** standard legal and policy histories identify primarily nonreligious aims.

## Research rule

A law's text, its historical cause, and its current enforceability are separate questions. No record should call a law ‘caused by religion’ without documenting the relevant historical evidence and material competing explanations.

## Modules

- `methodology.md` — coding and evidence rules
- `schema.json` — machine-readable record schema
- `records/us-federal-starter.json` — normalized federal comparison records
- `records/us-state-starter.json` — normalized state records promoted from verified state profiles (59 classifiable entries)
- `records/pending-causation/us-tx-penal-21-06.json` — retained 1973 Texas §21.06 legal facts and disputed causal classification; intentionally excluded from A–E comparison pending §21.06-specific source passage
- `records/us-md-maryland.json` — earlier Maryland profile, retained for provenance only; its provisions were migrated into `us-state-starter.json` on 20 October 2026 and the reader no longer loads it
- `records/policy-influence.json` — sourced U.S. policy-influence overview; advocacy/public opinion is kept separate from legal causation
- `records/global-legal-structure.json` — sourced U.S.-vs.-global structural comparison rows
- `records/institutional-practice.json` — sourced records separating formal law from official practice, representation patterns, and accommodation frameworks
- `overview-records.schema.json` — schema for the policy, global, and institutional-practice overview datasets
- `context/state-context.schema.json` — schema for state religious-demographic and institutional-power context
- `context/us-state-context.json` — 50 state context slots (50 verified first-pass, with unknown affiliations explicitly retained); demographic/power coverage is tracked independently from legal coverage
- `state-context-methodology.md` — sourcing, non-inference, denominator, and refresh rules for state context
- `us-constitutional-federal.md` — verified initial U.S. module
- `us-state-law.md` — state-law research queue and controls
- `comparative-constitutional-systems.md` — comparative constitutional and institutional queue
- `source-registry.md` — source hierarchy and source hubs
- [`TODO.md`](TODO.md) — **current release gate, completed draft work, ordered next actions and unresolved research**; use this for the #240 handoff
- [`reviews/2026-10-20-release-readiness.md`](reviews/2026-10-20-release-readiness.md) — source audit and limitations controlling any qualified first-pass publication

## Status

**Coverage snapshot, 20 October 2026:** All 50 states have a first-pass profile and eight priority states have expanded profiles. The normalized state-law dataset has **59 records (source-classified) across 16 states**, with **1 additional Texas §21.06 causation file held unclassified** (34 states have no normalized state-law record yet); all eight expanded priority states are now represented. The separate state-context dataset has 50 state slots: **50 have verified first-pass demographic and officeholder coverage**; **0 remain uncoded**. Unknown individual religious affiliations stay unknown rather than inferred. Comparative non-U.S. work remains a research framework rather than a full set of country profiles.

The existing Religion & Law overview is published on `main`. The 50-state context expansion, normalized state-law additions, and corrections in [draft PR #240](https://github.com/imanisworld/religion-knowledge/pull/240) are **not published; reconciled dev candidate pending current CI**. The latest canonical branch already includes PR #248's Gender Over Time readability changes; #240's candidate is reconciled onto that `main` baseline so it must not restore any older interface files. Current candidate also preserves the later dev route lifecycle and source identity changes. Montana's 1972 historical interpretation remains **provisional** (OCR and later scholarship, independent original pages and committee reports pending); Texas §21.06 remains **unclassified** despite separately established legal status. Individual state and comparative records remain research-scoped according to their recorded verification status; publication of the overview does not mean the research database is complete.

**Next publication decision:** Either an independent source review closes the outstanding gates or the owner **explicitly accepts the recorded limitations for a qualified first-pass release**. Passing CI does not grant that acceptance. The proposed branch's source-confidence snapshot `c528356` passed [corpus CI](https://github.com/imanisworld/religion-knowledge/actions/runs/39525544214) and [research governance CI](https://github.com/imanisworld/religion-knowledge/actions/runs/39525544213); check the *newest branch SHA* again before any merge because status/TODO edits came afterward. Retain superseded draft PRs #218, #219, #221, #223 and #225 until #240 is integrated into dev; then record their disposition without deleting provenance. Production review and dev-to-main promotion remain separate. See [the checklist](TODO.md).

The comparison table only includes law-level records whose classification and status are supported by the verified source profile. Items whose religion-causation classification is still pending remain in the state profile but are not forced into A–E for display.

State religious demographics and officeholder affiliations are maintained as a separate context layer. They may be compared with legal records, but they are not evidence that religion caused a law; causation still requires the methodology's independent historical evidence.

The policy-influence table answers a different question from A–E causation: it records documented religious public opinion, litigation, or organizational advocacy around a policy area. Presence in that table is **not** evidence that religion caused the resulting law. The institutional-practice table separately records formal rules, official practices, representation patterns, and accommodation frameworks without treating cultural visibility as legal coercion. Source links are typed so legal authorities, polling, advocacy materials, status trackers, government-practice sources, and comparative primary law are visibly distinguishable.


**Religion & Law dev candidate reconciliation (4 Dec 2026):** #240 reconciled against shared dev `4ce29bb` with the original consolidated stack preserved. Candidate contains 59 state-law records from 16 states; 50 have verified first-pass demographic/officeholder context; 0 remain uncoded. 34 states lack normalized law rows. Texas §21.06 remains outside A–E (provision-specific motive unresolved), Montana historical causation provisional; individual religious affiliations retain dated source scope. Two distinct law claims appended to current registry (253 candidate entries, all 251 existing entries unchanged). Three source files reconciled by nonoverlapping three-way line edits; current route lifecycle and source identity retained. Four Search entries replaced by stable URL/title after verifying dev had not modified those entries; all other entries preserved. Fresh preflight, full corpus/regeneration and governance CI required before dev integration. Source/community, visual and owner review gates remain for production. No status upgrade or production promotion. Do not merge #218/#219/#221/#223/#225 redundantly. #283 remains separate.


## Integrated development checkpoint — 4 December 2026

**Religion & Law integrated into dev (4 Dec 2026):** #240 exact reconciled revision `4194fde` passed [integration preflight](https://github.com/imanisworld/religion-knowledge/actions/runs/47399333494), [governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47399333652), [corpus](https://github.com/imanisworld/religion-knowledge/actions/runs/47399333496) and was fast-forwarded to dev. Preserved all 251 existing claims plus two Law entries (253 total), 59 classified law records/16 states, 50/50 first-pass context profiles, separate pending Texas §21.06 and provisional Montana causation. Compared final older stack against integrated data: all 59 law IDs and all 50 context slots retained; only Montana and Alabama records changed, with narrower source qualifications. Superseded drafts #218/#219/#221/#223/#225 closed without deleting branches. Subsequent dev `1123bfe` preserved this work and added the website QA review register; corpus/governance passed, external audit pending. All previous draft/main-only HOLD wording is historical; independent/source and owner release gates still govern production promotion. #283 translation branch remains open; six Search outputs already recovered, normalized data and exact-head CI pending, reconcile latest dev and retain #285/#286 research queue. No production promotion.
