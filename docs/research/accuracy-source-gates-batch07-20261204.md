# Accuracy audit #266 — remaining source gates, batch 07

4 December 2026. Continues [batch 06](accuracy-source-gates-batch06-20261204.md) on PR #313. AI-assisted source check; not independent specialist review. Additive Historical Framework edits only; existing wording and registry entries HF-SERAPEUM-001 and HF-XMAS-001 unchanged.

| #266 gate | Source actually read | Change made |
|---|---|---|
| L333 Alexandria / Serapeum ("no full article check; hold detailed verdict") | [Ammianus Marcellinus 22.16.12–13](https://penelope.uchicago.edu/Thayer/E/Roman/Texts/Ammian/22*.html) (Loeb 1940 translation, LacusCurtius): the Serapeum is described; "In this were invaluable libraries, and the unanimous testimony of ancient records declares that 700,000 books, brought together by … the Ptolemaïc kings, were burned in the Alexandrine war, when the city was sacked under the dictator Caesar." [Socrates, *HE* 5.16](https://www.newadvent.org/fathers/26015.htm) (NPNF), whole chapter: Theophilus obtains an imperial order, destroys the Serapeum, violence on both sides, images melted; no mention of books or a library. [Vestrheim 2016](https://eos.ptf.edu.pl/index.php/eos/article/view/203) abstract read on the journal page: Ptolemaic library destroyed in the war with Caesar (48 BC); Serapeum library "appears to be a Christian elaboration of a Jewish legend". | §10 Library paragraph: added the three sources. Registry HF-SERAPEUM-002. |
| L337 Christmas ("full comparative literature and calendars not read") | [Chronography of 354, Depositio Martyrum](https://www.tertullian.org/fathers/chronography_of_354_12_depositions_martyrs.htm) (after MGH *Chronica Minora* I pp. 71–72): first entry "VIII kal. Ian. natus Christus in Betleem Iudeae". [December calendar](https://www.tertullian.org/fathers/chronography_of_354_06_calendar.htm): 25 Dec "N·INVICTI· CM·XXX". | §10 Christmas paragraph: added both entries with translation. Registry HF-XMAS-002. The word *Sol* does not appear in the entry; "[Sun]" is marked as editorial. |
| L359 Fourth Crusade ("retained pending direct source check") | [Villehardouin](https://sourcebooks.fordham.edu/basis/villehardouin.asp) (Marzials translation, Internet Medieval Sourcebook): Venetian debt and the Zara proposal; the deposed prince Alexius's appeal. [Innocent III to his legate Peter of St Marcellus](https://sourcebooks.fordham.edu/source/1204innocent.asp) (adapted from Brundage): rebukes the legate for leaving the Holy Land and condemns crusader violence in Constantinople. | §10 Crusades paragraph: added both. Registry HF-CRUSADE4-001. |

## Limits

Translations only; Latin/Greek/Old French texts not collated. The Innocent III text is an abridged adaptation, and its date and register number were not recorded on the page. Niketas Choniates, Robert de Clari, Rufinus, Eunapius and Aphthonius not read. The full Vestrheim, 2022 *Klio* and Nothaft (2012) articles not read. Modern debate on whether the Fourth Crusade's diversion was planned was not reviewed. Ammianus's wording does not settle whether a Serapeum library existed in his own day.

## Still open in #266

Mithras/Dionysus/Krishna parallels; gender-evidence conclusion (L475, no representative sample possible from primary texts alone); science–religion historiography (BJHS Themes 2024 full article). Deferred, not claimed.

## Validation

Regenerated `history.html` and the normalized history records; `validate-claim-registry`, `validate-evidence-delta`, `validate:reader-sync`, registry carry-forward (276 → 283, no existing entry changed) and `node --test` 161/161 passed locally after rebuilding `dist/`. Exact-head CI pending. No production promotion.

## Correction (batch 08, 4 Dec 2026)

The gate table above calls the Library and Christmas paragraphs "§10". They are in `Historical_Framework.md` §9 ("Common skeptical claims"); only the Fourth Crusade paragraph is in §10. The public anchors for HF-SERAPEUM-002 and HF-XMAS-002 were corrected from `history.html#s10` to `#s9` on PR #313 before merge. The table above is kept as originally written.

