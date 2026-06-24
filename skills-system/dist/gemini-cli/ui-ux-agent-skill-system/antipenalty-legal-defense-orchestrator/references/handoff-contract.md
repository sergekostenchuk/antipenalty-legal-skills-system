# Handoff Contract

Use this handoff shape between skills:

```text
from_skill:
to_skill:
case_id:
payload_type:
payload_summary:
active_rule_ids:
missing_facts:
confirmed_facts:
forbidden_claims:
stop_conditions:
```

## Rules

- Put uncertain data in `missing_facts`, not `confirmed_facts`.
- Put weak or unsafe arguments in `forbidden_claims`.
- Use `active_rule_ids` to preserve fail-closed context.
- If the target skill cannot proceed safely, it must return the case to the orchestrator with a blocked status.

