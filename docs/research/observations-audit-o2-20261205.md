# Observations audit, batch O2: §3.2 Biblical Slavery

5 December 2026. Branch `claude/research-queue-20261205` (PR #324). This is an AI-assisted bounded source check, not independent specialist review.

## Result: Overstated

| Claim | Source | Verdict |
|---|---|---|
| Lev 25:44–46 permits acquiring slaves from neighbouring nations as property | NRSVue (BibleGateway) | **Holds.** The same passage also forbids harsh rule over fellow Israelites. |
| "documented theological reversal" (Galatians 3:28 vs the household codes) | Existing §12.6 audit | Defers to §12.6, which treats the authorship of Colossians as overstated. |
| "Both sides claimed divine authority" | Stringfellow 1850 (registry HF-PROSLAVERY-001); Douglass, *Narrative* (1845), Appendix (Gutenberg) | **Holds.** Douglass: "I love the pure, peaceable, and impartial Christianity of Christ: I therefore hate the corrupt, slaveholding … Christianity of this land." |
| "a secular human rights framework" was needed | Douglass, as above | **Not established.** The Christian abolitionist argument is a counterexample. |
| "exegetically stronger … took a war" | Noll 2006 (cited) | **Not verified.** The book is loan-only. The open-access review (Huff, *Civil War Book Review* 10.1, 2008) sits behind a browser challenge on repository.lsu.edu, even after the host was added to the personal environment with owner approval. The causal claim is the project's own inference. |

An audit block was appended after §3.2. The original wording is preserved. Registry: FG-SLAVERY-001.

## Build note: record chunk size cap

With the O1 and O2 audits added, `records.field-guide.js` reached 2,002,963 bytes, above the `MAX_CHUNK_BYTES` limit of 2,000,000 in `scripts/import/generate-records.mjs`. That limit was raised twice before for the same file (1.8 → 1.9 → 2.0 MB, both documented in the code comment). Following that precedent, it is raised to 2.1 MB with a dated comment.

The durable fix is to split the Field Guide records into two chunks. That needs coordinated changes to `app/index.html` and `scripts/import/validate-app-data.mjs`, so it is left for the owner or the app-data workstream (#281) to decide. It is not done here.
