# Integrated QA and release handoff — 4 December 2026

## Current integrated release checkpoint — 5 December 2026 UTC (dev `ee01f5ea`)

Supersedes older pending-integration snapshots below; retain them as historical audit evidence. All six original PRs and documentation #310/#314 are merged; #312 was closed as superseded.

- [x] #316 screenshot integrity and QA safeguards merged at `2e59acb1` after three green workflows; merged tree verified. All 23 prior missing-link candidates dispositioned (10 independent-access, 13 alternate leads); an alternate lead is not a verified replacement.
- [x] #315 library organization merged at `ee01f5ea` after five green checks; exact tested tree verified. Artifact 15902512969: all 92 top-of-page captures across 23 pages, desktop/mobile and light/dark, independently reviewed; 951 Search entries. Shared collection navigation, Search filters, local bookmarks and topic resume are integrated. Manual interaction/zoom acceptance and precise cross-renderer scroll restoration remain distinct.
- [x] Post-merge dev `ee01f5ea` push [corpus](https://github.com/imanisworld/religion-knowledge/actions/runs/47452085864), governance 47452085815, packaging 47452085722, Gender QA 47452085691 and [source link audit](https://github.com/imanisworld/religion-knowledge/actions/runs/47452085808) passed. Integrated site artifact 15903700129 and visual artifact 15901674566 available; not yet final candidate acceptance.
- [x] Latest link artifact 15902721892 SHA-256 verified (`451661982277c9b65f07dacf50672e2e7b39b2fa91f8767feb59cf52f3c3d1a2`): 1,554/1,554 URLs checked; 1,090 reachable, 343 restricted/rate-limited, 44 redirect-limit, 37 unverified, 22 missing candidates, 18 inconclusive HTTP. All 22 have prior dispositions (10 independent-access, 12 alternate leads); Vermont AG root now restricted/rate-limited, retain its existing alternate-lead disposition. Three editorial flags retain reviewed dispositions. No new untriaged missing/editorial candidates; no automatic source or claim upgrade.

### Remaining integration and release gates

- [ ] #313 accuracy batches 06–08 and Translations: reconciled candidate `8fa799d9` on `ee01f5ea`, 13 nontracking blobs preserved; prior head 78c14197 passed four CI runs, current head governance/preflight passed, corpus pending at checkpoint. Candidate registry 276 → 292; not a merged count. Agent has claimed Sources audit S1 on the same branch; coordinate before further edits. Inaccessible specialist articles, lexical full texts and other source gates remain open.
- [ ] #319 composition chronology (layout and source requirements only) and #320 divine deception/discernment (research queue only): existing docs PRs; reconcile in serialized slots, preserve separate ownership. #319 unchanged rerun passed after pagination failure; do not waive browser tests. #318 chronology research, #311 visual-comprehension checklist and #317 historical facets remain separate approved work.
- [ ] After approved changes integrate, freeze an exact candidate and validate applicable CI, generated outputs, full visual matrix/changed regions, new link/editorial findings, sources and publication permissions. Do not repeat review on an identical tree. Existing mobile masthead density, duplicate-looking pagers, horizontal section-link discoverability and Law table edge require bounded follow-up; not established accessibility failures.
- [ ] Actual keyboard traversal, browser zoom/reflow (200%), accessibility and production fonts remain unaccepted; local browser policy blocks manual navigation. Automated proxies and screenshots do not establish acceptance.
- [ ] **Administrative release blocker:** GitHub API reported main/dev unprotected, required checks empty and repository rulesets empty; detailed protection endpoint denied 403 and environment approval not verifiable. Administrator must establish effective PR-only protections, applicable required checks, prevent force push/deletion and explicit production approval without deadlocking initial main preflight. Never test by pushing main. No production settings changed.
- [ ] Explicit owner sign-off on the exact integrated candidate before dev-to-main promotion or deployment. No release authorized.

Coordination: [#284](https://github.com/imanisworld/religion-knowledge/issues/284). Preserve concurrent work and evidence limits.

Baseline: dev `521e2243dee0ee211790a462e0ce8c7d87f2015c`, all six original integrations merged. This is a bounded pre-release inspection, not final acceptance of pending PRs.

- Dev push corpus 47448579179, governance 47448579181, Gender browser QA 47448579130 and external link audit 47448578989 all passed.
- Visual artifact 15900617683: exact release revision, trackedChanges=false, 940 Search entries; 14/14 expected representative screenshots (seven 1280×900, seven 390×844), independently decoded, none uniform. Prior #306 artifact 15901217446: 92/92 nonblank full-matrix captures at the tested synthetic merge, not proof of later revisions.
- External link report 15900099922: 1,554/1,554 checked; 1,084 reachable, 348 restricted/rate-limited, 44 redirect-limit, 36 unverified, 23 missing candidates, 19 inconclusive HTTP. Three editorial findings all have prior reviewed dispositions (one owner wording and two quotations). New missing candidate `https://ago.vermont.gov/` returned 404 in this scan and is absent from the review register; confirm actual source/alternate before replacing, do not equate reachability with evidence validity.
- Existing shared shell, deterministic reading settings enhancement, dynamic public page inventory, public-link and Search-destination tests protect inheritance. #315 owns collections and discovery; avoid competing edits.

## Preventive fix
General visual capture previously used a 10 KB compressed file size heuristic despite the blank-image failure in #291. Replace it with deterministic PNG integrity, actual viewport image dimensions, pixel color and capture-plan checks, using the existing Node runtime. Reject stale/extra files, missing or duplicate entries, damaged or unsupported screenshot formats and blank/near-uniform captures. No extra dependency or browser launch. This is not a visual-content, exact CSS viewport, theme or accessibility assertion; #291 retains its stronger same-session case-state test. Partial blank areas and layout/visual interpretation still require review. Unit tests exercise all PNG row filters, opaque RGBA, padded blank images, malformed/truncated images and directory mismatches.

## Final candidate checklist
- [ ] Reconcile #315 and documentation PRs without losing source queue or stable routes. Finish independent research gates separately.
- [ ] Freeze exact dev revision; verify applicable corpus/governance/preflight, packaging and affected browser workflows, derived output consistency and actual full screenshot matrix with revision/plan identity.
- [ ] Inspect every public page in both themes and mobile/desktop; check direct links and reading position, stable selection, contrast, no obscured content, and real keyboard traversal and actual browser zoom/reflow (including 200%). Check production fonts in a permitted browser. Automated focus checks are not full keyboard acceptance.
- [ ] Review all new editorial/link dispositions and verify material historical/source claims and applicable specialist/community permissions; preserve unresolved evidence labels.
- [ ] Administrator verifies required checks, PR-only main protection and production approval. No unverified hosted preview, release tag, or production deployment.
- [ ] Explicit owner sign-off on exact reviewed candidate and approved dev-to-main PR; only then follow existing deployment and post-release validation.

This workstream does not edit research, collection/navigation implementation, publication status or shared root tracking files while their integration owner is active. Coordination in #284; link this memo at the next shared documentation checkpoint.

**Local validation:** exact committed verifier/test Git blob hashes matched the locally tested copies. All four unit tests passed on local Node 22.16.0; the verifier also accepted all 14 baseline and 92 prior full-matrix PNGs (106 total), with the full set checked in about one second. CI on repository Node 24 and fresh browser captures remains required. Reconciled the #314 documentation-only dev advance without changing its files.

## CI and link-disposition follow-up

Exact head `49d6bce5` passed corpus 47449814667, integration preflight 47449814662 and governance 47449814613. Dev advanced through #310 to `96d169d1`; preserve all four documentation changes. Reconciled candidate requires fresh CI.

Reconciled every missing candidate in artifact 15900099922 against its recorded `priorReview`: 10 independent-access and 12 alternate-lead dispositions retained unchanged; one newly flagged URL, https://ago.vermont.gov/, had no prior disposition. It occurs only at the Vermont attorney-general office-source field in the state-context data (as of 2026-10-20). The root returned 404 in CI and direct web opening failed; independently indexed official https://sos.vermont.gov/vsara/research/executive-branch/state-officers/attorneys-general lists Charity Clark from 2023 and term ending January 2027. Indexed official https://ago.vermont.gov/blog/2026/09/21/attorney-general-clark-secures-lawsuit-win-preserving-access-key-social-services also names her in that office. Direct opening failed for both. Record alternate-lead, not replacement-verified; no source/claim data changed and no affiliation inferred. Existing exact-document/edition and legal snapshot review limitations remain. All 23 triaged; no new editorial candidates.

Root STATUS, TODO and website-audit records now carry this checkpoint in the #316 candidate. Final combined visual/interaction review depends on #315's merge. Actual manual keyboard and zoom acceptance remains blocked by local browser policy; owner approval and administrative controls remain separate gates.
