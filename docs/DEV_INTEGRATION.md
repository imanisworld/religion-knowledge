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

## Keep it current without adding complexity (owner direction, 4 December 2026)

- Code: retain the existing static reader/generator architecture unless a demonstrated limitation warrants change. Prefer native APIs and supported stable tools. Use the shared Node LTS version and npm lockfile; verify upstream release/security notes and test major updates on dev. Pin third-party Actions to verified release commits. Node 24 is the existing corpus runtime; Node 26 LTS is available, but adoption requires compatibility checks. Weekly grouped Dependabot version proposals target dev; activation requires the configuration on the default branch. Review security alerts separately. No automatic merges or new build service.
- UI: reuse shared responsive components and CSS tokens; target [WCAG 2.2 AA](https://www.w3.org/TR/WCAG22/), with keyboard navigation, focus, zoom/reflow, touch targets, contrast and phone/desktop light/dark review. Check browser support for new APIs and provide readable fallbacks. Automated tests do not establish accessibility conformance.
- Research: use dated primary witnesses and relevant current specialist scholarship. Check publisher or DOI records for corrections, edition changes and retractions (including [Crossmark](https://www.crossref.org/crossmark/) when available); document actual access and opposing evidence. Newer does not necessarily mean more reliable. Reopen only affected claims when new evidence matters, preserving owner reflections and audit history.
- Efficiency: use existing CI, the research checklist and regular dev integration; review support/standards at least monthly. Record only material findings and changes. Avoid duplicate scans, new dashboards, extra review layers and architecture churn. No owner-approved release gate is relaxed.

For committed public-derived files only, failed-generation CI also emits a bounded exact-base text transport for clients unable to retrieve ZIP contents. The ZIP remains available. Verify original and generated Git blob hashes before applying; never automatically push or include private material.


- Follow-through: all Node workflows use the existing `.nvmrc` (24 LTS) and latest patch within that line, retaining verified pinned Actions. The link audit runs on relevant dev source changes and weekly on dev after the workflow reaches the default branch; avoids root tracking-doc-only reruns. Existing governance date checks now also reject impossible/future dates across the registry and report annual review cues for verified scholarly interpretations, not automatic expiration. Use [Web Platform Baseline](https://web.dev/baseline/) for browser support. Dev builds preserve 12 representative desktop/light and mobile/dark screenshot samples (temporary theme seed only) and exact release identity; human review and broader interaction coverage remain separate. Coordinate routine update proposals with existing evidence/change checklist; default-branch security PRs must be reconciled to dev first.

## Public research roadmap

The single curated manifest is `docs/ui/public-roadmap.json`; `scripts/build-public-roadmap.mjs` renders it at build time. Update only material public-safe status changes, cross-checking the relevant module and current development/production records. `lastReviewed` means a real status review, not build time. A `released` entry needs a verified deployment date and exact deployment evidence in the tracking record; merge alone is insufficient. Do not paste internal notes, unpublished results, personal material, deadlines or private paths. The raw manifest stays outside the public allowlist. Validate with existing corpus, local-link and roadmap browser tests; preserve final visual and release approval gates.

## Deployment configuration

Use only `wrangler.jsonc` and explicitly select it in deploy commands. Keep the exact tested Wrangler CLI version aligned between deploy.yml and validate-deployment-packaging.yml; review upstream release/security notes and update both in a scoped dev PR. The latter uses `--dry-run` with no Cloudflare credentials, validates packaging on relevant changes, and does not upload or deploy. Do not create formal release tags or deploy production before the existing acceptance and owner gates.

## Reviewed Cited Persons synchronization

The standalone Cited Persons reader is not a full projection of the working draft. `scripts/sync-reviewed-persons.mjs` maps only explicitly reviewed unresolved entries to their existing stable paragraph IDs; unrelated paragraphs and layout are preserved. Add or revise a mapped entry only with a source-specific review and regression in a scoped PR; do not use the map as status/promotion approval. Warning precedes content for Search. The unified generation check now includes the standalone reader; validate both canonical and public warnings, Search and unchanged marker counts. Do not expand to unreviewed entries or change status without the existing review gates.


For large generated text changes, the bounded CI handoff may encode exact line-copy runs `[old line index, count]` and literal lines rather than a unified patch. Split the exact preimage on newline, replay in order, join with newline, verify both Git blob hashes and manifest revision before committing. CI verifies round-trip equality; the ZIP remains authoritative and the 600 KB payload limit is unchanged. No automatic writes or expanded artifact scope.
