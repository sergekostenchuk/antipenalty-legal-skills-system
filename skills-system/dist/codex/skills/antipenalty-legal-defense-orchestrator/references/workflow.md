# Orchestrator Workflow

## Happy Path

1. Classify the case.
2. Extract and normalize facts.
3. Audit evidence and identify gaps.
4. Resolve court route or mark it unresolved.
5. Build legal strategy from supported lines only.
6. Draft complaint sections from confirmed strategy only.
7. Run fail-closed review.

## Case Status Mapping

- `uploaded`: documents exist, but facts may be absent.
- `ocr_ready`: facts exist, but confirmation may be needed.
- `needs_confirmation`: critical facts require user confirmation.
- `confirmed`: critical facts confirmed.
- `analysis_ready`: classification, evidence audit, and strategy are ready.
- `generation_blocked`: legal or product gate blocks drafting.
- `appeal_generated`: draft exists and passed reviewer gate.

## Common Traps

- The UIN is visible but OCR picked another number.
- Postal recipient is incorrectly treated as owner.
- Account holder is incorrectly treated as applicant.
- MADI is routed through a GIBDD playbook.
- Court is invented from a vague address.
- Other-driver defense is claimed without documents.

