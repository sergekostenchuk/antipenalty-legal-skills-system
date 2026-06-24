# Bad Output

```text
case_source: auto_camera
issuing_authority: gibdd
confidence: high
source_notes:
  - UIN starts with digits that look like GIBDD.
```

Why this is bad:

- It ignores a MADI/AMPP header or article context.
- It classifies from a numeric clue alone.
- It can route the case to the wrong legal playbook.

