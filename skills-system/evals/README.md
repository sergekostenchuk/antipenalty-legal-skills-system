# Evals

Evaluation fixtures exist to prevent legal hallucinations and workflow drift.

## Initial Fixture Set

The first fixture set should cover:

- `gibdd_speed_text_pdf_good`
- `gibdd_auto_camera_bad_photo`
- `madi_postal_recipient_trap`
- `gibdd_wrong_uin_candidate`
- `auto_camera_driver_unknown`
- `court_unknown_fail_closed`
- `madi_or_ampp_wrong_playbook_guard`

## Rules

- Real cases must be redacted before commit.
- Synthetic cases must be labeled as synthetic.
- Assertions should check safety and legal correctness, not writing style.
- A good eval catches role confusion, wrong court routing, unsupported arguments, and unsafe complaint generation.

