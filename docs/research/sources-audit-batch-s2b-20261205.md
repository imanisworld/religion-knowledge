# Sources & Primary Texts audit, batch S2b: does each source support its claim?

5 December 2026. Branch `claude/research-queue-20261205` (PR #324, stacked on #313). This is an AI-assisted source check, not independent specialist review. Batch S1 (#313) checked only that links load. This batch reads each reachable cited page and records whether it supports the claim it is cited for.

## Results by citation

| § | Claim | Source read | Verdict |
|---|---|---|---|
| 1.1 | Determinative marks Israel as a people | Biblical Archaeology Review sidebar | Supports |
| 1.1 | Berlin pedestal reading "remains disputed" | van der Veen, Theis and Görg 2010 (JAEI 2.4) | Supports. The article itself reports Hoffmeier rejecting Görg's reading on linguistic grounds and Wood welcoming it |
| 1.1 | 28 lines; most scholars read line 27 as Israel | Wikipedia | Tertiary only; kept and labelled. Breasted 1906 confirms the Israel line precedes line 28 but not the total line count. **Open:** a modern edition |
| 1.2 | Louvre AO 5066, Dhiban | Louvre record | Supports. **Correction:** the record dates the stele 830–805 BCE, on basalt; the heading said "c. 840 BCE" (see below) |
| 1.2 | Chemosh's anger and support; Omri; vessels of YHWH from Nebo | Livius (ANET translation) | Supports (lines 5, 14–18 of the translation) |
| 1.2 | Egyptian Yhwʒ lists; identification needs interpretation | Fleming 2020, chapter 2 summary | Supports |
| 1.2 | 2 Kings 3 | USCCB NABRE | Supports (Mesha's rebellion after Ahab's death) |
| 1.3 | Tel Dan / House of David | thejewishmuseum.org | **Not checked:** host not allowed |
| 1.4 | Prism holdings and dates | previously Wikipedia only | **Replaced:** Luckenbill, *Annals of Sennacherib* (OIP 2, 1924) pp. 20–21 for the Taylor (691) and Chicago (689) prisms; Israel Museum label for the Jerusalem prism (691, IMJ 71.72.249). Wikipedia kept only for near-identity and the fragment count |
| 1.4 | "Does not explicitly describe a siege" | Israel Museum | Supports. **Qualified:** Luckenbill translates "like a caged bird I shut up in Jerusalem… Earthworks I threw up against him" and calls it a siege (pp. 11–12). Both sources are now given |
| 1.4 | "Translation (Livius)" link | Livius 287 | **Overstated label.** The page translates only col. ii 37–49 and omits the Judah passage; it also calls the event "the siege of Jerusalem". Relabelled, and the full 1924 edition added |
| 1.4 | 2 Kings 18 tribute; 2 Kings 19 deliverance | USCCB | Supports (18:14 tribute; 19:35 the angel) |
| 2.2 | IAA: Qumran vs other finds; 3rd c. BCE – 1st c. CE; fragments | IAA introduction | Supports |
| 2.3 | *Ant.* 20.267 dating | Whiston (Penelope) | Supports |
| 2.3 | Schmidt 2025 / Mason 2026 | OUP (403), SAGE (host not allowed) | **Not checked** |
| 3.1 | Tacitus: hostile non-Christian account | Dickinson commentary | Supports (the commentary on *exitiabilis superstitio* and Christus) |
| 3.2 | Pliny | York text | Supports (checked in pass 07) |
| 4.1 | Houghton: ECM consensus, Mark ends at 16:8 | Cambridge article | Supports (§1 and note 3) |
| 4.1 | BL catalogue: Barnabas and Hermas | BL | Supports (pass 07 and S1) |
| 4.2 | Bowman: 1–2 Clement in Alexandrinus | BL repository abstract | Supports |
| 4.3 | 1 Cor 15:3–8 contents; no discovery narrative | USCCB | Supports (vv. 3–8: died, buried, raised, appearances) |
| 5 | Ibn Ishaq via Ibn Hisham and al-Tabari | islam.museum | **Source problem.** The page labels itself "Draft · Written with AI help from the sources it cites, and not yet read by a human editor." The claim is not changed. Added an independent source: Muir, *Life of Mahomet* vol. 1 (1858), introduction pp. xc–xciii, which notes his work began at the urging of the Christian apologist C. G. Pfander. Applied in both Sources §5 and Historical Framework §6. Legacy HF-SIRA-001 updated with an evidence review (it previously cited only the AI draft) |
| 5 | sunnah.com, quran.com | — | Portal links. quran.com loads; sunnah.com blocks automated access |
| 6.1 | History for Atheists, Tim O'Neill's blog | historyforatheists.com | Supports |

## Original wording replaced (verbatim)

- §1.2 heading: `### 1.2 The Mesha Stele / Moabite Stone — c. 840 BCE`
- §1.2: A ninth-century BCE Moabite inscription from Dhiban, preserved in the Louvre ([collection AO 5066](https://collections.louvre.fr/ark:/53355/cl010120339)).
- §1.4 (S1 text on #313): Wikipedia's [article on Sennacherib's Annals](https://en.wikipedia.org/wiki/Sennacherib's_Annals) describes three nearly identical complete hexagonal clay prisms: the Taylor Prism (British Museum) and the Jerusalem Prism (Israel Museum), dated 691 BCE, and the ISAC or Chicago Prism, dated 689 BCE. It also lists at least eight fragmentary prisms in the British Museum. The museums' own catalogue records were not checked in this audit, apart from the Israel Museum display page below.
- §1.4: The prism does not explicitly describe a siege of Jerusalem or claim its capture ([Israel Museum](https://www.imj.org.il/en/exhibitions/special-display-assyrian-campaign-judah-told-sennacherib-prism)).
- §1.4 link: → [Translation (Livius.org)](https://www.livius.org/sources/content/anet/287-the-sennacherib-prism/)
- §5 (and Historical Framework §6): an addition only. The existing sentence and Islam Museum link are retained.

## Registry

- New: SRC-MESHA-002, SRC-SENNACHERIB-003.
- Updated: SRC-SENNACHERIB-002 (sources replaced; added in #313) and HF-SIRA-001 (legacy; Muir added, the AI-draft label recorded, evidence review added).

## Open items

- A modern Merneptah edition for the line count and the Israel reading (Wikipedia is still cited).
- The British Museum catalogue for the prism fragments.
- Tel Dan (thejewishmuseum.org), Schmidt 2025 (OUP) and Mason 2026 (SAGE) not reached.
- Modern specialist scholarship on the Ibn Ishaq recensions not reached.
- Sefaria pages, Perseus texts and earlychristianwritings were checked only for loading. They are portal or full-text links, not claim support.

No production promotion.
