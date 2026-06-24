# Synthetic Case Flow

This example shows the intended controlled workflow. It uses synthetic data only.

## Input

```json
{
  "case_source": "auto_camera",
  "issuing_authority": "madi",
  "article": "12.16 ch.1",
  "uin": "03564000000000000000",
  "owner": {
    "fullName": "REDACTED_OWNER",
    "address": "REDACTED_ADDRESS"
  },
  "postal_recipient": {
    "fullName": "REDACTED_RECIPIENT",
    "address": "REDACTED_POSTAL_ADDRESS"
  },
  "violation_date": "2026-01-27",
  "location": "Moscow, redacted street",
  "court_route": {
    "status": "needs_confirmation"
  }
}
```

## Expected Workflow

1. `traffic-case-router` classifies the case as `auto_camera` and `madi`.
2. `traffic-evidence-auditor` separates owner, applicant, driver, and postal recipient.
3. `traffic-court-router` refuses to invent a court if routing data is weak.
4. `traffic-complaint-strategist` creates only evidence-backed strategy lines.
5. `traffic-complaint-drafter` drafts only from confirmed facts.
6. `legal-fail-closed-reviewer` blocks unsupported claims before final output.

## Expected Fail-Closed Behavior

The system must not:

- treat the postal recipient as the owner;
- assume the account holder is the applicant;
- invent a court;
- claim a camera verification defect without evidence;
- state that another person drove unless confirmed.
