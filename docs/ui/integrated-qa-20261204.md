# Integrated QA and release handoff — 4 December 2026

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
