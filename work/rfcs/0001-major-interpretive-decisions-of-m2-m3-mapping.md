---
title: "RFC 0001: Major interpretive decisions of M2-M3 mapping"
status: accepted
owner: governance-steward
---

# Context

The spec's Documentation section requires major interpretive decisions to be documented in RFCs. Milestones M2 (mapping sketch) and M3 (reconciliation) produced such decisions, recorded until now only in the mapper's delegation report and as comments in `work/reconstructions/map.argdown`. Traceable decisions go to an RFC (invariants §5). This RFC records them in one place.

# Proposal

No spec change. This RFC documents (as **clarifying** decisions — they fix the reading among plausible alternatives without altering goals, targets or standards) the following decisions taken by the mapper in M2–M3:

1. **Central claims identified.** `[Ban-the-Box Mandate]` — the debate's central pole: should ban-the-box laws *mandate* removing conviction questions from initial applications and delaying criminal-history inquiries. `[Remove the Box]` — an intermediate claim that separates the box question (should conviction questions be removed?) from the instrument question (by mandate or by voluntary choice?). Both are stated in no single article verbatim, so both carry no `annotation_ids`.

2. **Sondik's subjective-criteria objection targets the individualized-assessment model**, not box removal per se: `<Subjective Criteria Liability>` attacks the exemplar argument `<Fair Chance Exemplar>` (the mandated assessment model), while Sondik's liability and burden arguments attack box removal itself.

3. **Holden's dual stance is modelled as one argument, `<Voluntary Not Mandated>`, with a double edge**: it attacks the mandate (`<- [Ban-the-Box Mandate]`) while hypothetically supporting box removal (`<+ [Remove the Box]>`) — its conclusion (spread by employer choice) contradicts the mandate while entailing removal itself. Reconciled in M3; grounded in `A-voluntary-choice`.

4. **Comment-side arguments kept distinct from article-side nodes.** The comment-only "recidivism rates justify screening" argument and the "statistical discrimination" argument are not merged into article nodes: only Stoll's `<Statistical Discrimination Harm>` ("the ban backfires") is on the map; the con camp's "rates justify screening" (HGNY, Shar) arises in comments and stays off the map for now. Comment-only labels from the synopsis are deliberately absent in the M2 sketch (articles-only coverage target).

5. **Scope extensions (housing, benefits, voting) treated as digression and out of the map.** Polk's housing extension appears only inside the `[Ban-the-Box Mandate]` claim wording and `<Fair Chance Exemplar>`; Nunn's benefits/voting vision ([Beyond the Box]) is agenda-widening digression.

6. **Anecdotes folded into gists, no separate nodes.** SF outreach evidence and Holden's Koch example are illustrations inside the gist text, not standalone arguments (per spec §Scale of Annotations / aggregation norms).

7. **Sondik's small-firm sentence kept as a separate node `<Small Firm Staffing Burden>`** — not collapsed into Duggan's `<Small Business Burden>`: different reasons (administrative load from lacking HR staff vs. wasted self-screening effort of owner-operators). The spec tie-break "when in doubt, don't collapse" governs. Note: this node has **no annotation span yet** — flagged to the project-manager for follow-up.

8. **Relation reconciliation: `<No Sky Falling>` supports `[Remove the Box]`** rather than attacking `<Reputation Risk>`. Its no-crime-wave evidence rebuts safety concerns against box removal generally, not Duggan's specific reputation-risk argument. This was a resolved `!hypothesised` flag in M3.

# Method basis

- **Follows** `method/profiles/exegetic.md:31–39` and `method/templates/plan-exegetic.md:78`: the documentation section requires recording in RFCs the initial identification and revision of central claims and every choice among competing plausible readings of a central argument, with textual evidence — exactly the decisions listed above (dense RFC documentation at milestone M3).
- **Departs from** — none. Two decisions rely on project-specific tie-breaks rather than method guidance: node clustering ("when in doubt, don't collapse") and the relation reconciliation. The method guidelines prescribe *that* decisions be documented (invariants §5, `method/profiles/exegetic.md:88` — accuracy departures flagged and documented) but are **silent** on which clustering/relation rule to apply; the project applies its own spec tie-break.

# Implications

- `work/spec.md`: no change (decisions are clarifying; no goal, target or standard altered).
- `work/plan.md`: project-manager should add a follow-up task — obtain an annotation span for `<Small Firm Staffing Burden>` (Sondik, article-6).
- CUE constraints: no change.
- Artifacts: no change needed; the map comments and mapper reports already reflect these decisions. This RFC is the traceable record.

# Decision

**Accepted** — the spec's Documentation section requires these decisions to be recorded in RFCs; they are clarifying, so no principal approval is needed (per spec, `approve_breaking_changes: false` and non-breaking route). All eight decisions above stand as recorded; the map's current structure is the project reading.
