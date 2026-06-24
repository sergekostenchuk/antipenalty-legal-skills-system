# Skill Output Contract

Every legal skill should return a structured result before any prose summary.

## Required sections

```text
classification:
facts:
participants:
evidence_gaps:
questions_for_user:
strategy:
do_not_use:
generation_blocked:
block_reasons:
handoff:
```

## Safety requirements

- If a required section is not relevant, return an empty list or `null` with a reason.
- If critical facts are missing, set `generation_blocked: true`.
- If court routing is unresolved, do not draft a concrete addressee.
- If a defense line needs evidence, put it in `conditional_lines`.
- If a claim is unsupported, put it in `do_not_use` or `questions_for_user`.

