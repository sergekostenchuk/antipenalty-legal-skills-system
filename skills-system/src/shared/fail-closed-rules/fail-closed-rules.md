# Fail-Closed Rules

These rules are mandatory for all ANTIPENALTY legal-defense skills.

## AHR-1: Court Must Not Be Invented

Do not name a concrete court unless the case has enough location and authority data to support the route.

Minimum facts:

- violation location or legally relevant place of consideration
- issuing authority
- route source or court dictionary result

Fail-closed result:

- `court_route: unresolved`
- `generation_blocked: true` for final complaint filing target
- ask the user to confirm or provide the missing address/source

## AHR-2: Other Driver Theory Requires Evidence

Do not claim that another person drove the vehicle unless the user provides supporting evidence.

Allowed evidence examples:

- vehicle transfer document
- rental or lease agreement
- OSAGO policy with another admitted driver
- trip sheet
- signed explanation of actual driver
- location evidence for owner

Fail-closed result:

- move the theory to `conditional_lines`
- add an `evidence_gap`
- block direct complaint claim until evidence is confirmed

## AHR-3: Verification Status Requires Registry or Document Source

Do not claim that a camera or measuring device lacked valid verification unless there is a source.

Required source:

- official verification registry result
- verification certificate from case materials
- court-reviewed material with citation

Fail-closed result:

- request serial number and verification data
- frame as a motion to request materials, not as an established defect

## AHR-4: Camera Placement Illegality Requires Source

Do not claim illegal camera placement unless the case has date, location, camera type and source evidence.

If the source is absent, use only a request/motion formulation:

- request placement act
- request zone-control scheme
- request published placement data

## AHR-5: Deadline Claims Require Receipt Date

Do not claim the appeal term was missed or preserved unless the actual receipt date is known.

If unknown:

- ask for receipt date and delivery channel
- do not compute the final appeal deadline as a confirmed fact

## AHR-6: Complaint Generation Requires Critical Confirmation

Do not generate final complaint text when critical facts are missing or unconfirmed.

Critical facts include:

- UIN or постановление number
- article
- issue date or receipt date when deadline matters
- violation date
- applicant identity
- addressee or court route
- selected defense theory and supporting evidence

Fail-closed result:

- `generation_blocked: true`
- list `block_reasons`
- ask targeted questions instead of drafting

## FCR-01: Separate Legal Roles

Never merge these roles without explicit confirmation:

- owner
- applicant
- driver
- postal_recipient
- account_holder

The account holder may be the service user, but that does not make them the applicant or owner in the постановление.

## FCR-02: Weak Arguments Stay Weak

Arguments listed as weak, unstable, or dangerous in research must not be promoted to primary strategy without case-specific evidence and legal review.

## FCR-03: Requests Are Safer Than Unsupported Claims

When evidence is missing, prefer a motion/request to obtain materials over an affirmative legal claim.

## FCR-04: Source Categories Matter

Every legal rule or practice statement must be labeled as one of:

- law_or_regulation
- supreme_court_or_plenum
- court_practice
- official_authority
- inferred_from_source
- user_statement
- unsupported

`unsupported` claims cannot appear in final complaint sections.

