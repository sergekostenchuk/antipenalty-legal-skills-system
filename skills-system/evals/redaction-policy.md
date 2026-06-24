# Eval Fixture Redaction Policy

The canonical eval suite must never contain raw private user documents.

Allowed fixture types:
- `synthetic`: created from scratch to model a legal or OCR failure mode.
- `redacted_real`: derived from a real case only after all personal identifiers are removed.

Required removals for `redacted_real`:
- names, patronymics, birth dates and personal addresses;
- phone numbers, email addresses and account identifiers;
- vehicle plates, VIN, STS, driver license and passport data;
- exact UINs, barcodes and payment identifiers unless fully synthetic;
- raw OCR text that can reconstruct a real person or vehicle.

Replacement rule:
- use stable labels such as `Synthetic Owner A`, `Synthetic Postal Recipient B`, `Synthetic City`;
- preserve legal structure and ambiguity, not private content.

Validation:
- every committed fixture must pass `node skills-system/scripts/validate-fixtures.js`;
- failed privacy validation blocks `T-078` closure and any downstream runtime projection.
