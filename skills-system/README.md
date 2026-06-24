# ANTIPENALTY Legal Skills System

This directory contains the canonical legal-defense skill system for ANTIPENALTY.

## Purpose

The skill system turns traffic-fine appeal work into controlled, reviewable agent workflows. It is not a generic complaint generator. Its job is to route a case through classification, evidence audit, court routing, legal strategy, drafting, and fail-closed review.

## Canonical Layout

- `src/` is the only source of truth.
- `src/skills/` contains canonical skill folders.
- `src/shared/` contains shared schemas, legal taxonomy, fail-closed rules, and output contracts.
- `evals/` contains safe evaluation fixtures and assertions.
- `scripts/` contains deterministic validation and build scripts.
- `references/` contains source research and product architecture notes that are safe to commit.
- `dist/` contains generated runtime projections and must not be edited by hand.

## Runtime Targets

The build pipeline generates projections for:

- Codex: `dist/codex/skills/`
- Claude / Claude Code: `dist/claude/skills/`
- Qwen Code: `dist/qwen-code/.qwen/skills/`
- VS Code / Copilot: `dist/copilot-vscode/.github/skills/`
- Gemini CLI: `dist/gemini-cli/ui-ux-agent-skill-system/`
- GLM / Z.ai: `dist/glm-zai/`
- Kimi: `dist/kimi/`
- Portable Markdown: `dist/generic-agent/`

## Governance

Legal outputs must follow these rules:

- Do not invent facts, courts, legal sources, verification results, addresses, drivers, owners, or procedural defects.
- Do not treat weak or unsupported arguments as primary strategy.
- Keep owner, applicant, driver, postal recipient, and account holder as separate roles.
- If critical facts are missing, return a blocked or needs-confirmation result.
- Every legal claim that depends on authority must carry a source category or be framed as a question/request for evidence.

## Data Safety

Do not commit private case documents, unredacted personal data, credentials, production cookies, or private screenshots. Real cases may become fixtures only after redaction and review.

## Public Visual Fixtures

`assets/visual-fixtures/` contains privacy-redacted documentation images. They are included only to explain evidence patterns that skills should inspect:

- camera evidence may show trajectories, detection boxes, and lanes;
- visible markings do not automatically prove legal qualification;
- the system must still check the document, authority, article, location, and missing facts.

These assets are not legal evidence and must not be used as authoritative court material.

## Example Flow

See `examples/synthetic-case-flow.md` for a synthetic workflow showing how the orchestrator should route a case through classification, evidence audit, court routing, strategy, drafting, and final fail-closed review.

## Planning

The task plan is intentionally kept outside this public package when it contains local workspace paths or private project context.
