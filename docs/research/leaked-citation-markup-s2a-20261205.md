# Leaked citation markup: The Other Side fix and regression check (batch S2a)

5 December 2026. Branch `claude/research-queue-20261205`, stacked on frozen PR #313 head `e847309`. That PR fixes the four Sources passages; this branch fixes the rest and adds the test. AI-assisted source check, not independent specialist review.

## The_Other_Side.md §2.2

Three passages in §2.2 contained leftover search-tool markup of the form `(cite index="N-1">…</cite>`. It showed on the public `other-side.html` (also on production main). Each passage was unattributed copied wording, and none named a source. Each has been replaced with a statement from a named primary source. The originals, verbatim:

| Passage | Original text (verbatim) | Replacement basis |
|---|---|---|
| Quadriga, four senses and typology | A dominant medieval Christian method, developed over centuries. <cite index="65-1">Four layers: the literal or historical, the tropological or moral, the allegorical or doctrinal, and the anagogical or ultimate/eschatological.</cite> <cite index="63-1">The allegorical layer includes typology — events, persons, or statements seen as prefiguring later ones.</cite>  | Aquinas, [*Summa Theologiae* I q.1 a.10](https://www.newadvent.org/summa/1001.htm#article10) (English Dominican translation): the four senses, and his account of the allegorical, moral and anagogical senses. → OS-QUADRIGA-001 |
| Quadriga, Augustine and Gregory on faith, hope and love |  <cite index="65-1">The later fourfold pattern was also grounded in associations Augustine and Gregory the Great made between faith, hope, love, and the meaning of the text.</cite> | **Not verified.** Neither Aquinas's article nor the opened summary of Klepper's chapter ([doi:10.1017/CHO9781139048781.019](https://doi.org/10.1017/CHO9781139048781.019)) supports it. The summary says Gregory the Great followed Origen's threefold model. Replaced with a documented point from the same Aquinas article: he quotes Augustine's different fourfold division ("history, etiology, analogy and allegory"). The faith/hope/love association is left as an open lead. |
| Defenders on the primacy of the literal sense | <cite index="68-1">a proper understanding treats the literal sense as primary — the foundation and bedrock, since any hermeneutic that neglects grammar and history is immediately unmoored.</cite> | Aquinas, same article: the spiritual sense "is based on the literal, and presupposes it"; "all the senses are founded on one — the literal — from which alone can any argument be drawn." The paragraph's existing analysis ("That concession is useful to you…") is unchanged. → OS-QUADRIGA-001 |
| *Sensus plenior* | <cite index="67-1">Used when later scripture refers to earlier scripture in ways that do not simply repeat the literal or original sense — especially where New Testament authors read the Old Testament as fulfilled in Christ, on the claim that they interpreted correctly and never contradicted the original meaning.</cite> This is the framework covering Isaiah 7:14. The last clause is the load-bearing one and it is an assertion, not a finding. | Pontifical Biblical Commission, *The Interpretation of the Bible in the Church* (1993), II.B.3 and preface ([archive.org copy](https://archive.org/details/InterpretationOfTheBible)). It gives the definition, uses Matthew 1:23 / Isaiah 7:14 as its first example, warns about subjectivity, and states in its preface that the Commission "is not an organ of the teaching office". The last sentence of the passage referred to a clause that is now removed. It was rewritten and marked ⟨INFERENCE⟩: "The load-bearing step is the claim that God intended the later meaning; that is a theological assertion, not a historical finding." → OS-PLENIOR-001 |

Unchanged, and not checked in this batch: the existing Klepper attribution for "Bonaventure among the mature medieval systematizers"; the opened summary does not mention Bonaventure.

## Regression check

`tests/leaked-citation-markup.test.mjs` detects the leaked signature: a `cite` element with a numeric `index="N-N"` attribute, in raw, HTML-escaped (`&lt;cite index=&quot;…`) or JSON-escaped (`\u003ccite`) form. It scans:
- published root Markdown and HTML readers, excluding tracking files such as README, STATUS and TODO;
- `search-index.json`;
- `data/normalized/generated`, `app/` and `research/`;
- the built `dist/reader-site` when present.

It accepts legitimate `<cite>Title</cite>`, `<cite class=…>` and `cite=` attributes. It does not scan `docs/`, which is never deployed, so archived audit records can quote the leaked text verbatim. Run against the pre-fix dev files, it flags `other-side.html` (3 lines), `sources.html` (4), `The_Other_Side.md` (3) and `records.sources.js` (8). The search index stores tag-stripped text, so the markup itself never appeared there. The unattributed wording did, and it is corrected by regeneration.

## Validation

See the PR for commands and results. No production promotion.
