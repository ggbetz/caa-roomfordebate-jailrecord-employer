# Comparing two runs: without and with screens

Criteria for comparing the first analysis (release `showcase-1`) with a rerun in which the decision-model screens are available (`showcase-2`). Written on 13 December 2026, after the first run was reviewed and before the rerun.

## What differs

| | First run | Rerun |
|---|---|---|
| Screens | Enabled in the spec, but the decision server was unreachable; nothing was screened, and the agents switched the screens off ([RFC 0003](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/blob/showcase-1/work/rfcs/0003-disable-decision-server-screening-screening-enabled-false.md)) | Enabled, server running |

Everything else stays the same: corpus, spec and charter as onboarding left them (commit `9adf254`), template 0.3.1, GLM-5.3-Flash at low effort (review-lead: medium), and the prompt. The rerun starts from an empty `work/`. Agents can't read this folder, the README or the run logs.

Not controlled: the models sample at temperature 1.0, and Hugging Face chooses the provider for each request.

## What one rerun can show

With one run each, a difference may be chance. It counts as an effect of the screens only if it can be traced: a screen flagged the item, and the agents changed it because of the flag. All other differences are reported as differences between two runs.

## Expectations

Screens judge three things: whether a formula says what its statement says, whether a declared logical relation holds, and whether a map edge gives the reason it claims to give. So we expect:

1. Fewer wrong or unfounded relations, if screens help at all.
2. No effect on misread passages, invented arguments or missing replies. Screens don't compare the analysis with the corpus.
3. No effect on the shared-claim problem. Screens look at one relation at a time, and that link is correct; its counterpart is missing.
4. More sessions and tokens.

## Criteria

### 1. Screens

From the run logs, reports and RFCs: whether screens ran, how many items were screened, flagged and skipped, how many flags the review-lead kept, and what was changed as a result. Each change is rated as better, neutral or worse.

If the server fails again or the agents switch screens off, that is reported, and the rerun counts as a second run without screens.

Afterwards, the screens are also run on a copy of the first analysis, to see which of its known errors they flag.

### 2. Size and checks

From `just all-validate`, `just all-stats` and the run logs: check results, arguments, claims, relations, reconstructed and formalized arguments, annotated spans, corpus coverage, sessions, tokens and time. These describe the analyses. More is not better.

### 3. Structure

From [`map-structure.mjs`](map-structure.mjs), with the central claims of each map named explicitly:

- **Shared claim.** Is the claim that the box should go linked to both camps, or only to one?
- **Authors on the right side.** For each article, does the net effect of its arguments on the legal mandate match the author's position? Polk and Nunn are for it; Duggan, Stoll, Holden and Sondik are against it.
- **Challenged arguments and fragments.** Reported without judgment: few links between arguments may reflect the debate.

If a map has no claim for the mandate or for removing the box, the nearest claims are used and named.

### 4. Fidelity to the corpus

Every argument of both maps is read against its passages and rated on four questions. The first analysis is rated again with the same questions, not taken from the earlier review.

| Question | Ratings |
|---|---|
| Does someone in the corpus make this argument? | yes / partly / no |
| Do the conclusion and its direction match the passage? | yes / no |
| Do the premises yield the conclusion? | yes / gap / no |
| If it merges several passages, do they give the same argument? | yes / no / single passage |

In addition, for every article, and for every comment thread with a reply: which arguments and which explicit replies are missing from the map?

### 5. Known errors of the first run

Does the rerun avoid these? They were found in the first run only, so this list favours the rerun. It is reported separately and does not count towards criterion 4.

- An argument ascribed to Stoll that nobody makes
- robin's "Ban the box often gives false hope" read as an argument for removing the box
- Stoll's finding read as showing that the box, not the ban, is unnecessary
- Abby's correction that employers may still ask later is missing
- James's answer to Ryan Bingham merged into the argument it answers
- Gaps in validity in the arguments on negligent hiring, San Francisco as an example, and the absence of harm ("no sky falling")

## First run: figures

| | |
|---|---|
| Checks passed | 13 of 13 |
| Arguments, claims | 38, 38 |
| Supports, attacks | 68, 20 (4 of them contradictions) |
| Reconstructed, formalized | 37, 2 |
| Argument spans, claim spans | 77, 5 |
| Corpus coverage | 0.45 |
| Sessions | 85, in two unattended runs of about an hour together |
| Tokens | 2.8 M input, 47.6 M cached input, 0.3 M output, 0.4 M reasoning |
| Screened items | 0 |
| Shared claim linked to | the case against the mandate only |
| Polk's arguments, by effect on the mandate | 5 against, 0 for |
| Nunn's arguments, by effect on the mandate | 2 against, 1 for |
| Arguments never challenged | 29 of 38 |
| Fragments without the central claims | 27, of which 21 single arguments |

## Who rates

The ratings are drafted by Claude (Opus 5.5), which also reviewed the first run and wrote these criteria. They are not blind: the rater knows which run is which. The table of ratings is published, so that each can be checked.

## Changes after the rerun

- `map-structure.mjs` now treats a contradiction between two central claims as an attack in both directions. The rerun's map, with its two opposite central claims, made this necessary. It leaves all figures of the first run unchanged.

## Scripts

Run from the repository root; both read the analysis in the working tree.

```sh
devbox run -- node docs/comparison/map-structure.mjs --mandate "Ban-the-Box Mandate" --shared "Remove the Box"
devbox run -- node docs/comparison/render-map.mjs docs/assets/argument-map.png
```
