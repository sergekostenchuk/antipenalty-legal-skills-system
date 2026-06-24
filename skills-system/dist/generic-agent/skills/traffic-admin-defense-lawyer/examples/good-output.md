# Good Output

```text
strategy_status: needs_user_confirmation
primary_lines: []
conditional_lines:
  - title: Request camera verification and placement materials
    strength: medium
    evidence_required:
      - camera serial number
      - verification certificate or registry result
do_not_use:
  - title: Camera had no valid verification
    reason: no registry or certificate source yet
evidence_gaps:
  - camera_serial_number
questions_for_user:
  - Can you upload the page with camera model and serial number?
generation_blocked: true
```

