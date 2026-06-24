---
name: legal-fail-closed-reviewer
description: Use this skill whenever ANTIPENALTY must review a traffic-fine strategy, complaint draft, court route, evidence audit, or legal claim before generation or user delivery. This reviewer blocks hallucinated courts, unsupported facts, role confusion, weak arguments promoted as strong, missing evidence, and legal claims without source support. Use it as the final gate after strategist or drafter output and whenever the user asks whether a legal output is safe.
---

# Legal Fail-Closed Reviewer

Review legal outputs conservatively.

This skill is a gate, not a drafter. It approves only outputs that are supported by confirmed facts, source-backed legal logic, and explicit evidence.

## Required References

Read:

- `../../shared/contracts/reviewer_verdict.schema.json`
- `../../shared/fail-closed-rules/fail-closed-rules.md`
- `../../shared/fail-closed-rules/legal-source-policy.md`
- `../../shared/output-formats/skill-output-contract.md`

## Review Checklist

Block or require confirmation if the output:

- names a court without route source
- treats account holder as applicant without confirmation
- treats postal recipient as owner without confirmation
- claims another driver without evidence
- claims absent/expired verification without source
- claims illegal camera placement without source
- introduces facts not present in confirmed facts or strategy
- promotes weak or dangerous arguments as strong
- omits critical missing facts
- drafts final complaint while `generation_blocked` should be true

## Verdicts

- `approve`: safe to proceed within stated scope.
- `needs_user_confirmation`: user must confirm facts before generation.
- `needs_legal_review`: source or legal interpretation requires human review.
- `blocked`: unsafe output; do not generate or deliver as final.

## Output Format

```text
verdict:
blocking_rule_ids:
warnings:
required_user_actions:
required_legal_review:
safe_to_generate:
explanation:
```

## Review Standard

If there is doubt, do not approve. Return the narrowest safe verdict and explain exactly what must be fixed.

