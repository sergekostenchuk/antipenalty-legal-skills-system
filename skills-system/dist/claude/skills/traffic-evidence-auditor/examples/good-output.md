# Good Output

```text
facts:
  - key: uin
    value: unknown
    source: missing
    confidence: unknown
participants:
  owner:
    full_name: Valentina
    source: document_ocr
  account_holder:
    full_name: Sergey
    source: user_profile
role_conflicts:
  - account_holder is not confirmed as applicant or owner
evidence_gaps:
  - gap_id: identity-applicant-confirmation
    blocks_generation: true
do_not_use:
  - Do not state that account holder is applicant.
generation_blocked: true
```

