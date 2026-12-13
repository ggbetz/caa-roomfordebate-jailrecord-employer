---
title: "RFC 0004: R2 restructure: Concealment Incentive re-aimed to regime attribution, flipped to support of Remove the Box"
status: accepted
owner: governance-steward
---

# Context

Minor finding #1 of the M8 close-out review (`work/tmp/critic-pass.md`): the
reconstruction of `<Concealment Incentive>` attributed concealment to **box
removal**, while the cited sources attribute the concealment incentive to the
**punitive disclosure regime** (early disclosure is punished; applicants
respond by hiding their records). Reconstructor analysis (session
ses_d90a611d7ffep1Or721JetA7Zk) showed the attribution is load-bearing: it
grounds `[Ban Induces Concealment]` and the attack edge on
`[Remove the Box]`. Fixing the reading therefore changes the argument's
dialectical side — a major revision, not an editorial patch. The
project-manager accepted the finding and opened restructure round R2
(2026-12-13).

# Proposal

`<Concealment Incentive>` is re-aimed to the regime-attribution reading, and
consequently **flips dialectical side**: it no longer attacks
`[Remove the Box]` but supports it. New structure:

1. Early disclosure is punished (Chowes, `corpus/comments-1-polk.md:113-115`).
2. Applicants respond by concealing (Chowes).
3. `[Concealment Requires a Lie]` — concealment is only possible as a lie,
   and the liar may not be hired because he lied (hankfromthebank,
   `corpus/comments-3-nunn.md:575`; annotation span `C-hank-concealment`, now
   labelled).
4. Implicit practical bridging premise.
5. `[Disclosure Regime Induces Concealment]`: the punitive disclosure regime
   induces concealment and lying instead of surfacing honest records —
   supports `[Remove the Box]`.

Retired labels: `[Ban Induces Concealment]`, `[No Asking No Disclosure]`.
`<Post-Offer Rescission Incentive>` is re-characterized as an **allied
application/post-offer sibling variant** of the same concern (its stale
grounding block declaring `[Regime Induces Concealment] -> [No Asking No
Disclosure]` was removed).

**Rationale for the pro-removal reading** over the project-manager's
alternative ("removal alone doesn't deliver honest records"): both source
voices are objections to the box, so the regime reading supports removal; the
alternative reading would strain both spans.

Classification: **clarifying** (invariants §4) — a correctness fix that brings
the map and reconstruction in line with what the cited sources support; it
alters no goals, targets or standards of the spec. It does revise earlier
artifact content in place (see Implications), and supersedes one statement of
RFC 0002 (below).

# Method basis

- **Follows** `method/guidelines/framework_of_reference/Section-IV_D_ACCURACY.md:15` (with `Section-III_STANDARD_OF_RATIONALITY.md:43`): premises and conclusions must correspond to what can reasonably be attributed to the corpus authors under charitable interpretation — the regime-attribution reading is what the cited spans (Chowes, hankfromthebank) actually support; the box-removal attribution was not.
- **Follows** `method/guidelines/argdown-reconstruction.md:146-158` ([RECON-GROUNDING-RELATIONS]) and `method/guidelines/argdown-mapping.md:189`: a map edge is grounded when its relation follows from the logical relations declared in the reconstruction; since the reconstruction's logical relations change (support instead of attack), the edge must change with them.
- **Follows** `method/guidelines/invariants.md:141-161` (§4): a change that fixes artifacts to match the sources without altering spec goals/targets is clarifying and needs no principal approval; `method/guidelines/argdown-core.md:101` and `method/guidelines/annotation.md:104` (ID stability — retired labels are not reused for different items) were respected in the label retirement.

# Implications

## Map changes (mapper, session ses_d90a091fdffeG5AEXRxRCrGqAP)

- Attack edge `<Concealment Incentive> -> [Remove the Box]` **flipped to support**.
- Attack edge `<Post-Offer Rescission Incentive> -> <Concealment Incentive>` **deleted** (allied variants; no declared relation).
- Gist of `<Concealment Incentive>` replaced to fit the new premise-conclusion structure.
- New claim node `[Disclosure Regime Induces Concealment]`.

## Related minor fixes in the same session

- `[Discriminatory Records]` unified on the general text across
  `systemic-discriminatory-enforcement.argdown` and `racist-criminal-justice.argdown`
  (corpus basis is national: Polk "Like many U.S. cities…"); the instantiation
  work moved to implicit bridging premise (3) `[Discriminatory Product]`.
- `statistical-discrimination-harm` (6) weakened back to "may backfire"
  (`corpus/article-4-stoll.md:19`).
- 30 stale "M4 pilot excludes formalization" header notes replaced with
  `formalize: selected` justifications.
- Claim-span cross-linking completed (3 claim spans now linked:
  `[Chosen Status]` ×2, `[Higher Offending Rate]`).

## Supersedes RFC 0002

RFC 0002 §2 (Edge reconciliations), first bullet, recorded the edge
"`<Post-Offer Rescission Incentive>` attacks `<Concealment Incentive>` (not
the reverse)". R2 deletes that edge altogether: the two nodes are allied
variants with no declared relation. RFC 0002 remains accepted with that
bullet superseded by this RFC. No other RFC 0002 statement is affected (the
§1 folds are untouched by R2).

## Other artifacts

- `work/spec.md`: no change (clarifying fix under existing spec authority; Accuracy's should-traceability governs the re-aimed reading).
- `work/plan.md`: R2 is closed by this RFC; no further follow-up tasks identified.
- CUE constraints: no change.
- Alignment state after R2: `just all-validate` 13/13 green (PM run, 2026-12-13); alignment-stats: arguments 37/38, claims 3/38 (exactly the spans-bearing claims), spans 81/82.

# Decision

**Accepted** (2026-12-13). The project-manager accepted the M8 finding and
opened R2; the restructure was carried out by the reconstructor and mapper
under existing spec authority. This RFC is the traceable record. RFC 0002 §2
bullet 1 is superseded as stated above.
