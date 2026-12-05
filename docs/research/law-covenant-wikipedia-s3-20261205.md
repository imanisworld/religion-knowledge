# Law & Covenant: replacing Wikipedia-only citations, batch S3

5 December 2026. Branch `claude/research-queue-20261205` (PR #324). This is an AI-assisted bounded source check, not independent specialist review.

## Scope

A scan of every canonical root `.md` file for `wikipedia.org` links found:
- **The_Other_Side.md:** none.
- **Sources_and_Primary_Texts.md:** links kept only as labelled background (S2b).
- **Cited_Persons.md:** excluded, because it is under separate review (PR #212).
- **Law_and_Covenant.md:** four links supporting two claims.

No open PR touches `Law_and_Covenant.md`, so this batch takes those two claims.

## Findings

| Location | Original (verbatim) | Source actually read | Verdict and change |
|---|---|---|---|
| §3.1, 4QMMT | "It closes by saying that doing them "will be accounted to you as righteousness" (Abegg's translation, quoted in the [4QMMT overview](https://en.wikipedia.org/wiki/4QMMT))." | Martin Abegg Jr., ["Paul, 'Works of the Law' and MMT"](https://library.biblicalarchaeology.org/article/paul-works-of-the-law-and-mmt/), *BAR* 20:6 (Nov/Dec 1994). Read: opening paragraph, footnotes 1–3, endnotes 1–7. The article body is paywalled. Also read Ps 106:30–31 in the NRSVue (BibleGateway). | **Partly supported.** Abegg argues that MMT and Paul use the same phrase, "works of the law." His footnote 3 gives the Hebrew of the closing line: niphal *ḥāšab* + *lamed*, "as righteous[ness]," echoing Ps 106:31 (Phinehas). **Change:** added the article and the construction. The English wording and the c. 150 BCE date stay unverified, and that is now stated in the text. Registry: LC-4QMMT-001. |
| §6 table, Dispensationalism | "J.N. Darby (19th c.); popularized by the *Scofield Reference Bible* (1909) ([overview](https://en.wikipedia.org/wiki/Dispensationalism))" | *Scofield Reference Bible*, "New and Improved Edition" (Oxford UP; copyright 1909, 1917), [archive.org OCR full text](https://archive.org/details/scofieldreferenc0000revc_c2p1). | **Supported for Scofield.** The notes define a dispensation as "a period of time during which man is tested in respect of obedience to some specific revelation of the will of God" (Genesis 1 notes). They date Law "from Sinai to Calvary" (Ex 19:8 note), and set Israel the "earthly wife" against the Church, "the Lamb's heavenly bride" (Hosea 2 note). The Psalms introduction speaks of "the earthly people of God" and calls "the church, a heavenly people." **Change:** the primary quotations were added to the row. Registry: LC-DISPENSATION-001. |
| Primary-texts list | "- 4QMMT: [overview](…)" / "- Dispensationalism: [overview](…)" | As above. | The primary or specialist source was added beside each Wikipedia link. Wikipedia is kept as background only. |

## Not accessible or not done

- **4QMMT critical edition.** Qimron and Strugnell, *DJD* X (1994), is not reachable. Wise, Abegg and Cook, *The Dead Sea Scrolls: A New Translation* (1996/2005), is loan-only on archive.org, so its text could not be read. One archive.org upload of that book appears to be an unauthorized copy and was not used.
- **Scofield 1909 first edition.** Not compared. The copy read is the 1917 edition, whose copyright line reads "1909, 1917." OCR page numbers are unreliable, so the notes are cited by biblical location.
- **Darby attribution.** Not checked against Darby's own writings. The Wikipedia overview is retained for it.

## Validation

See the PR #324 body for exact-head results.
