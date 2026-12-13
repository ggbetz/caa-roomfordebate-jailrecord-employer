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

*Note (2026-12-13):* M0–M9 and R1–R2 all closed; review-lead confirmed the RRS is met with no remaining revisions. The CAA is a suitable basis for further systematic investigation.

# Order and Slicing

**Order** (fixed): synopsis → sections → map → annotations → reconstructions → formalization. The map leads: annotations mark the mapped arguments and claims and follow its relations. Change the order only by RFC.

**Slicing** (your choice, unless the charter sets it): run this order on one slice at a time, or each step on the whole corpus before the next, or one pilot slice first and then the whole corpus. Prefer slices for a long corpus of loosely connected texts, the whole corpus for a short or tightly interlocked one.

*Slicing:* whole corpus — 11 files, ~13.7k words, tightly interlocked NYT debate on one question; slices would fragment one debate. Coverage targets: the six article files first, then the five comment files (charter).

# Project Milestones

Each milestone covers a part of the corpus (a slice or the whole corpus); name it in the milestone line. A milestone counts as reached only when the named validators show no errors for that part (definition of done — attach validator output when marking complete). Validators check all of `work/`; errors outside the milestone's part don't block it.

**Adapting milestones.** Revise milestones freely — reword, split, merge, add, re-sequence, redefine what counts as reaching one. They're your tool for tracking progress toward the spec. Three limits: never edit `work/spec.md` (if it needs to change, propose an RFC via the governance-steward — `invariants.md §4`); keep the artifact order above; and keep milestones honest — reaching one must mean real progress on actual spec requirements, so that finishing them all means the spec is met. Milestones measure coverage, not freeze points: reaching the reconstruction or formalization milestones may reopen the synopsis, annotations or map, and such revision tasks belong in the plan like any other.

**Restructuring milestones.** An accepted major revision opens one: `R<n> <what changes>`, with the current `just all-stats` and the numbers you expect to drop. While it is open, validate checks may be red; lint stays green. It closes when `just all-validate` is green again and the review-lead confirms the finding is resolved; a consolidation pass follows.

- [x] **M0** Project initialized (corpus normalization checked, working files in place, slicing chosen) — `just corpus-lint` green; charter checked: exists (0000-project-charter.md), its Follow-ups applied (M5 redefined, article-first coverage targets, slicing mine: whole corpus)
- [x] **M1** Corpus surveyed and sectioned: coarse synopsis, and a sections-only annotation file for every corpus file, titled from the synopsis — `just synopsis-lint`, `just annotation-lint`, `just annotation-validate` green
- [x] **M2** Argument map of the first coverage target: key claims and central arguments, no `annotation_ids` yet — `just map-lint`, `just map-validate` green
- [x] **M3** Annotations of the first coverage target, aligned with the map: mapped arguments and claims marked as spans, relations wired as in the map, `annotation_ids` added to the map — M2 validators plus `just annotation-lint`, `just annotation-validate`, `just alignment-validate` green
- [x] **M4** Reconstructions of the main arguments in the first coverage target, no formalization yet — M3 validators plus `just reconstruction-lint`, `just reconstruction-validate` green
- [x] **M5** Formalization where it clarifies (validity doubtful or disputed, multi-step inferences, quantifier/modality/scope ambiguity), not merely of key arguments — `just formalization-lint`, `just formalization-validate` green
- [x] **M6** Baseline CAA coverage for entire corpus — `just all-validate` green (2026-12-13, verified by PM run); consolidation pass done
- [x] **M7** Consolidated CAA with baseline quality — `just all-validate` green; review-lead answered all 32 judgment questions of `just all-evaluate` with evidence (ses_d90b320fbffetPHrsBzX5Q5UCA), R-milestone R1 closed with review-lead confirmation (ses_d90ad84ebffe5eBcU66oC1GDR4); consolidation pass done; flaw verdict: Accumulation within tolerance, Near-duplicates resolved by R4, Comment bulk not found. Caveat: all `just all-screen` runs skipped (decision server down) — screens are pending and recorded as a blocked item; they gate M8.
- [x] **R1 Restructure: drop `<Delayed Inquiry Still Informs>` (second map component)** — CLOSED: all R-items resolved per review-lead verification (sessionID ses_d90ad84ebffe5eBcU66oC1GDR4); all-validate green; map = 1 component, 0 isolated; RFC 0002 §4 records the drop. Caveat carried to M8: decision server unreachable across 3 runs — all screens skipped (0 screened); local Z3 checks green, but screens are spec-enabled and must be re-run before M8 closes.
- [x] **R2 Restructure: re-aim `<Concealment Incentive>`** — CLOSED 2026-12-13 (review-lead ses_d909d75a4ffe14WkOA2i2ixkhY confirmed: corpus fidelity, validity, grounding all verified). Resolution: pro-removal regime-attribution reading — (1) early disclosure punished (Chowes), (2) applicants conceal, (3) [Concealment Requires a Lie] (hankfromthebank; span C-hank-concealment), (4) implicit practical bridge, (5) [Disclosure Regime Induces Concealment] +> [Remove the Box]; retired [Ban Induces Concealment], [No Asking No Disclosure]; <Post-Offer Rescission Incentive> allied sibling (attack edge deleted). Map: edge flipped to support, new gist, new claim node. RFC 0004 records R2 (supersedes RFC 0002 §2 bullet 1). all-validate 13/13 green; alignment-stats claims 3/38, spans 81/82.
- [x] **M8** CAA fully meeting the RRS in spec.md — CLOSED 2026-12-13 on review-lead's close-out review (ses_d90a94c30ffew2eXZKjRrKz5q2): all-validate 13/13 green (re-run by reviewer), all 32 judgment questions answered, flaw checklist clean (3 minor findings), RFC 0003 confirmed as legitimate resolution of the screening blocker. Verdict: project meets the RRS; no major revisions.

---

# Current Sprint

<!-- No active sprint: all milestones closed. -->

---

# Next Up

<!-- Empty: M0–M9 and R1–R2 all closed. Conditional backlog items below. -->

# Backlog

<!-- Longer-term / conditional ideas; all milestones closed. -->

- [ ] Optional governance item: tighten-only CUE constraint enforcing claim-level `annotation_ids` (agent: governance-steward)
- [ ] Re-enable screens if the decision server ever becomes reachable (RFC 0003 documents grounds; charter Round 1 decision superseded only as to the enabling condition) (agent: governance-steward)

<!-- Completed work record: M3–M7 tasks (annotation/map/reconstruction batches, formalization, consolidation passes), RFC 0001–0004, R1 and R2 restructures, RFC 0003 screening disable, M8 close-out review, M9 minor revisions + consolidation — see the git history and work/rfcs/ for details; all milestones M0–M9 ticked above. -->


---

# Milestone M9 (post-close minor revisions)

- [x] M9 Minor revisions from the M8 review complete + consolidation pass — CLOSED 2026-12-13: all 8 minor findings resolved and verified in artifacts by review-lead (ses_d909d75a4ffe14WkOA2i2ixkhY); consolidation pass run (annotator/mapper no changes, reconstructor comment-only trims); `just all-validate` 13/13 green. No remaining minor or major revisions; residuals (1 relations-unchecked edge, C-cohan-convictions-t15 unlinked, <Arrest Not Conviction> unreconstructed) are as-designed, not open findings.

---

**Example of making tasks concrete**:
- Generic: "Name the first coverage target"
- Concrete: "First coverage target: ch. 2 §2.3–2.5 (pilot slice), recorded in this plan"
