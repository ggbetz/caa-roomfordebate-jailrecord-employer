# Comparing two runs: results

Results for the criteria in [criteria.md](criteria.md). First run: release [`showcase-1`](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/tree/showcase-1). Rerun: one unattended run on 13 December 2026, as the agents left it. The ratings are drafted by Claude (Opus 5.5) and are not blind.

## 1. Screens

Screens ran twice in the rerun, in both reviews, and changed nothing of substance.

| | Formulas | Logical relations | Map edges | Flags kept |
|---|---|---|---|---|
| Rerun, first review | 2 of 32 flagged | 14 of 16 | 8 of 40 | 2 of 24, and 1 dismissed flag led to an optional rewording |
| Rerun, closing review | 2 of 32 | 14 of 17 | 9 of 40, 1 skipped | 0 of 25 |
| First analysis, screened afterwards | 0 of 7 | 36 of 38 | 11 of 45 | not reviewed |

- **Effect.** Three edits followed from flags. All three change explanatory comments only: a note on a premise of `<Statistical-Discrimination-Backfire Argument>`, a note on `<Tort-Reform Argument>`, and the comment on a relation of `[Character-Relevance Claim]`. No statement, relation or edge changed. Rated neutral.
- **The relation screen hardly discriminates.** It flags 50 of 54 relations if both analyses are counted once. Among them is the attack of "Ban-the-box mandates should not be adopted" on the claim that they should be adopted.
- **Known errors of the first run.** The screens flag relations or edges of most arguments on the list of known errors, but with nearly every relation flagged this says little. They can't show what is wrong.

## 2. Size and checks

| | First run | Rerun |
|---|---|---|
| Checks passed | 13 of 13 | 13 of 13 |
| Arguments, claims | 38, 38 | 30, 38 |
| Supports, attacks | 68, 20 | 58, 12 |
| Connected components | 1 | 3 |
| Reconstructed, formalized | 37, 2 | 30, 4 |
| Argument spans, claim spans | 77, 5 | 59, 8 |
| Corpus coverage | 0.45 | 0.35 |
| Comments with an annotated passage | 36 of 57, and 17 of 44 replies | 33 of 57, and 11 of 44 replies |
| Sessions | 85 | 62 |
| Time | about an hour | 49 minutes |
| Tokens: input, cached input, output, reasoning | 2.8 M, 47.6 M, 0.3 M, 0.4 M | 2.1 M, 42.0 M, 0.3 M, 0.4 M |

The agents amended the spec in both runs. In the rerun they allowed themselves to leave more comment material out of the map ([RFC 0001](../../work/rfcs/0001-clarify-map-scope-selectivity-for-comment-material.md)), which may explain part of the difference in size.

## 3. Structure

Central claims of the rerun: `[Mandated Removal]` and `[Voluntary Asking]`. It has no claim that the box should go by law or by choice; the nearest is `[Voluntariness Claim]`.

**Central claims.** The main problem of the first run is gone. There, the claim that the box should go was linked only to the case against a mandate, so that Polk's arguments counted against the ordinance Polk defends. The rerun sets a claim for the mandate against a claim for voluntary asking, and the authors' arguments fall on the expected sides, with one exception: two of Holden's reasons for removing the box, shared with commenters, support the mandate that Holden rejects.

**A hinge between the two sides.** In the rerun, `[Debt-Paid Claim]` is supported by three arguments (`<Debt-Paid Argument>`, `<Fresh-Start-Analogy Argument>`, `<Exclusion-Testimony Argument>`). It supports `[No-Post-Sentence-Exclusion Claim]`, and through it the mandate, and attacks `[Desert Objection]` and a premise of `<Forfeiture Argument>` on the other side. Every connection between the two central claims runs through it. In the first run, `[Debt Paid]` has a similar double role, but rests on a single argument that merges eight passages, and the central claims are connected without it.

**An undeclared relation.** The rerun's synopsis calls its two central claims contradictory, and a comment in the map relies on their "contrary relation", but the relation is not declared. The opposition is clear from the wording. In the compiled map, however, what supports `[Voluntary Asking]` has no path to the mandate. All checks pass.

Arguments from the articles, by their effect on the mandate compared with the author's position:

| Article | Position | First run: same side, opposite side | Rerun: same side, opposite side, no path | Rerun with the relation declared in a copy |
|---|---|---|---|---|
| Polk | for | 0, 5 | 1, 0, 0 | 1, 0, 0 |
| Nunn | for | 1, 2 | 1, 0, 1 | 1, 0, 1 |
| Duggan | against | 3, 0 | 0, 0, 2 | 2, 0, 0 |
| Stoll | against | 3, 0 | 2, 0, 1 | 3, 0, 0 |
| Holden | against | 2, 0 | 0, 2, 1 | 1, 2, 0 |
| Sondik | against | 4, 1 | 0, 0, 2 | 2, 0, 0 |
| **Total** | | **13, 8** | **4, 2, 7** | **10, 2, 1** |

Never challenged: 29 of 38 arguments in the first run, 23 of 30 in the rerun. Fragments without the central claims: 27 (21 single arguments) and 18 (13 single arguments).

## 4. Fidelity to the corpus

| | First run | Rerun |
|---|---|---|
| Made by someone in the corpus | 35 of 38 (2 partly, 1 no) | 28 of 30 (2 partly) |
| Conclusion and direction match | 33 of 38 | 27 of 30 |
| Premises suffice | 31 of 37 | 28 of 30 |
| Merged passages give the same argument | 7 of 14 | 11 of 18 |
| No reservation on any question | 21 of 38 (55%) | 19 of 30 (63%) |

The differences are small and may be chance. Where a conclusion doesn't match the claim it is mapped to support or attack, this counts as a gap.

**Missing from the articles**

- *Both runs:* Nunn's answer to the charge of "special privileges"; Holden's point about the collateral consequences of convictions (the rerun uses the passage, but for the box).
- *Rerun only:* Polk's central example, San Francisco's Fair Chance Ordinance, which survives only in one premise; how common records are (Polk); considering the whole person, and the business case (Holden); the liability created by subjective criteria (Sondik).

**Missing replies**

- *Both runs:* Abby's two corrections that employers may still ask later; Vox Damina's question to Stoll about an apparent inconsistency; Mitchell's reply to LittleEiffel that some slates should not be clean; Regan DuCasse's reply to casual observer.
- *First run only:* James's answer to Ryan Bingham is merged into the argument it answers. The rerun maps it as an attack.
- *Rerun only:* Vox's objections to Polk, Michael Cohan's correction that the box asks about convictions, and the exchange between Exnicios and Nancy.

## 5. Known errors of the first run

This list favours the rerun (see [criteria.md](criteria.md)).

| Error | Rerun |
|---|---|
| Argument ascribed to Stoll that nobody makes | avoided |
| robin's "false hope" read as support for removing the box | avoided |
| Stoll's finding read as showing that the box is unnecessary | avoided |
| Abby's correction missing | still missing |
| James's answer merged into the argument it answers | avoided |
| Gap: negligent hiring | still there, in another form |
| Gap: San Francisco as an example | the argument is missing |
| Gap: absence of harm | avoided, but the argument is now unconnected to the mandate |

New in the rerun: sdavidc9's case for the box is missing, while the same comment is cited twice as support for removing it; Holden's remark about government-imposed restrictions is read as being about the box.

## Expectations

1. *Fewer wrong relations, if screens help at all:* no relation or edge was changed because of a flag.
2. *No effect on misreadings, invented arguments or missing replies:* confirmed. The rerun avoids several of these errors, but no flag led to that.
3. *No effect on the shared-claim problem:* confirmed as far as flags go. The rerun largely avoids the problem, through its choice of central claims early in the run, before any screen ran.
4. *More sessions and tokens:* not confirmed. The rerun used fewer.

## Ratings

Passages are in the annotations of each run. "Premises suffice" includes the step to the claim that the argument is mapped to support or attack. "Single" means that the argument rests on one text.

### First run

| Argument | Made by someone? | Conclusion matches? | Premises suffice? | Same argument? | Note |
|---|---|---|---|---|---|
| `<Fair Chance Exemplar>` | yes | yes | **gap** | single | Concludes only that mandates *can* use fair assessment, yet is mapped as support for removing the box |
| `<Fair Chance Ordinance Works>` | yes | yes | **gap** | single | Outreach confirming the law's importance is taken as proof that it works |
| `<Dehumanizing Labels>` | yes | yes | **gap** | single | An intermediate step adds a norm that the premises do not contain |
| `<Record Prevalence>` | yes | yes | yes | single |  |
| `<Racist Criminal Justice>` | yes | yes | yes | single |  |
| `<Systemic Discriminatory Enforcement>` | yes | yes | yes | yes |  |
| `<Poverty and Recidivism>` | yes | yes | yes | yes |  |
| `<Individualized Assessment Works>` | yes | yes | yes | single |  |
| `<Voluntary Not Mandated>` | yes | yes | yes | single |  |
| `<Employer Right to Know Early>` | yes | yes | yes | **no** | Adds Rahul (safe environment) and Exnicios (no competitive advantage) to Duggan's point |
| `<Reputation Risk>` | yes | yes | yes | single |  |
| `<No Sky Falling>` | yes | yes | **gap** | single | Absence of harm is mapped as support for a mandate, without a further reason |
| `<Small Business Burden>` | yes | yes | yes | single |  |
| `<Small Firm Staffing Burden>` | yes | yes | yes | single |  |
| `<Stoll Empirical Finding>` | yes | **no** | **no** | single | Concludes that the box is unnecessary; Stoll's finding speaks against the ban |
| `<Voluntary Adoption Insufficient>` | **no** | **no** | yes | **none** | Nobody in the corpus argues this |
| `<Statistical Discrimination Harm>` | yes | yes | yes | yes |  |
| `<Negligent Hiring Exposure>` | yes | yes | yes | single |  |
| `<Negligent Hiring Liability>` | yes | yes | **gap** | single | Step from "ineffective" to "should not be adopted" is missing |
| `<Subjective Criteria Liability>` | yes | yes | yes | single |  |
| `<Texas Tort Reform>` | yes | yes | yes | single |  |
| `<Stoll Alternatives>` | yes | yes | yes | single |  |
| `<Recidivism Statistics Justify Screening>` | yes | yes | yes | yes |  |
| `<Checks Make Box Redundant>` | yes | yes | yes | yes |  |
| `<Crime Rate Explanation>` | yes | **no** | yes | yes | Adds that the box gives a genuine risk signal about individuals; the comments do not say so |
| `<Debt Paid Second Chance>` | yes | yes | yes | **no** | Bruce Higgins asks for responsibility, not for an end to punishment |
| `<Dont Do the Crime>` | yes | yes | yes | **no** | Merges desert, liberty (AR Clayboy) and character evidence (Me) |
| `<Job-Relatedness Carve-Out>` | yes | yes | yes | **no** | Merges James's reply with the comment by Ryan Bingham that it answers |
| `<Employer Insurance Pool>` | yes | yes | yes | single |  |
| `<Arrest Not Conviction>` | yes | **no** | **not reconstructed** | **no** | Merges Vox's objection to Polk with Linda Robinson's support; not reconstructed |
| `<Post-Offer Rescission Incentive>` | **partly** | **no** | yes | single | robin's doubt about banning the box is turned into support |
| `<Concealment Incentive>` | **partly** | yes | yes | single | Chowes gives advice; the argument is largely the agents' |
| `<Privacy and Data Access>` | yes | yes | yes | **no** | 30047 says the checks make the box pointless, not that they invade privacy |
| `<Bankruptcy Analogy>` | yes | yes | yes | single |  |
| `<Car Accident Analogy>` | yes | yes | yes | yes |  |
| `<Victimless Crime Legalization>` | yes | yes | yes | **no** | David Jonas argues from the profit motive |
| `<Uniform Mandatory vs Voluntary>` | yes | yes | yes | single |  |
| `<Job Scarcity Allocation>` | yes | yes | yes | single |  |

### Rerun

| Argument | Made by someone? | Conclusion matches? | Premises suffice? | Same argument? | Note |
|---|---|---|---|---|---|
| `<Animus-not-Data Argument>` | yes | yes | yes | **no** | Polk's point about discriminatory enforcement is listed as a source but not used |
| `<Recidivism-Barrier Argument>` | yes | **no** | yes | **no** | Concludes that there should be a legal ban; Holden, its main source, rejects one |
| `<Employment-Barrier Argument>` | **partly** | **no** | yes | **no** | Holden's barriers are government-imposed restrictions, not the box; sdavidc9 wants the burden to fall on the convicted |
| `<No-Crime-Waves Argument>` | yes | yes | yes | single |  |
| `<Race-Justice Correction>` | yes | yes | yes | **no** | Linda Robinson's argument is that an arrest is no sign of guilt |
| `<Wasted-Effort Argument>` | yes | yes | yes | single |  |
| `<Legitimate-Risk Argument>` | yes | yes | yes | yes |  |
| `<Checks-Neutral Argument>` | yes | yes | yes | single |  |
| `<Statistical-Discrimination-Backfire Argument>` | yes | yes | yes | yes |  |
| `<Alternative-Remedies Argument>` | yes | **no** | yes | single | Stoll says "not banned entirely"; the conclusion rules out any ban |
| `<Negligent-Hiring-Liability Argument>` | yes | yes | **gap** | yes | The conclusion is written into the last premise |
| `<Tort-Reform Argument>` | yes | yes | yes | single |  |
| `<Voluntariness Argument>` | yes | yes | yes | single |  |
| `<Recidivism-Screening Argument>` | yes | yes | yes | yes |  |
| `<Mootness Argument>` | yes | yes | yes | yes |  |
| `<False-Hope Argument>` | yes | yes | yes | **no** | j argues from privacy |
| `<Lying-Dilemma Argument>` | **partly** | yes | yes | single | Built from one rhetorical question |
| `<No-Exclusion-Mandate Argument>` | yes | yes | yes | **no** | Frea argues for equal rules, potemkin from managers' bias |
| `<Biased-Enforcement Reply>` | yes | yes | yes | **no** | gardener writes about the cruelty of mass incarceration, not about biased rates |
| `<Overbroad-Conviction Reply>` | yes | yes | yes | yes |  |
| `<Liberty-Anti-Paternalism Argument>` | yes | yes | yes | single |  |
| `<Disclosure-Right Argument>` | yes | yes | yes | single |  |
| `<Safety-Disclosure Argument>` | yes | yes | yes | single |  |
| `<Forfeiture Argument>` | yes | yes | yes | yes |  |
| `<Character-Evidence Argument>` | yes | yes | yes | single |  |
| `<Higher-Crime-Rates Argument>` | yes | yes | yes | yes |  |
| `<Debt-Paid Argument>` | yes | yes | **gap** | yes | That a paid debt makes further punishment undeserved is not stated |
| `<Fresh-Start-Analogy Argument>` | yes | yes | yes | yes |  |
| `<Exclusion-Testimony Argument>` | yes | yes | yes | yes |  |
| `<Both-At-Once Argument>` | yes | yes | yes | single |  |
