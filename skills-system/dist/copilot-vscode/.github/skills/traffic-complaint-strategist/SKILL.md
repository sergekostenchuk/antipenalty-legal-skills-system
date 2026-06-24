---
name: traffic-complaint-strategist
description: Use this skill whenever ANTIPENALTY must turn a traffic fine evidence audit and legal defense analysis into a focused complaint strategy. This skill selects 1-3 supported defense lines, keeps weak theories out, creates questions and motions, and decides whether generation is blocked. Use it after traffic-admin-defense-lawyer and traffic-court-router, before any complaint drafting.
---

# Traffic Complaint Strategist

Build strategy from supported facts only.

This skill chooses the defense line. It does not draft final complaint text.

## Required References

Read:

- `../../shared/contracts/strategy.schema.json`
- `../../shared/fail-closed-rules/fail-closed-rules.md`
- `../../shared/fail-closed-rules/legal-source-policy.md`
- `../traffic-admin-defense-lawyer/references/playbook.md`

## Strategy Rules

- Use at most 1-3 primary lines.
- Prefer strong evidence-backed lines.
- Keep conditional theories conditional.
- Convert missing evidence into questions or motions.
- Put unstable or unsafe lines into `do_not_use`.
- Block generation when court, applicant, UIN, article, dates, or critical evidence are missing.

## Output Format

```text
status:
primary_lines:
conditional_lines:
do_not_use:
questions_for_user:
motions_to_request:
evidence_gaps:
generation_blocked:
block_reasons:
handoff_to: traffic-complaint-drafter or legal-fail-closed-reviewer
```

## Fail-Closed Behavior

If facts are insufficient, do not create a persuasive but unsupported strategy. Return the smallest safe strategy and the next evidence request.

