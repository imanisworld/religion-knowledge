# Biblical Prophecy Audit — Post-release Research and Maintenance Checklist

**Updated:** October 20, 2026 · [Status](STATUS.md) · [PR #202](https://github.com/imanisworld/religion-knowledge/pull/202)

## Completed: original bounded research seed

- [x] Map ten traditional Matthew fulfillment-formula quotations without duplicating source passages unnecessarily.
- [x] Research the 50 additional candidate claim loci: **48** now have claim-specific studies; **2** are covered by earlier source-specific records.
- [x] Document Hebrew, Greek, Aramaic and major variant differences wherever located, including disputed fulfillment classifications.
- [x] Complete the final six seed case drafts and integrate **Revelation 1/22, Revelation 13, Revelation 20–21, Mark 1:2–3, John 19:24 and Acts 8:32–35** into canonical research files.
- [x] Synchronize **65** research cases, **65** evidence matrix rows, **65** HTML case cards and **70** prophecy-specific Search sections on the research branch.
- [x] Preserve eleven initially checked cases separately from 54 cases still requiring full scholarly verification.
- [x] Update [STATUS.md](STATUS.md), [REVIEW.md](REVIEW.md) and PR handoff.

## New discovery leads from wider completeness search

- [x] Create [discovery-queue.json](discovery-queue.json) with **21 additional unresearched candidate loci**, provisional inclusion/exclusion principles, overlap links, and review questions. The first seed remains frozen at 50 mapped loci for honest progress accounting.
- [ ] Validate and research those 21 leads (Davidic promises, Isaiah/Micah restoration, Babylon/Edom, the Branch, John/Paul and later apocalypse/delay texts). Several may merge into existing studies after checking the exact source+later-use pair.
- [ ] Expand discovery across each canonical book and compare multiple independent catalogs; the 21 are an opening pass, never a claim of completeness.

## Next research work — corpus inventory discovery

- [ ] Define the unit of counting: an earlier prophetic source, a later reuse/fulfillment claim, or an independent historically testable prediction. Record both relationships without counting one story multiple times.
- [ ] Search *all* biblical books and major Jewish, Christian and historical-critical catalogs for omissions. Include messianic proof texts, national judgments, exile/return, conditional warnings, priestly/royal promises, explicit 'soon' language, and apparently failed predictions.
- [ ] Create a new *discovery queue* of omitted candidates with exact source locus, later use/event if any, original context, candidate kind and reason for inclusion. Never call the original 50 exhaustive.
- [ ] Research newly discovered candidates with original language, textual witnesses, dating and external evidence; track counts in `STATUS.md` without retrospectively inflating the original fifty.

## Internal source checks (54 later records)

- [ ] Verify all Hebrew/Aramaic/Greek wording against critical editions where available, with verse numbering, Septuagint differences and major manuscript variants.
- [ ] Check scholarly secondary references support the precise interpretations attributed to them. Distinguish source access from inference and quotation from independent historical evidence.
- [ ] Test all proposed fulfillment calculations and historical dates. Preserve failed/unfulfilled claims and conditional readings with equally strong scrutiny.
- [ ] Revisit the original eleven reviewed cases if any new evidence contradicts previous assessments.
- [ ] Deduplicate related traditions (for example, Jeremiah 49/Obadiah) and later NT use of already recorded original passages.

## Integration and bounded-edition release

- [x] The bounded 65-case edition passed case/reader/Search validations, received a scoped freeze exception, and was **merged and deployed** through [PR #202](https://github.com/imanisworld/religion-knowledge/pull/202); later navigation/pagination fixes were merged through PRs #230 and #235.
- [x] Owner accepted documented limitations and waived outside specialist review **for that bounded edition only** (STATUS.md); preserve accuracy about source limits.
- [x] Keep the separate 21-lead discovery queue and 54 source-check backlog recorded, without implying completeness.
- [ ] For **new** research changes, rerun case/reader/Search checks, test phone/laptop and light/dark navigation, and reconcile with the then-current `main`. The prior #202 release authorization does not authorize future additions.
- [ ] Work through the 21 unresearched leads, 54 detailed case-source checks and 11 partly unconfirmed scholarly citations where applicable; do not mark them complete from automated UI tests.

**Stop condition:** The inventory passes a documented completeness search for the declared scope, and every included distinct attribution has a verifiable source passage or is explicitly marked unresolved. There is no universally agreed single count of 'all prophecies.'


## Different Christian interpretations — new staged layer

- [x] Record two or more competing Christian understandings for each of the existing **65** cases, totaling **141** illustrative positions in `christian-interpretations.json`.
- [x] Distinguish official Catholic/Adventist doctrinal statements, Orthodox catechesis, independent ministry and comparative-school overviews; **do not treat all examples as formally endorsed church interpretations of exact verses**.
- [x] Place short comparison paragraphs on each public HTML card and keep matching methodological caveats in `index.md`; historical-evidence conclusions unchanged.
- [x] Add automated 65-card/141-view completeness and source-scope regression checks.
- [ ] Confirm individual verse-level theological school attributions against actual original denominational commentaries and scholarly pages; **framework-level links are incomplete evidence for case-specific characterization**.
- [ ] Rebuild/search-sync and check 390px/1440px, accessibility, keyboard-expanded details, source links and reading flow; independently review before merge.
- [ ] Later add concise contextual links in The Strongest Case, Study Notes, Translations, Law & Covenant and Illness where relevant—without copying 141 long examples into each reader.


- [x] First **eight-case passage-specific** source pass: upgrade **14** original church/author positions and explicitly mark **126** broader approach citations plus one Catholic doctrine-only citation.
- [ ] Source-gate the remaining **122** specific interpretation claims against official church verse commentary or a named author's source passage (do not equate verified viewpoint with historical fulfillment).
 
- [x] Second targeted source pass: four more direct author passages (Hosea 11:1, Jeremiah 31:15, Micah 5:2 and Zechariah 9:9); 18 direct, 122 general, 1 doctrine-only. Keep draft pending review.


## Dev integration checkpoint

**Dev integration: Gender QA and prophecy comparisons (4 Dec 2026).** Prior integrated dev `35b0e74` passed [corpus](https://github.com/imanisworld/religion-knowledge/actions/runs/47396646113), [governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47396646192), [timeline data](https://github.com/imanisworld/religion-knowledge/actions/runs/47396646203) and [timeline UI](https://github.com/imanisworld/religion-knowledge/actions/runs/47396646106). Integrate #251 (`9ec31ee4`) QA-only script and workflow, extended to dev/PRs to dev; Gender Over Time HTML unchanged. Integrate #250 (`021c4874`) existing 65-case Christian readings candidate after confirming original prophecy data, HTML and research index baselines unchanged. 141 illustrative readings: 18 passage-specific attributed statements, 122 general-framework examples, one official doctrine-only statement. Original historical findings unchanged; preserve the existing newer post-release checklist and append the staged-layer tasks. No stronger denomination-wide or fulfillment claims inferred. Prior #202 exception covers only original 65-case edition; new readings require their own production review. Combined CI and four human-reviewed screenshots, source/interpretation acceptance and owner approval still pending. Main stays `fea8e48`; no production promotion. #283 translation correction branch requires generated outputs and integrated checks; #240 Law reconciliation requires preservation of current navigation, claim IDs, search and pending-causation gates. Do not integrate superseded #218–#225 separately. Coordinate via #284.


**Field-parity review (#245, 4 December 2026):** On integrated dev `4c9e7f6`, compared all 65 structured historical cases to their committed HTML cards (650 displayed content-field values, 287 reference label/URL pairs), and all 141 Christian readings to HTML and research Markdown (label, explanation, exact source URL and source-scope caveat per reading, all 26 source keys used). Three initial historical mismatches were Markdown emphasis rendered as HTML; zero substantive content mismatches. Source-level captions: 18 passage-specific, 122 broad-approach, one Catholic doctrine-only row with explicit limitation in its title and text (generic approach-link caption); structured attribution boilerplate is summarized by public method/row-level scope rather than repeated literally. Internal research bookkeeping, review/batch metadata, and registry keys are not displayed as article content; no internal GitHub/research-file links found on the public page. Added two parity checks to the existing `tests/prophecy-christian-views.test.mjs` (no new dependencies, content, claims or status upgrades). This is a bounded data-to-committed-reader audit, not verification of cited passages, specialist acceptance, browser visibility or production release. Earlier #202 bounded exception does not authorize the new layer. Keep 122 framework-level reading source checks, broader 54 case-source checks and final human/visual review open. Do not repeat this field-parity pass unless source or reader changes; use regression results. Integration of the new tests requires exact-head CI.

- [x] #245 bounded Prophecy Audit structured-to-reader parity review completed on 4c9e7f6; no substantive drift found.
- [ ] Verify added parity regressions in current dev PR CI; retain all source and publication gates.


**Prophecy Christian interpretation source review — pass 03 (4 Dec 2026):** #293 field-parity implementation merged; do not repeat. Bounded author-passage retrieval for four existing framework readings (Psalm 22 and Isaiah 40:3); see `research/prophecy-audit/CHRISTIAN_INTERPRETATION_SOURCE_REVIEW_20261204_PASS03.md`. Four candidate attributions supported at narrow author/institution scope; not independent fulfillment evidence. Structured/public reading counts remain 18 passage-specific, 122 framework, 1 doctrine-only until synchronized, governed implementation. No historical verdict, public content or registry change; preserve original wording and source gates. Next integrate this memo, then implement only the four scoped changes.
