# ANTIPENALTY Legal Skills System

Canonical legal-skill system for traffic fine defense workflows.

This repository contains:
- canonical skills in `skills-system/src/skills`;
- shared legal contracts and fail-closed rules in `skills-system/src/shared`;
- adversarial synthetic eval fixtures in `skills-system/evals`;
- build scripts that project the same canonical skills into Codex, Claude, Qwen Code, Copilot, Gemini CLI, GLM/Z.ai, Kimi and generic-agent formats.

## Core Principle

The system is not a blind complaint generator. It is a controlled legal-intelligence workflow:

1. classify the traffic case type;
2. audit extracted facts and evidence gaps;
3. route court/authority data conservatively;
4. build a lawful defense strategy;
5. draft only from confirmed facts and approved strategy;
6. run a fail-closed reviewer before final complaint generation.

If critical facts are missing, the system must ask for confirmation or block generation.

## Validation

```bash
npm run validate
npm run build
```

## Production Use

This repository is a technical and research-oriented skill system. Production legal use requires human legal review and local compliance review before it can be presented as legal advice.
