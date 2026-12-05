# Translations audit, batch T1

5 December 2026. Branch `claude/research-queue-20261205` (PR #324). This is an AI-assisted bounded source check, not independent specialist review.

## Scope

This batch checks the factual claims in `Translations.md` §2 and §5 that the #282 passes did not test. Those passes covered the ESV, Junia and NRSVue claims and their gates in `translations-pass08-source-gates-20261204.md`; this batch does not repeat that work.

## Findings

| Claim (location) | Source read | Verdict | Change |
|---|---|---|---|
| NKJV footnotes identify critical and Majority Text variants (§2) | BibleGateway NKJV notes. Matt 17:21: "NU omits v. 21." Rev 22:19: "M may God take away" and "NU, M tree of life." | **Holds** | Additive: two examples and an explanation of NU/M. Registry TR-NKJV-001. |
| The KJV includes the Johannine Comma (§2) | BibleGateway KJV 1 John 5:7: "For there are three that bear record in heaven, the Father, the Word, and the Holy Ghost: and these three are one." | **Holds** | None. |
| The KJV renders Sheol as "grave" (Gen 37:35), "hell" (Ps 9:17) and "pit" (Num 16:33) (§5) | BibleGateway KJV, all three verses. | **Holds** | None. |
| NLT Lev 18:22 uses "homosexuality" and specifies conduct (§5) | BibleGateway NLT: "Do not practice homosexuality, having sex with another man as with a woman. It is a detestable sin." | **Holds** | None. |
| Hoover 1971 is "an important philological lead"; responses not yet checked (§5) | Crossref records and the Cambridge Core landing page for Hoover, *HTR* 64.1 (1971): 95–119. Only the opening paragraph and some footnote excerpts are visible. Crossref record for J. C. O'Neill, *HTR* 81.4 (1988): 445–449. | **Holds**, now more specific. | Additive: Hoover builds on Jaeger's idiom argument (*harpagmos* without the literal sense of seizure), and O'Neill's 1988 response is named. Hoover's conclusion and O'Neill's position are stated as unread. Registry TR-HARPAGMOS-001. |

## Not done or blocked

- The print NKJV preface (its NU/M explanation) was not read.
- Hoover's conclusion, O'Neill's argument, and Wanamaker 1987 (listed among the works citing Hoover) are behind Cambridge access.
- Still open under #282: the RSV-burning newspaper reports.
- Not audited here: §1, §3 and §6. These are method guidance, not factual claims.
