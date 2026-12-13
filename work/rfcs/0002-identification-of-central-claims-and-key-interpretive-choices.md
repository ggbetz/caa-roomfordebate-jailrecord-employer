---
title: "RFC 0002: Identification of central claims and key interpretive choices"
status: accepted
owner: governance-steward
---

# Context

Milestone M3 (overdue; the analysis has since reached completed M4) requires recording, in an RFC, the identification of the map's central claims and any choice among plausible interpretations of a central argument. Spec (Documentation, work/spec.md:123) requires major design decisions to be documented in RFCs; these identifications and choices are major (they set the map's core structure and shape all downstream artifacts). This RFC records them after the fact, with the decisions as already operative in the artifacts.

# Proposal

Record, as accepted decisions (clarifying, not breaking — they do not change goals, targets or standards but document the initial interpretive identifications):

## 1. Central claims

The central question ("Jail Record as First Impression") is a dispute, not a settled thesis (work/reconstructions/map.argdown:25). Its two poles are the contradictory claim nodes `[Mandated Removal]` (map.argdown:29) and `[Voluntary Asking]` (map.argdown:33); the corpus endorses neither. `[Voluntariness Claim]` (map.argdown:35, span `C-voluntariness-claim` in article-5-holden.yml) is Holden's middle position, attacking `[Mandated Removal]` via its contradictory and supporting `[Voluntary Asking]` (map.argdown:158, 165-168, 176). Both pole nodes have no annotation spans (headers are sections-only; map-level nodes, annotator's note M3).

## 2. Choices among plausible interpretations of central arguments

1. **`<Recidivism-Barrier Argument>` split.** Split into itself + `<Employment-Barrier Argument>` (validator-recommended, serial tailoring: employment reduces reoffending → safer communities → public safety). Shared span `A-recidivism-barrier` covers both parts (annotator micro-task M4); the RB gist was reworded to its part-2 role (mapper, M4; plan.md:85).
2. **`<Checks-Neutral Argument>` double attack kept.** The direct `-> [Mandated Removal]` edge was deleted as ungroundable: its conclusion "no employment gain" contradicts the RB premise "employment increase from removing the question", not the mandate itself ("no employment gain" and "should be barred" can both be true); the attack on the mandate is carried by the RB edge (map.argdown:160-165). The Stoll-internal tension — "checks are neutral" vs. "serious barriers" — is left as an open interpretive question.
3. **`<Statistical-Discrimination-Backfire Argument>`.** Its harm claim is reconstructed as an intermediate conclusion; the contradictor relation to `[Mandated Removal]` holds only via an implicit normative bridge (premise 4). The gist-vs-reconstruction conclusion level is left to mapper discretion.
4. **`<No-Crime-Waves Argument>`.** Supported to `[Mandated Removal]` via an implicit normative bridge, although the text uses the finding to rebut the public-safety objection; mapper discretion noted.
5. **`<Alternative-Remedies Argument>`.** The hedge bridge from "should not be banned entirely" to "without any legal ban" is flagged as the least-sure premise of the reconstruction.
6. **`<Animus-not-Data Argument>`.** Its general-mandate conclusion is reconstructed as a systematic extension of Polk's Fair-Chance-Ordinance text.

## 3. Status of these decisions

These are the *initial* identifications. Later revisions of them go into new RFCs; a revision that is major opens a restructuring milestone (R<n>) per the plan's restructuring rules.

# Method basis

- **Follows** `method/templates/plan-systematic.md:78` (backed by `method/profiles/systematic.md:33`): the systematic plan requires the identification of the central claims and every choice among plausible interpretations of a central argument to be recorded in an RFC. (Profile confirmed: `work/plan.md` front matter, `profile: systematic`.) Research-assistant answer, session ses_d9069c3f4ffeO1YvftftZSrWyE.

# Implications

- No change to `work/spec.md`, CUE constraints, or any owned artifact: this RFC documents decisions already operative in `work/reconstructions/map.argdown` and `work/reconstructions/arguments/*`.
- `work/plan.md`: closes the overdue M3 task "[~] Record the identification of the central claims..." (plan.md:84); project-manager action.
- Open interpretive questions (item 2's Stoll tension, items 3-4's discretion notes) may resurface in the M7 consolidation pass; if they then change the map's structure, they route through new RFCs.

# Decision

Accepted (governance-steward, no principal approval required per spec front matter — non-breaking, clarifying). The decisions recorded above are already operative in the artifacts.
