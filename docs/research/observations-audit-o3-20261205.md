# Observations audit, batch O3: §12.13 Census *Eleph*

5 December 2026. Branch `claude/research-queue-20261205` (PR #324). This is an AI-assisted bounded source check, not independent specialist review.

## Result: Holds, and the advice to concede the philology is withdrawn

| Claim | Source | Verdict |
|---|---|---|
| Low end of the spread is about 5,550 | Petrie, *Researches in Sinai* (1906), pp. 211–213, archive.org `researchesinsina00petruoft` | **Holds.** Petrie reads *alaf* as families/tents and reaches "5,550 and 5,730 in the two census lists". This is a total population, not fighting men. |
| Humphreys about 20,000 | Adair, *HIPHIL Novum* 10.1 (2025), full article | **Holds.** Adair refers to "his population estimate (c. 20,000 Israelites)". |
| Upper end about 72,000 (Wenham) | Humphreys, *VT* 48 (1998), introduction | **Search excerpt only.** Brill blocks automated access, and Wenham was not read. |
| The unit method fails | Num 1:21–46 (JPS via Sefaria); Adair Eq. 6 | **Strengthened.** The tribal totals sum to 598 *eleph* + 5,550. That equals the stated 603,550 only if 1 *eleph* = 1,000. |
| "Don't contest the *eleph* philology" | Adair; Flanders, *Biblica* 99.4 (2018), cited via Adair | **Too concessive.** There is a published grammatical case (the conjunction *waw*, the singular *eleph*), and the chapter's own arithmetic shows the writer meant "thousand." |
| Hoffmeier (2005): 153–59 | Secondary citation only | **Not read.** |

An audit block was appended after §12.13. The original wording is preserved. Registry: FG-ELEPH-001.

## Access

- tidsskrift.dk and brill.com were added to the personal environment. Brill returns a CloudFront 403 to automated requests.
- The Humphreys PDF found on a third-party personal site was not used, because its authorization is unclear.

## Build

`records.field-guide.js` is now 2,020,680 bytes, about 79 KB under the 2.1 MB cap. The chunk-split decision is still open.
