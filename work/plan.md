---
title: Dynamic Project Plan
owner: project-manager
profile: systematic
---

# How To Use This Plan

This plan defines current and near-term work. It grows iteratively — start with a few tasks, add more as work unfolds.

**Status markers**: `[ ]` planned, `[~]` delegated / in progress, `[x]` completed

**Task format**: One task per line, short verb phrase. Optional tags in parentheses:
- `agent:` project-manager | research-assistant | annotator | mapper | reconstructor | governance-steward | review-lead
- `milestone:` M0–M8, M<n>, R<n>

**As you work**: Mark progress, adapt dynamically, delete obsolete tasks (keep `[x]` tasks in place until their milestone is reached), reopen completed ones when later work warrants it, add new tasks or milestones, make generic tasks concrete with specific targets (file names, section IDs, page ranges).

# Current Project Phase

*Label:* complete

*Legend:* nascent (initialization) → growing (building toward first viable prototype) → mature (iterating with fallback) → complete (stable)

# Order and Slicing

**Order** (fixed): synopsis → sections → map → annotations → reconstructions → formalization. The map leads: annotations mark the mapped arguments and claims and follow its relations. Change the order only by RFC.

**Slicing** (your choice, unless the charter sets it): run this order on one slice at a time, or each step on the whole corpus before the next, or one pilot slice first and then the whole corpus. Prefer slices for a long corpus of loosely connected texts, the whole corpus for a short or tightly interlocked one.

*Slicing:* whole corpus — short, tightly interlocked corpus (11 files, one debate topic + comments, ~14k words); article-first coverage order per charter follow-up (six article files first, then the five comment files).

*Charter:* `work/rfcs/0000-project-charter.md` exists; its follow-ups applied: M5 redefined (rationality-standard decision), coverage-target task added (scope decision: articles first, then comments), slicing left to project-manager.

# Project Milestones

Each milestone covers a part of the corpus (a slice or the whole corpus); name it in the milestone line. A milestone counts as reached only when the named validators show no errors for that part (definition of done — attach validator output when marking complete). Validators check all of `work/`; errors outside the milestone's part don't block it.

**Adapting milestones.** Revise milestones freely — reword, split, merge, add, re-sequence, redefine what counts as reaching one. They're your tool for tracking progress toward the spec. Three limits: never edit `work/spec.md` (if it needs to change, propose an RFC via the governance-steward — `invariants.md §4`); keep the artifact order above; and keep milestones honest — reaching one must mean real progress on actual spec requirements, so that finishing them all means the spec is met. Milestones measure coverage, not freeze points: reaching the reconstruction or formalization milestones may reopen the synopsis, annotations or map, and such revision tasks belong in the plan like any other.

**Restructuring milestones.** An accepted major revision opens one: `R<n> <what changes>`, with the current `just all-stats` and the numbers you expect to drop. While it is open, validate checks may be red; lint stays green. It closes when `just all-validate` is green again and the review-lead confirms the finding is resolved; a consolidation pass follows.

- [x] **M0** Project initialized (corpus normalization checked, working files in place, slicing chosen) — `just corpus-lint` green; charter checked: `work/rfcs/0000-project-charter.md` exists, follow-ups applied (M5 redefined, coverage task added, slicing recorded)
- [x] **M1** Corpus surveyed and sectioned: coarse synopsis, and a sections-only annotation file for every corpus file, titled from the synopsis — `just synopsis-lint`, `just annotation-lint`, `just annotation-validate` green
- Note: RFC 0001 accepted (non-breaking): comment-only arguments are mapped only when significant or directly bearing on a mapped argument.
- [x] **M2** Argument map of the first coverage target: key claims and central arguments, no `annotation_ids` yet — `just map-lint`, `just map-validate` green

- [x] **M3** Annotations of the first coverage target, aligned with the map: mapped arguments and claims marked as spans, relations wired as in the map, `annotation_ids` added to the map — M2 validators plus `just annotation-lint`, `just annotation-validate`, `just alignment-validate` green (verbatim outputs in reports above; alignment 0 errors)
- [x] **M4** Reconstructions of the main arguments in the first coverage target, no formalization yet — M3 validators plus `just reconstruction-lint`, `just reconstruction-validate` green (all 13 arguments; alignment-validate passed, all edges grounded)
- [x] **M5** Formalization where it clarifies (validity doubtful or disputed, multi-step inferences, quantifier/modality/scope ambiguity), not merely of key arguments — `just formalization-lint`, `just formalization-validate` green (4 arguments formalized with bridges added; 9 justified omissions)
- [x] **M6** Baseline CAA coverage for entire corpus — `just all-validate` green (ran myself: all 13 checks passed, 0 errors, 0 warnings; 40 grounded edges, all spans cross-linked)
- [x] **M7** Consolidated CAA with baseline quality — `just all-validate` green; the review-lead's report answers every judgment question of `just all-evaluate` with evidence, at baseline quality; consolidation pass done; review confirms no Accumulation, Near-duplicates or Comment bulk flaw (closing review: M7 REACHED)
- [x] **M8** CAA fully meeting the RRS in spec.md — as M7, against the full RRS. Closing review verdict: "schedule one micro-batch (findings 1–8), re-run `just all-validate`, then close M8"; micro-batches applied (synopsis accuracy items, entitlement-objection collapse documented, comment hygiene), `just all-validate` re-run green (all 13 checks, 0 errors, 0 warnings)

---

# Completed Work (compact record — all milestones reached; details in reports and RFCs)

- M0: corpus lint green; charter checked and follow-ups applied; slicing: whole corpus, article-first.
- M1: corpus survey (`work/tmp/survey-m1.md`); synopsis drafted; 11 sections-only annotation files (64 sections); stage-two spec check → RFC 0001 (comment-only arguments mapped only when significant or directly bearing).
- M2: article-stage map (3 claims, 12 arguments).
- M3: 19 article spans wired; `annotation_ids` added; 3 redundant attack edges collapsed; alignment green.
- M3/M4: RFC 0002 (central claims `[Mandated Removal]` vs. `[Voluntary Asking]`, `[Voluntariness Claim]` middle; six interpretive choices).
- M4: pilot (Recidivism-Barrier + split-out Employment-Barrier, Checks-Neutral, Animus-not-Data) then all 13 article arguments reconstructed; all edges grounded.
- M5: 4 arguments formalized (Checks-Neutral, Legitimate-Risk, Alternative-Remedies, Statistical-Discrimination-Backfire); formalization exposed 4 validity gaps → bridge premises added; 9 justified omissions.
- M6: map extended to comments (+6 arguments, +5 claims, collapses tagged); comment spans (39 items, comments-3 in 16 grouped sections); kind reconcile (9 new argument nodes, 17 relabels, 1 rekind); 15 comment-only arguments + No-Exclusion-Mandate reconstructed; 3 bridge claim nodes (Desert-Based May-Ask, No-Post-Sentence-Exclusion, Character-Relevance); all edges grounded; `all-validate` green.
- M7: review (32 judgment questions answered; screens run; no major revision upheld, 15 minor revisions); consolidation per role; No-Crime-Waves reclassified as undercutting reply on the implicit `[Public-Safety Objection]`; `<Both-At-Once Argument>` reconstructed; synopsis re-synced; RFC 0003 (documented deviation from spec goal 2: map has 3 connected components, islands kept with evidence and reconnection conditions).
- M8: closing review micro-batch (synopsis accuracy, entitlement-objection collapse documented onto `[Desert Objection]`, comment hygiene); `all-validate` green — RRS met.

Final state: 11 annotated files (65 sections, 59 argument + 8 claim spans, all cross-linked); map 30 arguments + 38 claims, 58 supports / 12 attacks, all grounded, 0 isolated; 30 reconstruction files (4 formalized); RFCs 0000–0003.

---

**Example of making tasks concrete**: 
- Generic: "Name the first coverage target"
- Concrete: "First coverage target: ch. 2 §2.3–2.5 (pilot slice), recorded in this plan"
