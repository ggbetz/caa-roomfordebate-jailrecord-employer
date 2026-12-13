---
title: "RFC 0003: Documented deviation from spec goal 2: argument map has 3 connected components (M7 consolidation)"
status: accepted
owner: governance-steward
---

# Context

Spec goal 2 (`work/spec.md`, *Goals and Rationale*, item 2) says the CAA shall include "a single, connected argument map". After the M7 consolidation, `just map-stats` reports the map (`work/reconstructions/map.argdown`) has **3 connected components** (30 arguments, 38 claims, 0 isolated nodes):

1. **Main component**: both poles and all contested arguments.
2. **`{<No-Crime-Waves Argument>, [Fears Unfounded], [Public-Safety Objection]}`**: an undercutting reply to an objection that no corpus author argues explicitly. The reconstructor showed the objection (a danger prediction) does not contradict the deontic `[Mandated Removal]` (permission-vs-descriptive mismatch), so no honest support/attack edge ties this cluster to the main component.
3. **`{[Both-At-Once Claim], <Both-At-Once Argument>}`**: Matt's synthesis proposal ("tackle both variables at the same time") contradicts neither pole; no honest support/attack edge to the poles exists.

This is a goal-level deviation: a mapped-artifact property (connectivity) that the spec sets as a goal is not met, while every grounding and accuracy rule is respected.

# Proposal

**No spec change and no artifact change.** This RFC documents the deviation and the reasons for it. `work/spec.md` stays as is; the goal remains the target, and the deviation is recorded here as deliberate and evidence-based. If the principal or a later RFC wants to revise goal 2 (e.g. to "a predominantly connected map" or "connected or documented exceptions"), that is a separate decision.

Classification: neither clarifying nor breaking in the invariants §4 sense — no wording of the spec changes; this is a documented deviation from a goal, recorded for transparency and future revision.

## Evidence: why no honest connecting edge exists

- **Permission-vs-descriptive mismatch**: `[Public-Safety Objection]` predicts dangers of removing the requirement; `[Mandated Removal]` is deontic (the employer should be permitted to consider jail records). A danger prediction does not contradict a permission mandate, so no attack edge to the pole is grounded. (Reconstructor's finding, M7.)
- **No corpus author argues the objection explicitly**: the reply cluster answers a position that exists only as a reconstruction-side foil; grounding rules require map edges to reflect actual logical relations declared in the argument files, and none cross the gap.
- **Synthesis contradicts neither pole**: `[Both-At-Once Claim]` proposes addressing both variables simultaneously; it is consistent with both the pro- and the anti-pole, so neither support nor attack relations to the poles are honest.

## Alternatives considered and rejected

- **Fabricating ungrounded bridging edges** — forbidden by the grounding rules (`argdown-reconstruction.md [RECON-GROUNDING-RELATIONS]`, checked by `just alignment-validate`) and by the accuracy standard's warning against silently adding bridging assumptions to make things fit (`Section-IV_D_ACCURACY.md:77`; "Never declare a logical relation only to pass the check", `argdown-reconstruction.md:178`).
- **Demoting the nodes (unmapping them)** — loses real content: the reply cluster and the synthesis are genuine argumentative contributions traceable to the corpus; omitting them would narrow scope without methodological need (`Section-IV_A_SCOPE.md` treats omission as a legitimate but project-level scope choice, not a requirement).

## Condition for a single-component map

The map becomes single-component if either:

- a **corpus proponent of the public-safety objection** is found (then the objection gains an author-grounded tie to the supporter node and the reply cluster connects), or
- a **bridging argument from the synthesis to a pole** is reconstructable from corpus material (e.g. an author arguing that simultaneous action is required by, or undermines, one pole).

Either development should trigger an update of this RFC and a re-run of `just map-stats`.

# Method basis

- **Follows** `method/guidelines/argdown-reconstruction.md:178` and `method/guidelines/framework_of_reference/Section-IV_D_ACCURACY.md:77`: never declare a logical relation only to pass a check; do not silently add bridging assumptions — this supports keeping the islands over fabricating edges.
- **Silent**: research-assistant asked "do the method guidelines or background literature require an argument map to be connected, or prescribe how to treat isolated but genuine content?"; no connectivity requirement or treatment rule found (mapping guidelines and rulebook contain none; Bowell & Kemp `method/background/critical_thinking/bowell_kemp_ctcg.txt:561–565` discusses extended arguments only). The closest guidance is the edge-fix table (`method/guidelines/argdown-mapping.md:198–208`, "Retarget or drop the edge"), which governs individual edges, not map-wide connectivity; scope (`Section-IV_A_SCOPE.md:19–24, 45–57`) legitimately permits omitting peripheral material but does not compel it.

# Implications

- `work/spec.md`: unchanged (goal 2 remains; deviation documented here only).
- CUE constraints: unchanged; no connectivity constraint exists in `work/constraints/`, and none is added (adding one would make the deviation fail validation).
- `work/reconstructions/map.argdown` and other artifacts: unchanged; the mapper's island comment (`map.argdown:555–568`, `106–107`) already records the second component's rationale and revisit condition and is consistent with this RFC.
- `work/plan.md`: project-manager may add a standing watch item for the two reconnection conditions above.

# Decision

**Accepted** (governance-steward, per spec front matter `approve_breaking_changes: false`; this is a documented deviation of a goal, not a spec change, so no principal approval is required and none is sought). The 3-component map is accepted for the M7 milestone, the alternatives are rejected as recorded, and the reconnection conditions above mark when the deviation lapses.
