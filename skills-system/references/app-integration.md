# App Integration Contract

This document maps the legal skills system back to ANTIPENALTY application state.

## Core Rule

Telegram, Web and future mobile clients are interfaces to one shared `Case`.

They must not create separate legal workflows, separate confirmed facts or separate complaint strategies for the same case. Every channel writes to the same case record through the same field semantics:

- `source`
- `confidence`
- `confirmed_by_user`
- `is_critical`
- `generation_gate`

## Lifecycle Mapping

| App lifecycle state | Legal Intelligence meaning | Generation state |
| --- | --- | --- |
| `draft` | Case exists but documents are not attached | blocked |
| `documents_uploaded` | One or more files are attached | blocked |
| `ocr_processing` | OCR/PDF extraction is running | blocked |
| `ocr_ready` | Candidate facts exist, not fully confirmed | blocked if critical facts are unconfirmed |
| `needs_confirmation` | Critical facts or roles need user confirmation | blocked |
| `confirmed` | Required facts, applicant and court route are confirmed | allowed to analyze |
| `analysis_ready` | Router, auditor and lawyer outputs exist | allowed to ask questions |
| `questions_pending` | Strategy needs user answers | blocked |
| `strategy_ready` | Strategy is ready for reviewer | blocked until reviewer verdict |
| `generation_blocked` | Reviewer or gate found unresolved blockers | blocked |
| `appeal_generated` | Draft output exists | ready for user review |
| `ready_to_file` | Future filing/signing stage | out of current implementation |

## Skill Output To App Field Mapping

| Skill output | App concept | Storage expectation |
| --- | --- | --- |
| `case_source` | case classification | shared classification payload |
| `issuing_authority` | authority classification | shared classification payload |
| `owner/applicant/driver/postal_recipient/account_holder` | participant roles | participant-role payload with source and confirmation |
| `case_fact[]` | normalized legal facts | fact map or fact table with source/confidence |
| `evidence_gaps[]` | missing proof and requests | legal analysis payload |
| `questions_for_user[]` | follow-up prompts | user task queue |
| `defense_strategy` | legal strategy | legal analysis payload |
| `do_not_use[]` | forbidden arguments | legal analysis payload and reviewer input |
| `reviewer_verdict` | fail-closed gate | generation gate |
| `complaint_draft` | generated complaint | generated document payload |

## Telegram/Web Sync Rules

1. Telegram upload creates or attaches documents to the active shared case.
2. Web upload creates or attaches documents to the active shared case.
3. Telegram confirmations and Web confirmations must write the same fact keys.
4. A user-confirmed value has priority over OCR/PDF extraction.
5. Conflicting user-confirmed values require explicit conflict resolution, not silent overwrite.
6. The account holder is not the applicant unless the user confirms it.
7. Postal recipient is not the owner or applicant unless the user confirms it.
8. Court route is unresolved until dictionary/manual/user/legal source is recorded.

## Confirmation Gate

Final complaint generation must remain blocked when any critical item is missing or unconfirmed:

- UIN/postановление number;
- article;
- issue date or appeal deadline basis;
- violation date;
- fine amount;
- violation location;
- applicant identity and address;
- owner identity when relevant;
- court route or authority addressee;
- selected strategy;
- fail-closed reviewer verdict.

## Quality Queue

Human review is required when:

- reviewer verdict is `needs_legal_review`;
- court route is manual and unverified;
- strategy uses a weak or conditional defense line as primary;
- the case source is unknown or unsupported;
- OCR/PDF extraction produced conflicting critical facts;
- the user asks to proceed despite high-risk blockers.

## Explicit Non-Goals

This contract does not implement:

- database migrations;
- bot state-machine changes;
- web UI changes;
- paid-flow changes;
- court filing or Госключ signing.

Those must be separate app implementation tasks derived from this mapping.

## Implementation Blockers To Track

- Current bot session state must be reconciled with shared case lifecycle.
- Web and Telegram must expose the same confirmation fields.
- Admin-created users must map to `account_holder`, not applicant by default.
- Existing legal analysis payloads must be mapped to this contract before production use.
