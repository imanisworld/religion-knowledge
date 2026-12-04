# Religion & Law field parity — 4 December 2026

Audited dev `4c9e7f64`; verified the Law files were unchanged in `d4db127a`. This is a source-to-reader transformation review, not new legal research or current legal verification.

## Coverage

- 63 classified rows: 4 federal + 59 state, spanning 16 states. Status values: 41 in force, 9 limited, 6 unenforceable, 1 repealed, 5 superseded, 1 historical. 25 legal effects exceeded the reader's 220-character preview and were not accessible in row details. All 14 supplied dates, 7 enforcement notes and 63 legal-level fields were also omitted. Candidate retains compact previews and exposes full effect/optional fields in existing Details; exact status names retain the existing filter groups. Coverage counts are computed from the loaded rows rather than fixed at 16/50.
- 50 state contexts, 700 displayed survey shares, 292 officeholder entries. 290 applicable officeholder positions; New Hampshire and New Jersey include one vacant office each, excluded from denominators. 140 documented affiliations. Reader preserves source notes and limits; candidate explicitly labels the officeholder snapshot date and aligns responsive labels with dated, possibly historical associations. All 50 snapshot dates matched the corresponding context review date at audit; this may change later. This is not a refresh of officeholders.
- 18 overview rows (8 policy, 5 global, 5 practice). All substantive structured fields, scope, evidence labels and dates are wired to the corresponding renderers. Raw IDs are lookup keys rather than displayed prose.
- Texas §21.06 remains excluded from classified A–E rows; the underlying pending record and profile retain unenforceability and unresolved provision-specific motive. Montana historical interpretation remains provisional. No research JSON, classification, claim registry or Search content changed.

## Explicit presentation dispositions

- Law IDs, raw classification codes, review priority and notes are provenance/workflow metadata, not table columns. Notes are not automatically emitted into reader rows because they contain internal research references. Some notes are substantive: Maryland 1649 A-versus-B classification is explicitly flagged for review in the source notes; Wyoming 2025 effective-date note and Maryland Torcaso rationale deserve scoped research/profile carry-forward. These are open exceptions, not silently resolved or reclassified by this parity fix. Do not declare full substantive note parity.
- State/group/slug and raw numeric percentages are routing or calculation fields; display source's value_display (including less-than values) and label. Power counts are denominator metadata, checked against applicable rows; vacant positions are explicitly represented. Officeholder names/affiliations are dated public-source reports, not causal attribution.
- Existing raw JSON is on the public build allowlist; absence from the table is not confidentiality. No new data exposure beyond already included source fields. Pending Texas remains outside the classification table, not hidden from its existing supporting research.
- Existing federal Markdown reference, detailed state profile prose, current legal accuracy and source access are separate review scopes; no specialist or visual acceptance claimed. Source notes, historical/current distinction, and coverage exceptions remain open where applicable.

Regression tests exercise actual reader functions for every structured law/context/overview row and require an explicit display/withholding decision for new fields. Browser and integrated CI remain required; this review does not authorize production promotion.
