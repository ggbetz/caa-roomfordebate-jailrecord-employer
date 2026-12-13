---
title: "RFC 0002: Major interpretive decisions of M6-M7 mapping and R1 restructure"
status: accepted
owner: governance-steward
---

# Context

The spec's Documentation section requires major interpretive decisions to be documented in RFCs (`method/profiles/exegetic.md`; RFC 0001 records the M2–M3 decisions). Milestones M6–M7 (comment-side mapping, reconciliation) and the R1 restructure of the map produced further such decisions, until now recorded only in the mapper's comments in `work/reconstructions/map.argdown` and in delegation reports. This RFC records them in one place, and supersedes one decision of RFC 0001 (item 4). No spec change is involved: all decisions are made by the project-manager and content agents under existing spec authority (Accuracy's should-traceability, scale tie-breaks, the single-connected-map scope goal).

# Proposal

All decisions are **clarifying** (invariants §4): none alters goals, targets, standards or the rationality framework, and none invalidates earlier work retroactively — RFC 0001 item 4 is *superseded* by an explicit map change that that item itself anticipated ("stays off the map for now").

## 1. Comment-side mapping: 17 new nodes and family folds (M6 step-1)

The comment files (comments-1..5) are mapped. Recurring comment-side families collapse to ONE node each; the spec tie-break "when in doubt, don't collapse" governs. Decisions with recorded tie-breaks:

- **Statistical discrimination folded into the article node.** Joe's comment-side guessing argument folds into the existing `<Statistical Discrimination Harm>` (Stoll): same argument, one node.
- **Exnicios folded into `<Employer Right to Know Early>` despite a differing core reason** — his rights framing vs. Duggan's fairness-to-owners reason. This is the **weakest collapse** of the M6 set, flagged as such in the map comments; candidate split `<Full Disclosure Right>` if a finer scale is ever wanted. JR's and Rahul's occurrences fold into the same family node.
- **TDurk's insurance pool kept separate from Stoll's alternatives node**: `<Employer Insurance Pool>` (funded insurance pool; target: keep the box for small business) differs in both mechanism and target from `<Stoll Alternatives>`.
- **Recidivism pro/con uses kept as distinct nodes.** Con-use `<Recidivism Statistics Justify Screening>` (HGNY, Shar) is separate from the pro-use context in `<Poverty and Recidivism>` / `<No Sky Falling>`.
- Other folds without special tie-breaks: Abby's arrest-bias response into `<Systemic Discriminatory Enforcement>`; Vox's dispute as a variant of `<Arrest Not Conviction>` (flag: opposite valence use). Distinct new nodes: `<Checks Make Box Redundant>` (vs. the pro timing counter), `<Crime Rate Explanation>`, `<Victimless Crime Legalization>`, `<Debt Paid Second Chance>` vs. `<Dont Do the Crime>` (distinct poles), `<Job-Relatedness Carve-Out>` (one node, dual use).
- Node budget note: 17 new nodes — slightly over the ~15-per-invocation guideline; all are distinct families or spec-required new considerations, so none was dropped.

## 2. Edge reconciliations (M6–M7)

- **Concealment Incentive attack direction reversed**: `<Post-Offer Rescission Incentive>` attacks `<Concealment Incentive>` (not the reverse) — rescinding offers for failed concealment makes concealment less attractive.
- **`<Delayed Inquiry>` dropped as an unmapped scope correction**: see decision 4.
- **`<Crime Rate Explanation>`'s attack on `[Remove the Box]` dropped**: the attack targets the mandate-side reading, not the shared removal claim; the node remains mapped in its comment-side position.
- **`<Job-Relatedness Carve-Out>` attacks `[Remove the Box]` as contrary**: the carve-out (Ken R con / Anthony pro-default-rule; Ryan Bingham's reductio folded in) is a relevance-limit on blanket removal, declared and grounded (M-reconcile).

## 3. Supersedes RFC 0001 item 4

RFC 0001 item 4 held that the comment-side "rates justify screening" argument "stays off the map for now". M6 mapped it: it is now the node `<Recidivism Statistics Justify Screening>` (kept distinct from the statistical-discrimination node per the M2 tie-break, and from the pro-use recidivism context). RFC 0001 stands as accepted with this item superseded by this RFC.

## 4. The R1 decision: drop `<Delayed Inquiry Still Informs>`

The project-manager decided in R1 to drop the node `<Delayed Inquiry Still Informs>`, its reconstruction and its annotation span, as a **scope correction**, not a mapped argument. Basis: the spec's single-connected-map goal, and the fact that the node's reconstruction concedes that no relation holds — it supports nothing and attacks nothing on the map, so keeping it would leave an isolated node. This is a restructure, not a re-reading: the node never had a grounded dialectical role.

## 5. Mapper-synthesis status of `<Voluntary Adoption Insufficient>`

No corpus author argues that voluntary adoption is insufficient; the node is **synthesized by the mapper** from Stoll's own concession (Stoll concedes the box misses many offenders, which is precisely what licenses the "voluntary adoption is insufficient" premise). Recorded as a **legitimate extension** per spec Accuracy (should-traceability): every element of the node traces to a passage the author could reasonably be taken to accept — Stoll's concession — and its synthesized, unexpressed status is documented here with the licensing concession. Consequence for alignment: the alignment ratio (36/37 traceable) is **by design**, not a defect; the one non-author-argued node is the intended exception.

# Method basis

- **Follows** `method/guidelines/framework_of_reference/Section-IV_D_ACCURACY.md:48,51,68,77`: map nodes must faithfully restate main propositions from the corpus and edges need a plausible corpus basis; but unexpressed premises an author "could reasonably be taken to accept" are permitted when marked as unexpressed rather than quoted — decision 5 relies on exactly this traceability condition, with Stoll's concession as the licensing passage.
- **Follows** `method/profiles/exegetic.md:29,36`: do not strengthen an argument beyond what the text supports; RFC documentation is required for attributions of implicit premises or conclusions to an author, with the licensing passages — hence this RFC for decision 5.
- **Silent**: research-assistant asked "do the method guidelines permit synthesized/mapper-created argument nodes and prescribe when edge-reversal or edge-deletion on a map is clarifying vs. breaking?"; no explicit rule found for either case (zero hits for synthesized/map-only node guidance; the clarifying/breaking taxonomy is defined only for spec changes, invariants §4) — so decisions 1–4 are classified by the general invariants §4 criteria, and the synthesized-node rule is applied piecemeal from the accuracy sources above.

# Implications

- `work/spec.md`: no change (all decisions clarifying; Accuracy's should-traceability already covers decision 5's condition).
- `work/plan.md`: no follow-up tasks identified beyond ones already recorded in the mapper's reports (e.g. the residual annotation-side kind-mismatch items flagged in M7).
- CUE constraints: no change.
- Existing artifacts: `work/reconstructions/map.argdown` already reflects all decisions in its comments and edges; this RFC is the traceable record. RFC 0001 remains accepted with item 4 superseded by this RFC.
- Alignment: the 36/37 traceability result is the expected outcome of decision 5; reviewers should not treat the synthesized node as a defect.

# Decision

**Accepted** — the decisions were taken by the project-manager and content agents under existing spec authority (no spec change involved), and the spec's Documentation section requires them to be recorded in an RFC. All five decisions above stand as recorded; RFC 0001 item 4 is superseded.
