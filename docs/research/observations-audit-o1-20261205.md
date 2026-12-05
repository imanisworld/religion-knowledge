# Observations audit, batch O1

5 December 2026. Branch `claude/research-queue-20261205` (PR #324). This is an AI-assisted bounded source check, not independent specialist review.

## Scope

`Field_Guide_Conversation_Reference.md` has about 60 sections with no audit block, and only one external link, so claims have to be traced to their sources by hand. This batch takes two unaudited sections whose factual claims can be checked against reachable sources: §3.3 (Curse of Ham) and §4.2 (Epley et al.). No open PR touches the file.

## Results

| Section | Status | Sources read | Key point |
|---|---|---|---|
| §3.3 Curse of Ham | **Holds** | Gen 9:25 (KJV); *Genesis Rabbah* 36:7 (Sefaria 2022 translation); Ibn Khaldun, *Muqaddimah*, de Slane translation (1863), p. 173 | All three say what the entry reports. *Genesis Rabbah* has two "darkened" traditions, one on Ham and one on Canaan; "black-skinned" comes from another translation. The English phrase "legends of the story-tellers" was not checked. The "earliest source" claim rests on Goldenberg, who was not re-read. FG-HAM-001. |
| §4.2 Epley et al. | **Overstated** | *PNAS* 106.51 (2009) abstract via Crossref | The study shows that estimates of God's views are especially anchored in the person's own views. It does not show that scripture, tradition or community play no role, does not claim the process is unconscious, and does not make every "God told me" claim indistinguishable from preference. The original wording is preserved under AS RECORDED. FG-EPLEY-001. |

Both audit blocks follow the CLAUDE.md format: appended after the section, original wording preserved, followed by `---`.

## Not checked

- The full Epley paper (pnas.org is not reachable from this environment), and any replications or responses.
- Barrett (2004).
- Goldenberg (2003), Haynes (2002) and Whitford (2009).
- al-Tabari and al-Ya'qubi.
- An English translation of Ibn Khaldun (Rosenthal). The archive.org copies appear to be unauthorized uploads and were not used.
