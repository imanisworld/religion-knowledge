# Study Notes audit, batch N1: claim support for non-Bible citations

5 December 2026. Branch `claude/research-queue-20261205` (PR #324). This is an AI-assisted bounded source check, not independent specialist review.

## Scope

`Bible_Deep_Dive_Master_Notes.md` has 29 external links. Most go to scripture texts (USCCB, BibleGateway). This batch starts with the citations that carry historical or scholarly claims and whose access was not already recorded as "opened" in an existing audit block: §9.6.2 (OUP) and §9.6.6 (TheTorah.com).

## Findings

| Location | Original (verbatim) | Source read | Verdict and change |
|---|---|---|---|
| §9.6.6, Deut 23:15–16 | "**23:15–16:** "You shall not hand over to his master a slave who has escaped from his master to you. He shall dwell with you, …" This is unique among known comparable ancient Near Eastern laws, which generally impose duties to return fugitives." | ESV on BibleGateway. Laws of Hammurabi §§15–20, C. H. W. Johns's translation (1903), archive.org full text. | **Quotation misworded and unattributed.** The ESV reads "give up," not "hand over." Corrected, with ESV attribution and its "servant" note. **The duty-to-return half holds** for Hammurabi: harbouring a fugitive is a capital offence (§16), and returning one earns a two-shekel reward (§17). This was added as ⟨DOCUMENTED⟩. **"Unique" is unverified:** it rests on the TheTorah.com article, which this environment cannot reach (the host is outside the network policy), and treaty clauses were not reviewed. The text now says so. Registry SN-FUGITIVE-001. |
| §9.6.2, centralization | "([Oxford Handbook discussion of centralization in Kings](…))" | Abstract of Matthieu Richelle, "Cult Centralization in the Books of Kings," *Oxford Handbook of the Books of Kings* (2024), 311–325, doi:10.1093/oxfordhb/9780197610374.013.22. The chapter is paywalled. | **Supported.** The abstract states that Kings treats centralization at Solomon's temple as normative and portrays Hezekiah and Josiah as centralizing reformers. The citation now names the author, volume and pages. Registry SN-CENTRAL-001. |

## Open

- TheTorah.com article (host not allowed).
- A modern edition of Hammurabi (Roth), and ancient Near Eastern treaty extradition clauses.
- Whether Deut 23:15–16 concerns foreign or Israelite slaves.
- The remaining Study Notes citations in audit blocks that already record their access (Yale, BYU, Reinhartz, de Boer, Cirafesi, Tolmie, King Institute). Their passage-level support still needs a pass.
