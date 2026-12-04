# Repeatable development integration

Owner direction, 4 December 2026. Main is production; dev is integration.

1. Start from current dev; one scoped PR per workstream targeting dev. Read STATUS/TODO and module queue; preserve concurrent work and review gates.
2. For overlapping registry edits, export common base, latest dev and incoming JSON. Run `node scripts/reconcile-claim-registry.mjs base.json latest.json incoming.json > merged.json`. Review before replacing the registry. Keeps unrelated changes and additions, stops on ID collisions, conflicting edits, duplicates and deletions. No silent claim removal; legitimate deletion requires explicit reviewed guard change.
3. Run npm ci and `node scripts/regenerate-derived.mjs`. Regenerates readers, Search and normalized data in order. Review and commit all changed outputs; run `node scripts/regenerate-derived.mjs --check` on the committed revision. CI generates all three families before checking drift and uploads an exact revision manifest and patch when stale. Inspect patch and verify exact base before applying; do not reuse stale artifacts.
4. Integration preflight checks target ancestry, dev-only promotion source and claim retention. All jobs read-only, no automatic commits/merges. Successful corpus runs on dev pushes upload the built reader site for review. Existing site-quality and browser audits remain intact. Artifacts are not hosted previews or confidentiality boundaries.
5. Record exact head, CI and pending reviews in PR/module status and short shared checkpoint. Reopen completed work only when a relevant source or code change invalidates it.
6. Freeze reviewed dev revision; explicit owner-approved PR to main, with all applicable source, visual and community reviews. Candidate deployment workflow requires successful same-repository main push (not PR validation). Current production unchanged until promotion.

## Administrative enforcement
Branch-protection read returned 403, repository rulesets list was empty. Authorized administrator must verify/enable PR-only main changes, required up-to-date Integration preflight/corpus/governance checks, no force pushes/deletion, and required production approval. Do not require path-filtered jobs on unrelated changes. Optional production environment approval adds a separate deployment barrier. No administrative enforcement or hosted preview claimed.


For committed public-derived files only, failed-generation CI also emits a bounded exact-base text transport for clients unable to retrieve ZIP contents. The ZIP remains available. Verify original and generated Git blob hashes before applying; never automatically push or include private material.
