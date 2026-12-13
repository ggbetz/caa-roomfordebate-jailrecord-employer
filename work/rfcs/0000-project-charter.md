---
title: "RFC 0000: Project Charter"
status: living
owner: governance-steward
---

# RFC 0000: Project Charter

This charter records the onboarding decisions behind `work/spec.md`. The
spec itself is authoritative for what the rules *are*; this charter records
*where they came from* and *what was considered*.

The principal's interview answers are recorded here **verbatim** — the
charter is the audit trail of onboarding; there is no other record of the
interview. The onboarding agent's close-out check requires a Section
Decision row per parameter section and a Compiled Sources entry per
source; a decision without a recorded answer fails it.

## Profile

- Chosen profile: systematic (2026-12-13)
- Corpus at onboarding time: 11 files in `corpus/` (NYT Room for Debate, 2016-04-13, "Should a Jail Record Be an Employer's First Impression?"; 6 opinion articles, ~2700 words, and 5 reader-comment files, ~11,000 words, 57 threads total).
- Map colours: none (mapper's choice, profile default)

## Round 1 Decisions

- Additional sources to compile: none.
- `approve_breaking_changes`: false — breaking spec changes need not wait for principal approval.
- `screening.enabled`: true — screens run on the decision server.
- Map colours: none — no wish.

## Section Decisions

One row per parameter section of the spec.

| Section | Decision | Principal's answer (verbatim) | Rationale |
|---|---|---|---|
| goals | keep | "Keep (Recommended)" | Profile baseline stands |
| rationality-standard | deviation | "Keep deductive validity as the standard. Formalization is optional for every argument. Use it where it clarifies: validity is doubtful or disputed, the inference has several steps, or quantifiers, modality or scope are ambiguous." | Deductive validity retained; formalization decoupled from "select key arguments" and made optional everywhere, used where it clarifies |
| documentation | keep | "Keep (Recommended)" | Profile baseline stands |
| scope | deviation | "Reconstruct every mapped argument that is annotated in at least one article. Reconstruct arguments found only in comments if they add a significant new consideration or objection. The 'Debate' and 'Source' parts of article files are context: cover them with sections only." | Reconstruction scope targeted to this corpus; Debate/Source blocks are sections-only context |
| scale | deviation | "Repetitions, paraphrases and mentions of essentially the same argument are one map node, within and across files; the same holds for claims. Two passages present the same argument if they share the conclusion and core reasons, so that one reconstruction fits both. Each passage that gives the argument's reasons gets its own annotation, carrying that node's label. A passage that merely refers to an argument without giving a reason is not annotated as an argument. No formalization is required at any scale." | Same-argument/same-claim collapsing rule across files; reason-giving vs. merely referring passages; formalization not required at any scale |
| exactness | deviation | "Careful premises, conclusions and gists for all reconstructed arguments; formalizations are not required, but must be precise where given." | Care raised to all reconstructed arguments; formalization precision required only where given |
| accuracy | keep | "Keep (Recommended)" | Profile baseline stands |

## Compiled Sources

None. The principal named no sources to compile.

## Consistency Adjudications

- `check-spec-consistency` R1–R6: no inconsistent or ambiguous rule found; no conflicts for the principal to adjudicate.

## Follow-ups for the Plan

<!-- What this interview changes in the plan template of the chosen profile
(`method/templates/plan-systematic.md`). The project-manager applies these
entries at M0 and checks them off in `work/plan.md`, not here. -->

- Milestone changes: Redefine M5 as "Formalization where it clarifies (validity doubtful or disputed, multi-step inferences, quantifier/modality/scope ambiguity), not merely of key arguments" — Section Decision: rationality-standard.
- `- [ ] Define coverage targets in article-first order: the six article files first, then the five comment files (agent: project-manager; milestone: M2) — Section Decision: scope; principal's plan answer "Articles first, then comments".`
- Slicing: left to the project-manager — Round 3 answer "Leave to project-manager".
