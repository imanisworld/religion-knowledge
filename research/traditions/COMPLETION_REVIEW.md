# Completion and release review — 4 December 2026

Scope: PR #257, issue #220 requirements, #196 original comparison recovery, relevant tradition portion of #198. This is an AI-assisted structural and editorial review against the existing evidence and dated batch notes, not a new source verification or independent historical/community approval.

## Verified checkpoint

- All three workflows passed on 84df80a: [corpus](https://github.com/imanisworld/religion-knowledge/actions/runs/47391213774), [timeline](https://github.com/imanisworld/religion-knowledge/actions/runs/47391213587), [governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47391213845).
- All 27 existing JSON records inspected for count, region, date-range presence, evidence scope and source-link correspondence. Total 76 linked findings; each has a source link and scope. Counts range from two to six per record. Five profiles have numeric evidence-date ranges: Aksumite Christianity, K’iche’ Maya, Ugaritic, Mexica and ǀXam; the other 22 have no numeric ranges in the structured dating fields. A blank range is not missing work to be filled without evidence. The actual dated objects/texts in the source-linked findings remain visible.
- Registry 237 unique IDs: all 164 canonical entries unchanged at main 814eaaf, plus 73 tradition claims, all verified_with_qualification. Previous passing tests check exact anchor and statement matches for these 73. Three earlier facts are not individually registered; see exceptions below.
- Nine-text-tradition comparison and dated survey analysis present in COMPARATIVE_SYNTHESIS.md. Internal analysis only; no public synthesis page.

## Completion contract

| Requirement | Disposition | Residual work |
|---|---|---|
| #220 historical chronology | Initial review complete with explicit unresolved ranges | Existing batch-specific primary source gaps; specific origin and earlier attestation not assumed |
| Geography and communities | Partial | Every record has regional indexing; local scope often stated in linked facts but no comprehensive source-backed community/place inventory. Do not conflate regions with communities. |
| Beliefs, deities, practices and objectives | Partial | 76 bounded statements, not full theology, pantheon, ritual cycle or institutional histories. Prioritize specific user-facing omissions after release scope decision. |
| Transmission, change | Partial | Existing relationships preserved; generated reader labels them as requiring review. Documented changes in selected findings; no new transmission claims from similarity. |
| Sources, rival scholarship, positionality | Partial | 73 matching qualified claims, three legacy exceptions, original-source access restrictions and community/independent review outstanding. See batch register for exact source gaps. |
| Today and continuity | Partial | Specific public community statements and ethnographic accounts, not standardized prevalence or continuity classification. Unknown wherever not supported; no extinction inference. |
| Reader UX | Candidate, pending fresh verification | Existing profile chooser and evidence panels retained; merge catalog backlinks from main. Test discovery, direct anchors, mobile/laptop and light/dark presentation on integrated head. Human acceptance remains outstanding. |
| #196 recovered original grids | BLOCKED | Exact August 31 rows/export not recovered; comparison synthesis is new, not restored. Prior recovery record preserved. Do not fabricate missing rows or recreate public comparison pages. |
| #198 independent audit | Open | AI checks and CI are not independent specialist review. Scope here is the traditions workstream, not the whole repository. |
| Publication | NOT AUTHORIZED | No merge or deployment; final integrated checks, permissions and review decisions required. |

## Exact legacy-provenance exceptions (pre-existing linked facts)

1. Akan — 2022 article on sunsum and Rattray: https://www.ajol.info/index.php/gjrt/article/view/230066 ; previously checked at abstract level. No exact registry statement match. Recheck abstract, author/title and locator before registry entry or revise/hold.
2. K’iche’ Maya — Newberry Popol Vuh guide: https://www.newberry.org/collection/research-guide/popol-vuh ; previously checked custodian's guide. No exact registry statement match. Recheck guide and precise manuscript description.
3. Ugaritic — Göttingen critical corpus inventory: https://eupt.uni-goettingen.de/Korpus.html ; previously checked at inventory level. No exact registry statement match. Recheck sequence and corpus scope.

Do not alter these three or promote their status solely to make counts match. The above are precise finite source checks for the next pass.

## Carry-forward and next checkpoint

Completion-contract review: verified nine-tradition comparison was committed; 84df80a passed timeline 47391213587, governance 47391213845 and corpus 47391213774. All 27 candidate JSON records reread for structural coverage: 76 findings (2–6 per profile), every finding has a matching source link and scope, 22 records retain no numeric evidence-date range; five contain at least one qualified range. All 73 added tradition claims are verified_with_qualification, 237 unique registry entries include all 164 canonical claims unchanged. Three pre-existing linked facts (Akan abstract, Newberry guide, Göttingen corpus) have no exact matching registry claim; explicitly track for source recheck and registry disposition, not new undocumented promotion. Issue #220 is partially satisfied, not closed: specific geographic scopes, full theology/ritual and continuity accounts, source exceptions, independent/community review and visual acceptance remain. #196 original-grid recovery remains blocked; internal comparative synthesis is not a recovered or public table. Reconcile nine concurrent main commits at 814eaaf, including discovery/search/catalog changes; preserve catalog backlinks and evidence labels in shared generator. See COMPLETION_REVIEW.md for the finite release checklist. Fresh integrated CI required; no merge/deploy. Next: three legacy fact provenance decisions and final integrated release review, not another broad research batch.

Keep the current comparison sample bounded; expansion requires a separate evidence-based scope. The project can consider releasing a limited, accurately labelled initial evidence layer before comprehensive profile completion only after the applicable owner and review gates. No issue closure based solely on structural coverage.
