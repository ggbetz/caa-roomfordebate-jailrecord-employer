---
title: "RFC 0001: Clarify map scope: selectivity for comment material"
status: accepted
owner: governance-steward
---

# Context

Stage-two spec check (M1) tested the spec's Scope and Scale sections against
the drafted synopsis (`work/synopsis.md`) and the corpus survey
(`work/tmp/survey-m1.md`). The corpus is a debate (6 articles) plus ~57
reader-comment threads (~11,000 words, bulk in comments-3). Almost every
comment thread bears *indirectly* on the central question ("directly or
indirectly related to key issues and topics shall be mapped"), so the map-scope
rule read strictly would pull one-liner reactions and tangents into the map.
The escape hatch ("argumentative material related to auxiliary topics may be
omitted") sits in the next bullet and does not name reaction-only or tangent
material, leaving the line to guesswork — an ambiguity that makes the coverage
targets (articles first, then comments; charter §Follow-ups) hard to size.

# Proposal

Clarifying (non-breaking) edit to *Scope of Argument Map* in `work/spec.md`:
state explicitly that "key issues and topics" are the central question and axes
identified in the synopsis (and revised downstream), that material that merely
reacts to an already-mapped argument, or recurs as a collapsed repetition, is
not mapped for its own sake, and that unmapped material is covered by sections
(per *Scope of Annotations*). No goal, target or standard changes; the
permission to omit auxiliary material already in the spec is made explicit for
this corpus's comment threads.

# Method basis

- **Follows** `method/profiles/systematic.md:47-48` and
  `method/guidelines/framework_of_reference/Section-IV_A_SCOPE.md:21-24,45-56`:
  the profile's map scope requires mapping only arguments related to the key
  issues and explicitly permits omitting auxiliary-topic material; the FoR
  grades map scope (narrow/medium/wide) and nowhere requires exhaustive
  mapping. Unmapped material is covered by sections
  (`method/profiles/systematic.md:44`).

# Implications

- `work/spec.md`: one subsection (*Scope of Argument Map*) reworded; no other
  section touched; Alignment Requirements untouched.
- `work/plan.md`: none; coverage targets (articles first, then comments) can
  now be sized using the synopsis's triage (substantive threads vs. reaction/
  tangent, survey §E) without a spec conflict.
- CUE constraints: none needed — the rule is a judgement criterion, not
  machine-checkable.
- Existing artifacts: none exist yet beyond annotations/synopsis; the synopsis
  already applies this triage, so it is brought into conformance, not revised.

# Decision

Accepted (2026-12-13) by governance-steward under `approve_breaking_changes:
false`; classified clarifying per `method/guidelines/invariants.md` §4 (no
scope, scale, exactness or accuracy target changed). `work/spec.md` updated
accordingly.
