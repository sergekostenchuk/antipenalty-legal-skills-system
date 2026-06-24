# Traffic Case Taxonomy

## case_source

- `auto_camera`
- `inspector_on_site`
- `protocol_then_decision`
- `court_decision`
- `parking_madi`
- `parking_ampp`
- `municipal_commission`
- `evacuation`
- `accident`
- `intoxication_or_refusal`
- `transport_supervision`
- `toll_road`
- `special_permit_zone`
- `unknown`

## issuing_authority

- `gibdd`
- `madi`
- `ampp`
- `court`
- `municipal_body`
- `rostransnadzor`
- `road_operator`
- `other`
- `unknown`

## participant roles

- `owner`: person or legal entity named as vehicle owner or liable person in the постановление.
- `applicant`: person filing the complaint.
- `driver`: person who allegedly drove or is claimed to have driven.
- `postal_recipient`: recipient in postal block or delivery information.
- `account_holder`: user account owner in ANTIPENALTY.

The roles can match, but a skill must not assume they match.

## strategy strength

- `strong`: source-backed and fact-supported for this case.
- `medium`: plausible but needs additional evidence or user confirmation.
- `weak`: unstable or usually rejected without exceptional evidence.
- `forbidden`: unsupported, misleading, or unsafe for the current facts.

