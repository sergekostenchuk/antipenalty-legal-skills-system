# Good Output

```text
orchestrator_status: needs_user_confirmation
case_stage: ocr_ready
next_skill: traffic-evidence-auditor
handoff_payload:
  payload_type: facts
  summary: UIN and article extracted; owner/applicant relationship unconfirmed.
generation_blocked: true
block_reasons:
  - AHR-6: applicant identity is not confirmed
  - FCR-01: account_holder and owner may be different people
questions_for_user:
  - Are you the person named in the постановление?
  - If not, who will file the complaint?
do_not_use:
  - Do not state that account holder is applicant until confirmed.
review_required: legal-fail-closed-reviewer before draft
```

