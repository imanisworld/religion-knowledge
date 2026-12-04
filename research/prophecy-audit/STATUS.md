# Biblical Prophecy Audit — Status and Handoff

**As of:** October 20, 2026  
**Repo:** `imanisworld/religion-knowledge`  
**Merged PR:** [#202](https://github.com/imanisworld/religion-knowledge/pull/202), 20 October 2026. Original branch: `research/prophecy-evidence-20261020`.  
**Release status:** The bounded 65-case edition was merged with a scoped consolidation-freeze exception and the owner's accepted evidence limitations. The final merged repository passed the corpus and research-governance validations; [Cloudflare deployment workflow](https://github.com/imanisworld/religion-knowledge/actions/runs/39492093720) completed successfully for main commit `cf756397`. Direct unauthenticated HTTP retrieval of the live site could not be confirmed in this review. Source discovery, manuscript checks and 21 new leads remain follow-up research.

## Counts and meaning

| Measure | Count | Scope / verification status |
|---|---:|---|
| **Source-linked research cases** | **65** | On canonical `main` in `records.json`, `index.md`, HTML, comparison matrix and Search |
| **Research batches** | **11** | Batch IDs and individual states are in `records.json` |
| **Initially internally reviewed** | **11** | Initial assistant review, not independent scholarly verification |
| **Cases reviewed case by case** | **65/65** | Claude AI review, 20 Oct 2026; not independent; 11 cites only partly confirmed (REVIEW.md) |
| **Ten classic Matthew formula quotations** | **10/10** | Defined narrow subset; not every quotation/allusion in Matthew |
| **Supplemental candidate seed** | **50 locations** | Working seed; not a comprehensive number of biblical prophecies |
| **Seed locations with specific case records** | **48/50** | Distinct later reuses or claims are registered |
| **Seed locations directly covered by earlier cases** | **2/50** | No unnecessary duplication |
| **Seed locations unaddressed** | **0/50** | **Original seed complete; corpus discovery NOT complete** |
| **Full AI review (all 65)** | **Done 20 Oct 2026** | Claude review, not independent; verdict matrix in REVIEW.md; 0 overstated, 0 collapse, corrections applied |
| **Independent external review** | **Not performed — waived by the owner (20 Oct 2026, reconfirmed)** | See "Owner decision" below |
| **GitHub release / Cloudflare deployment** | **Merged; deployment workflow passed** | Main commit `cf756397`; direct live-site HTTP check still unconfirmed |

**Important:** 65 cases, 50 seed locations, and ten Matthew formula quotations describe *overlapping sets*; do not add them together. This seed was assembled as a starting list rather than an exhaustive inventory of every prophecy, and none of the 54 newer cases should be described as independently verified.

## Owner decision — review gate (20 October 2026)

**Decision:** The owner accepts the documented limits of the AI reviews in place of an outside specialist review for this module.

**History:** This decision was first recorded in commit 9be4d3b. Commits bd2c60e–63ab1ce then withdrew it because no explicit waiver had been verified. On 20 October 2026 the owner was asked directly, in the Claude Code session, whether a waiver had been given ("Did you mean to accept the documented limits in place of outside review?"). The owner answered "Yes — I accept, both PRs", covering this PR and #213. The decision is restored on that basis.

- **Completed:** an internal review of the first 11 cases, an adversarial pass, and a full Claude verdict matrix for all 65 cases (`REVIEW.md`), with corrections applied across the records.
- **Not done (accepted as limits):** independent human specialist review; Hebrew, Greek and Aramaic collation; page-level reading of paywalled scholarship; confirmation of the scholarly references marked partly unconfirmed; wider inventory and source research.
- **What this does not do:** it does not lift the consolidation freeze or authorize a merge or deploy. Public text must still label this material as AI-reviewed, not independently validated.

## Batch register

| Batch | Count | Theme | Control |
|---|---:|---|---|
| 1 | 11 | First textual/historical cases | Initially internally reviewed |
| 2 | 6 | Matthew formula uses | Full claim review pending |
| 3 | 5 | Luke/Acts/John/Hebrews reuses | Full claim review pending |
| 4 | 3 | More Matthew claims | Full claim review pending |
| 5 | 5 | John and Acts claims | Source spot-checked; full review pending |
| 6 | 5 | John, Romans, Hebrews | Source spot-checked; full review pending |
| 7 | 6 | Cyrus, Babylon, Tyre, Nineveh | Source located; full review pending |
| 8 | 5 | Damascus, Edom, Haggai, Zechariah | Source located; full review pending |
| 9 | 6 | Daniel 2, 7, 8, 9, 11 and 12 | Source located; full review pending |
| 10 | 7 | Jesus/Paul time-sensitive claims | Source located; full review pending |
| 11 | 6 | Revelation 1/13/20–21; Mark 1, John 19, Acts 8 citations | Source located; full review pending |
| **Total** | **65** | | |

## Batch 11 findings and limits

- **Revelation 1/22:** The author tells contemporary Asian churches what must happen `en tachei` ('soon') and that the time is `engys` ('near'). Whether these apply to first-century crisis, rapid commencement, or a yet-future cosmic culmination needs an explicit argued interpretation. [USCCB Revelation 1](https://bible.usccb.org/bible/revelation/1) and [22](https://bible.usccb.org/bible/revelation/22).
- **Revelation 13:** A Roman imperial context and the Nero Caesar numerical reading are well supported; **616** is an ancient variant. [Max Nelson (2025)](https://doi.org/10.1093/jts/flaf015) proposes a Claudian alternative, so the decoder is not an undisputed fact.
- **Revelation 20–21:** One thousand years, resurrection, judgment and new Jerusalem are apocalyptic imagery reused from Isaiah/Ezekiel. Millennial traditions disagree; universal physical abolition of death has not been independently observed.
- **Mark 1:2–3:** Mark combines Exodus 23:20, Malachi 3:1 and Isaiah 40:3 and the early textual reading names 'Isaiah' rather than 'the prophets'; note the critical manuscript evidence and ancient composite-citation practice.
- **John 19:24:** Psalm 22's two parallel lines about garments become two narrated actions in John. The narration is evidence of a Gospel interpretation, not independent confirmation of soldiers' exact clothing arrangements.
- **Acts 8:32–35:** The quotation uses Isaiah 53's **ancient Greek** form, including 'in humiliation justice was taken away', differing from Hebrew 53:8. The Ethiopian official's question makes the identity issue explicit.

## Expanded completeness search — new leads

The original **50-location supplemental seed has been completely mapped**, but a first wider completeness pass identified **21 additional unresearched candidate loci** in [discovery-queue.json](discovery-queue.json). These include Davidic dynasty promises, national restoration, Jeremiah's wider Babylon oracles, Zechariah's Branch, delayed-parousia explanations, and more Revelation visions. Some overlap earlier source passages, so deduplication must precede adding canonical cases.

**Separate counts as of this checkpoint:** 65 canonical research cases; 50/50 original seed loci mapped; **21 provisional new leads**, none promoted as complete; 54 later canonical records await detailed source review. The wider inventory search is ongoing and additional omissions may be found.

## Open research work after release

1. Search systematically for omitted claims outside the **original fifty-locus seed** and define the inclusion/deduplication rules in an inventory methodology.
2. Review **54** cases against Hebrew/Aramaic/Greek primary passages, manuscript variants, real scholarly publications, chronological and independent historical sources; revisit the earlier eleven if new evidence requires correction.
3. Continue reader/Search/mobile regression testing whenever content changes; the release-candidate and main CI workflows passed on 20 October 2026.
4. Keep the 11 partly unconfirmed scholarly citations and 21 discovery leads visible as open limits. Outside specialist review remains optional for this bounded edition; any newly promoted case still requires a verifiable source passage.

**Files:** [records.json](records.json) · [inventory.json](inventory.json) · [index.md](index.md) · [REVIEW.md](REVIEW.md) · [TODO.md](TODO.md).


## New interpretive-comparison layer (20 October 2026) — DRAFT, unmerged

A separate public-facing Christian-reception comparison has been prepared for **all 65 already audited cases**, with **141 short interpretive examples** in `christian-interpretations.json`, a dedicated methodological explanation and collapsible comparisons in `prophecy-audit.html`, and matching bounded prose in `index.md`. This new layer was not part of the previously merged 65-case source audit and should not inherit its release approval automatically.

**Source-level caution:** Catholic Catechism and Orthodox Church in America teaching pages substantiate broad interpretive commitments; Reformed ministry guides and four-view surveys summarize approaches; the Seventh-day Adventist Fundamental Beliefs substantiate the **specific** 1844 heavenly-sanctuary doctrine. Most of the 141 examples **have general-method or comparative references, not individual verse-specific church-authority endorsements**. They are illustrations of Christian reception, not established denomination-wide agreement, not new historical-corroboration findings, and not a substitute for original-language review.

**Current:** this new layer is **research/reader change staged for review**, not 141 independently primary-verified interpretations; no alteration to the original historical-evidence verdicts or to the 65-case count. Verify all source URLs, case mappings, generated Search consistency, responsive reader behavior and accessibility before any merge/deployment. Broader site cross-links (Translations, Law & Covenant, The Strongest Case, Study Notes and Illness) remain prospective rather than silently duplicated.


## First passage-specific Christian-interpretation verification (20 October 2026)

A focused follow-up of eight contested passages found **14 of the 141 explanatory perspectives** with accessible original Christian teaching or a named author's **actual commentary on that passage**. These 14 now link the passage itself and have source level `passage_specific_primary_statement`. Another **126 retain general approach/comparison sources**, and **one official Catholic millenarianism statement is doctrinally direct but does not settle a full Revelation 20 verse-by-verse exposition**. These labels are about the **source of a Christian interpretation**, never about historical fulfillment being corroborated.

Specifically documented: the Catholic Catechism §497 on Isaiah 7:14; the evangelical GotQuestions author's near/far Isaiah 7 distinction; OCA Holy Friday usage and a named evangelical article on Isaiah 53; Keith Mathison versus John Walvoord on Jeremiah 31/Hebrews 8; official Adventist General Conference belief 24 on 1844; Mitchell L. Chase versus Michael J. Vlach on Daniel 9; R. C. Sproul on Mark 13:30; D. A. Carson's recurring-power reading of Revelation 13; and Keith Mathison's comparisons of three Revelation 20 schools. A Catholic catechism's rejection of millenarianism has **not** been misrepresented as an Orthodox teaching or a complete officially mandated millennium scheme.

All 65 original source-audit historical verdicts and original-language limitations are unchanged. The other 126 Christian reading examples still require direct source-level checks before any stronger denominational claim. **This remains draft PR #250**, safely based on merged #248.

## Second targeted passage-specific review — four verified positions

Four additional named-source readings have been linked in the registry and synchronized to public HTML and research Markdown. This brings the source-scope totals to **18 / 141 passage-specific**, **122 broader comparative/framework**, and **1 doctrine-only**. This establishes interpretation attribution only, not independent historicity or denominational consensus.

| Passage | Upgraded reading | Specific evidence |
|---|---|---|
| hosea-11-1 | Israel recapitulated in Jesus (Richard Belcher) | [Source](https://www.thegospelcoalition.org/sermon/interpretation-part-2/) — Richard Belcher directly examines Hosea 11:1 and Matthew 2:15; this named interpreter does not represent official Catholic or Orthodox doctrine. |
| jeremiah-31-15 | Exile lament typologically reapplied (Themelios author) | [Source](https://www.thegospelcoalition.org/themelios/article/who-is-the-prophet-talking-about-some-reflections-on-the-new-testaments-use-of-the-old/) — Themelios scholarly article directly discusses Jeremiah 31:15 and Matthew 2:17–18 as typological reuse; no Catholic denomination-wide endorsement inferred. |
| micah-5-2 | Bethlehem birthplace prediction (Ligonier reading) | [Source](https://learn.ligonier.org/devotionals/bethlehem-ephrathah) — Ligonier's Micah 5:2 devotional directly identifies Bethlehem as a predictive messianic birthplace; a representative Reformed ministry reading, not historical verification. |
| zechariah-9-9 | Triumphal-entry fulfillment (Michael P. V. Barrett) | [Source](https://www.thegospelcoalition.org/commentary/zechariah/) — Named commentator Michael P. V. Barrett directly discusses Zechariah 9:9 and the Gospel triumphal-entry accounts; theological fulfillment reading only. |

The other readings in those same cases retain their earlier broad-source labels. The 65 original historical assessments remain unchanged. PR #250 stays draft.


## Dev integration checkpoint

**Dev integration: Gender QA and prophecy comparisons (4 Dec 2026).** Prior integrated dev `35b0e74` passed [corpus](https://github.com/imanisworld/religion-knowledge/actions/runs/47396646113), [governance](https://github.com/imanisworld/religion-knowledge/actions/runs/47396646192), [timeline data](https://github.com/imanisworld/religion-knowledge/actions/runs/47396646203) and [timeline UI](https://github.com/imanisworld/religion-knowledge/actions/runs/47396646106). Integrate #251 (`9ec31ee4`) QA-only script and workflow, extended to dev/PRs to dev; Gender Over Time HTML unchanged. Integrate #250 (`021c4874`) existing 65-case Christian readings candidate after confirming original prophecy data, HTML and research index baselines unchanged. 141 illustrative readings: 18 passage-specific attributed statements, 122 general-framework examples, one official doctrine-only statement. Original historical findings unchanged; preserve the existing newer post-release checklist and append the staged-layer tasks. No stronger denomination-wide or fulfillment claims inferred. Prior #202 exception covers only original 65-case edition; new readings require their own production review. Combined CI and four human-reviewed screenshots, source/interpretation acceptance and owner approval still pending. Main stays `fea8e48`; no production promotion. #283 translation correction branch requires generated outputs and integrated checks; #240 Law reconciliation requires preservation of current navigation, claim IDs, search and pending-causation gates. Do not integrate superseded #218–#225 separately. Coordinate via #284.


**Field-parity review (#245, 4 December 2026):** On integrated dev `4c9e7f6`, compared all 65 structured historical cases to their committed HTML cards (650 displayed content-field values, 287 reference label/URL pairs), and all 141 Christian readings to HTML and research Markdown (label, explanation, exact source URL and source-scope caveat per reading, all 26 source keys used). Three initial historical mismatches were Markdown emphasis rendered as HTML; zero substantive content mismatches. Source-level captions: 18 passage-specific, 122 broad-approach, one Catholic doctrine-only row with explicit limitation in its title and text (generic approach-link caption); structured attribution boilerplate is summarized by public method/row-level scope rather than repeated literally. Internal research bookkeeping, review/batch metadata, and registry keys are not displayed as article content; no internal GitHub/research-file links found on the public page. Added two parity checks to the existing `tests/prophecy-christian-views.test.mjs` (no new dependencies, content, claims or status upgrades). This is a bounded data-to-committed-reader audit, not verification of cited passages, specialist acceptance, browser visibility or production release. Earlier #202 bounded exception does not authorize the new layer. Keep 122 framework-level reading source checks, broader 54 case-source checks and final human/visual review open. Do not repeat this field-parity pass unless source or reader changes; use regression results. Integration of the new tests requires exact-head CI.


**Prophecy Christian interpretation source review — pass 03 (4 Dec 2026):** #293 field-parity implementation merged; do not repeat. Bounded author-passage retrieval for four existing framework readings (Psalm 22 and Isaiah 40:3); see `research/prophecy-audit/CHRISTIAN_INTERPRETATION_SOURCE_REVIEW_20261204_PASS03.md`. Four candidate attributions supported at narrow author/institution scope; not independent fulfillment evidence. Structured/public reading counts remain 18 passage-specific, 122 framework, 1 doctrine-only until synchronized, governed implementation. No historical verdict, public content or registry change; preserve original wording and source gates. Next integrate this memo, then implement only the four scoped changes.
