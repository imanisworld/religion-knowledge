# Sources & Primary Texts audit, batch S1

5 December 2026. Base: dev `2e59acb`. This is an AI-assisted source check, not independent specialist review. It follows pass 07 ([#279](https://github.com/imanisworld/religion-knowledge/issues/279)). Checked against the current text, the #279 items (Mesha, Sefaria help, Dead Sea Scrolls, Pliny, Sinaiticus/Mark/John, Paul, History for Atheists) are already implemented, so they were not redone.

## Defect: unattributed quotations shown with raw citation markup

Four passages in `Sources_and_Primary_Texts.md` contained leftover search-tool markup. Each took the form `<cite index="N-1">…</cite>`. The public `sources.html` showed this markup, and it is also on production main. The text inside it was copied from an unnamed source; for the Merneptah and Sennacherib passages, the wording matches the current Wikipedia articles. Each passage was checked against a named source and restated in plain words with a link. The original wording, preserved verbatim:

| Location | Original text (verbatim) | Replacement basis |
|---|---|---|
| §1.1 Merneptah | <cite index="54-1">The last three of its 28 lines deal with a separate campaign in Canaan, and a majority of scholars translate a set of hieroglyphs in line 27 as "Israel."</cite> | Wikipedia's [Merneptah Stele article](https://en.wikipedia.org/wiki/Merneptah_Stele), attributed by name as a summary of scholarly opinion. Primary translation: Breasted, [*Ancient Records of Egypt* vol. 3 (1906)](https://archive.org/details/ancientrecordsof03brea_0) §617, p. 264 (Israel line just before the marker for line 28) and §605 ("his seed is not" is a conventional phrase). Registry entry SRC-MERNEPTAH-002. |
| §1.4 Sennacherib (description) | <cite index="57-1">Three near-identical complete hexagonal clay prisms — the Taylor and Jerusalem Prisms (691 BC) and the ISAC prism (689 BC) — plus at least eight fragmentary prisms in the British Museum.</cite> | Wikipedia, [Sennacherib's Annals](https://en.wikipedia.org/wiki/Sennacherib%27s_Annals), named as the source. The British Museum and ISAC catalogue records were not checked (the ISAC URLs tried returned 404). Registry entry SRC-SENNACHERIB-002, confidence medium. |
| §1.4 Sennacherib (comparison) | <cite index="57-1">It gives a different perspective on these events from the Books of Kings, and some passages in 2 Kings 18–19 agree with at least a few of the claims on the prism.</cite> | The [Israel Museum display page](https://www.imj.org.il/en/exhibitions/special-display-assyrian-campaign-judah-told-sennacherib-prism) names 2 Kings 18–19, Isaiah 36–37 and 2 Chronicles 32. The unattributed "agree with at least a few of the claims" judgment was dropped; the section's existing tribute/deliverance comparison is kept. |
| §2.3 Josephus | <cite index="35-1">Josephus published the Antiquities eighteen years after the War, in the thirteenth year of Domitian.</cite> | Josephus, *Ant.* 20.267 ([Whiston](https://penelope.uchicago.edu/Josephus/ant-20.html)). The "eighteen years after the War" interval is not stated in the passage and was dropped. Registry entry SRC-JOSEPHUS-003. |

## Other change

- §2.1 heading: `### 2.1 Sefaria — the whole Jewish library, free` was changed to "Sefaria — a free digital library of Jewish texts". "The whole Jewish library" overstates the collection, as #279 asked to correct. The section anchor (`#s2-1`) is unchanged.

## Link check (all 39 unique external URLs, 5 Dec 2026)

- **Loaded (HTTP 200):** 29, including two USCCB chapter pages that returned 403 on the first attempt; 2 Kings 19 loaded on retry. These include Livius (Mesha, Sennacherib), the Louvre AO 5066 record, IAA/Leon Levy, the Israel Museum, the British Library catalogue and the BL repository record, Dickinson Tacitus, the York Pliny text, Perseus, Sefaria, the Cambridge Houghton article and the Fleming chapter abstract, Biblical Archaeology Review, the Egyptian Expedition article, islam.museum, quran.com and History for Atheists.
- **Blocked to automated access (403):** academic.oup.com (Schmidt 2025), help.sefaria.org and sunnah.com. These are not evidence of dead links.
- **No response from this environment:** dss.collections.imj.org.il (`http://`), the `http://` addresses for earlychristianwritings.com (the `https://` version loads), www.codexsinaiticus.org and codexsinaiticus.org.
- **Not checked (host not allowed):** bibledudes.com, adfonteslibrary.org, thejewishmuseum.org, journals.sagepub.com (the Mason DOI resolves to it).
- Reachability does not establish that a page supports the claim cited to it. Passage-level support was checked only for the sources named in the table above.

## Open items

- `The_Other_Side.md` has the same markup defect in three passages (§§ on the Quadriga, the literal sense and *sensus plenior*). Not claimed in this batch.
- The British Museum and ISAC records for the prisms; the John 7–8 Sinaiticus leaf (site unreachable).
- Passage-level checks of the remaining cited pages.
- The scanner run by `scripts/audit-site-quality.py` did not flag the raw markup. That is worth a regression check (see TODO).

No production promotion.
