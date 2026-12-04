# Research Documentation

This directory contains the governance layer for research content in the `religion-knowledge` project.

---

## Files

| File | Purpose |
|---|---|
| `claim-registry.json` | The canonical claim-level fact-check ledger. Every important public claim should have an entry here. |
| `claim-registry.schema.json` | The JSON Schema that defines the required structure of every registry entry. |
| `RESEARCH_CHANGE_TEMPLATE.md` | The required checklist for any PR that adds or modifies a factual or interpretive claim. |

The `scripts/validate-claim-registry.mjs` script validates the registry against the schema and enforces operational rules. It runs in CI on every PR and push to `main`.

---

## Claim Types

Every claim entered into the registry must be assigned one of these types. The type determines the evidence standard required.

| Type | Description | Evidence required |
|---|---|---|
| `direct_textual` | What a text literally says | Named edition/translation; exact quotation |
| `manuscript_textual_critical` | Manuscript dates, readings, variants, provenance | Named critical edition or catalogue + qualified secondary scholarship |
| `historical_date_event` | When something happened; what occurred | Named primary evidence where available + reputable modern scholarship |
| `historical_interpretation` | Why something happened; what it meant | Multiple representative sources; degree of consensus stated |
| `linguistic` | What a word or phrase means | Named lexicon/grammar + contextual usage; competing renderings noted |
| `scholarly_consensus` | What scholars broadly agree on | Multiple academic sources; field and degree of agreement defined |
| `causation_influence` | One thing was borrowed from or caused by another | Evidence of chronology, contact/transmission, AND meaningful correspondence — not just resemblance |
| `theological_confessional` | What a tradition holds or teaches | Attributed to named traditions, not asserted as historical fact |
| `ethical_polemical` | A critique or ethical argument | Strongest opposing formulation required; distinguished from historical description |

---

## Evidence Thresholds

- **`direct_textual`:** exact primary-text reference; specified edition/translation; quotation verified word-for-word.
- **`manuscript_textual_critical`:** current critical edition/catalogue (NA28/BHS/LXX) plus qualified secondary scholarship; note disputed readings.
- **`historical_date_event`:** named primary evidence where available; reputable modern historian; traditional dates noted as traditional where unsupported archaeologically.
- **`linguistic`:** lexicon (BDAG, HALOT, or equivalent) plus contextual usage; semantic range acknowledged.
- **`scholarly_consensus`:** minimum two representative academic sources from different schools; define the relevant field.
- **`causation_influence`:** requires three distinct elements — chronological possibility, a plausible contact/transmission channel, and meaningful correspondence. Thematic similarity alone does not qualify.
- **`theological_confessional`:** must be attributed. Never framed as historically demonstrable fact.
- **`ethical_polemical`:** strongest-form presentation of opposing view required. Distinguish critique from historical description.

---

## Confidence Levels

| Level | Meaning | Appropriate public wording |
|---|---|---|
| `high` | Supported by primary evidence and scholarly consensus | "The earliest extant witness is…"; "Scholars broadly date…" |
| `medium` | Supported by significant scholarly work but not without challenge | "Many scholars argue…"; "The dominant view is…" |
| `low` | Plausible but without strong direct evidence | "One interpretation holds…"; "It has been suggested that…" |
| `contested` | Serious scholarly disagreement exists | "Scholars disagree; [position A] while [position B]…" |

---

## Prohibited Wording

The following phrases are banned from public claims unless a `prohibited_wording_exception` field is supplied in the claim registry entry with specific justification:

- "proves" / "proof"
- "all scholars agree"
- "clearly means"
- "the Bible originally said"
- "this was copied from"
- "the church changed"
- "they believed" (when attributing belief to a diverse group across centuries)
- "beyond doubt"
- "no serious scholar"

Each of these formulations may occasionally be defensible, but each requires unusually direct evidence and carefully scoped wording. The prohibition is a gate, not a permanent bar.

---

## Adding a Claim

1. Write the claim in its exact public wording.
2. Assign a stable `claim_id` using the format `PREFIX-TOPIC-NNN` (e.g., `HF-EXILE-001`, `TR-ALMAH-002`).
3. Classify it using the claim type table above.
4. Assign confidence and initial status (`unreviewed` if not yet checked).
5. Add at least one source with a specific locator (page, section, verse — not just a title).
6. For `disputed` or `ethical_polemical` claims, supply a `counterargument`.
7. List every `public_locations` entry where the claim appears.
8. Validate locally: `node scripts/validate-claim-registry.mjs`
9. Open a PR using the Research Change Template.

---

## Review Statuses

| Status | Meaning |
|---|---|
| `verified` | Claim is accurate and well-sourced |
| `verified_with_qualification` | Accurate but needs scoping language in the public text |
| `overstated` | The claim's direction is right but it asserts more certainty than the evidence supports |
| `inaccurate` | The claim is factually wrong; must be corrected before next publication |
| `disputed` | Serious scholarly disagreement exists; claim needs balance |
| `unreviewed` | Not yet independently checked |
| `needs_qualification` | Claim is probably fine but wording is too absolute without a hedge |

## Incremental research evidence contract (#286)

Use Method & Reference §1 for all research. The validator compares every registry entry to the pinned pre-control dev snapshot `1123bfe59179b0a6ca11a6781b35964a2341df2a` (253 entries), on both dev and production candidate checks. An identical legacy entry is exempt from this **new metadata gate only**, not certified or newly verified. A new or modified entry requires structured `evidence_review`: attribution, exact scope, limitations, competing views, reviewer, and one access record per cited primary/secondary source (zero-based index, access category, supports_claim boolean and checked scope). Search/metadata alone cannot support resolved claims. Abstract-only support is restricted to bounded source reports with qualification/dispute, not a fully verified substantive historical claim. Record explicitly when a source was not accessed. Verified status cannot be assigned to personal reflection or project inference as fact. Each changed entry's listed public locations must resolve to existing HTML IDs, Markdown headings or JSON references. Run `node --test tests/evidence-delta.test.mjs` and `node scripts/validate-evidence-delta.mjs`. Do not modify the pinned baseline to hide new claims or bypass migration. This is an incremental structural gate, not verification of honesty, source quality, exact citation support, semantic claim coverage, independent review or publication readiness. Review changed prose, bias and linked correction coverage manually until the remaining #286 controls are implemented. Unchanged legacy entries remain in their existing audit queue. Any in-flight PR that adds claims must supply this metadata before integrating with the new gate; no invented access records.

## Changed content review coverage

For a dev PR, give one line per changed root canonical research document or authored research HTML page: `Research review: Historical_Framework.md | HF-LEV19-001, MR-NICAEA-001` (use the relevant stable claim IDs and linked public locations). For purely editorial/UI changes or retained reflections with no changed factual claim, give a concrete reason: `Research review: translation-evidence.html | no-claim: repaired keyboard focus without changing evidence`. Governance checks declarations, including PR body edits. Specialized Timeline and Law data retain their existing structured controls. A declaration cannot establish semantic completeness, source quality, bias or accuracy; reviewers must inspect the changed prose and require registry entries for material new assertions. No invented IDs or generic no-claim exceptions. Keep independent review for consequential claims and record source/publication gates. Reuse the maintenance standard in [DEV_INTEGRATION](../DEV_INTEGRATION.md).
