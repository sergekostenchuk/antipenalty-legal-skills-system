# ANTIPENALTY Legal Skills Projection (generic-agent)

Generated from `skills-system/src/skills`. Do not edit this projection manually.

## Governance

- Follow fail-closed behavior on missing legal facts.
- Do not merge owner, applicant, driver, postal_recipient and account_holder without explicit confirmation.
- Do not invent court routing, camera verification, deadlines, legal citations or procedural defects.
- Block final complaint generation when critical facts or confirmations are missing.

## Skills

### antipenalty-legal-defense-orchestrator

Use this senior orchestrator whenever an agent must analyze, route, review, or draft strategy for Russian traffic-fine appeals in ANTIPENALTY. This skill coordinates traffic-case-router, traffic-evidence-auditor, traffic-court-router, traffic-admin-defense-lawyer, traffic-complaint-strategist, traffic-complaint-drafter, and legal-fail-closed-reviewer. Use it for multi-step legal defense workflows, case analysis, complaint generation planning, role-confusion risks, missing evidence, or any request where a traffic penalty must not become a blind auto-complaint.

Source hash: `a42830733b449ce43f54b9ed4f797b48995cbf759490d776ecaa73e50dac2120`

### legal-fail-closed-reviewer

Use this skill whenever ANTIPENALTY must review a traffic-fine strategy, complaint draft, court route, evidence audit, or legal claim before generation or user delivery. This reviewer blocks hallucinated courts, unsupported facts, role confusion, weak arguments promoted as strong, missing evidence, and legal claims without source support. Use it as the final gate after strategist or drafter output and whenever the user asks whether a legal output is safe.

Source hash: `cc28ecef76978df6f26a2fa7bf7df47ad2ec77738476137e4765dbecdd0cc358`

### traffic-admin-defense-lawyer

Use this skill whenever ANTIPENALTY must analyze legal defenses for Russian traffic administrative penalties, including GIBDD/CAPAF auto-camera cases, MADI parking/standing cases, AMPP paid parking cases, camera verification, owner-not-driver arguments, photo quality, address errors, and evidence requests. This skill ranks defense lines by strength, requires evidence, marks weak or dangerous arguments as do_not_use, and must run after traffic-case-router and traffic-evidence-auditor.

Source hash: `d6d7f010cbe75e49f5d9151ead8a64b04e5358ca31b62727b46c065322a29cfa`

### traffic-case-router

Use this skill whenever ANTIPENALTY must classify a Russian traffic fine, постановление, protocol, parking fine, evacuation case, accident case, or authority document before legal analysis. This skill determines case_source and issuing_authority, flags missing facts, and blocks wrong playbooks such as applying GIBDD camera logic to MADI or AMPP cases. Use it before any evidence audit, defense strategy, court routing, or complaint drafting.

Source hash: `e47c359194fbf3e86f8a87ba15c5ffd2a4a5e50e8091a53b959cf610318cb8ab`

### traffic-complaint-drafter

Use this skill whenever ANTIPENALTY must draft traffic-fine complaint text from an already confirmed strategy, confirmed facts, court/addressee route, and evidence list. This skill must not invent facts, legal grounds, courts, dates, drivers, camera defects, or evidence. Use it only after traffic-complaint-strategist and before legal-fail-closed-reviewer.

Source hash: `65019a9cc1ceb87a3c49784db2eccdc22351787d5e127c25f7c8023bb0b27a47`

### traffic-complaint-strategist

Use this skill whenever ANTIPENALTY must turn a traffic fine evidence audit and legal defense analysis into a focused complaint strategy. This skill selects 1-3 supported defense lines, keeps weak theories out, creates questions and motions, and decides whether generation is blocked. Use it after traffic-admin-defense-lawyer and traffic-court-router, before any complaint drafting.

Source hash: `c424f8749777bba6980266813332239163df7766bc2aabaac00d62488cb9c86f`

### traffic-court-router

Use this skill whenever ANTIPENALTY must decide where a Russian traffic-fine complaint should be filed or whether court/addressee routing must remain unresolved. This skill is mandatory before complaint drafting when a court, authority, address, jurisdiction, MADI/AMPP route, GIBDD route, or place-of-violation issue appears. It prevents invented courts and returns fail-closed unresolved output when location or routing source is insufficient.

Source hash: `c8181ff3b2f8dd17efbda907c5734a7e5cb8582af2656d887a30ab54dbdb3d88`

### traffic-evidence-auditor

Use this skill whenever ANTIPENALTY must audit evidence, extracted OCR/PDF facts, uploaded documents, user profile data, user statements, or missing proof before choosing a traffic-fine defense strategy. This skill separates confirmed facts from assumptions, detects owner/applicant/driver/postal-recipient/account-holder confusion, identifies evidence gaps, and blocks unsupported claims about cameras, verification, another driver, court routing, or procedural defects.

Source hash: `b900194b94e778529019c18df8a0ded73a0b429a8140962fa9b1ee1d536569f6`

