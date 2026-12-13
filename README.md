<div align="center">

<img src="docs/assets/logo.png" alt="Argunauts logo" width="120"/>

# Argunauts: Should a Jail Record Be an Employer's First Impression? (NYT Room for Debate, 2016) — Systematic CAA

[![ci](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/actions/workflows/ci.yml/badge.svg)](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/actions/workflows/ci.yml)
[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![Open in GitHub Codespaces](https://img.shields.io/badge/open%20in-Codespaces-24292f?logo=github)](https://codespaces.new/ggbetz/caa-roomfordebate-jailrecord-employer)
[![Built with argunauts-starter](https://img.shields.io/badge/built%20with-argunauts--starter-6f42c1)](https://github.com/debatelab/argunauts-starter)
[![View in argunauts-atlas](https://img.shields.io/badge/view_in-argunauts--atlas-3e8eaf)](https://debatelab.github.io/argunauts-atlas/caa/ggbetz-caa-roomfordebate-jailrecord-employer-showcase-2/)

</div>

## About this repository

A systematic comprehensive argumentation analysis (CAA) of **"Should a Jail Record Be an Employer's First Impression?"**, a *New York Times* [Room for Debate](https://www.nytimes.com/roomfordebate/2016/04/13/should-a-jail-record-be-an-employers-first-impression) exchange of 13 April 2016 on "ban the box" laws, including the reader comments. Built with the [argunauts-starter template](https://github.com/debatelab/argunauts-starter).

> [!TIP]
> **Why this corpus.** The debate is part of the source data of the [Argument Reasoning Comprehension (ARC) project](https://github.com/habernal/argument-reasoning-comprehension-task) ([Habernal et al. 2018](https://aclanthology.org/N18-1175/)), which reconstructs implicit warrants of arguments in news comments. Two comments analysed here ([18199552](corpus/comments-5-holden.md), [18200299](corpus/comments-2-duggan.md)) supply items of its SemEval 2018 test set.

<details>
<summary><b>The debate.</b> "Ban the box" laws prevent employers and others from asking on applications whether someone has been convicted of a crime. The corpus is six articles (about 2,200 words) and 101 reader comments in 57 threads (about 9,300 words).</summary>

| Article | Author | Position | Comments |
|---|---|---|---|
| [San Francisco Gives All a Fair Chance at Jobs, Housing](corpus/article-1-polk.md) | Zoë Polk, San Francisco Human Rights Commission | Defends the city's Fair Chance Ordinance, which covers both housing and employment | [17](corpus/comments-1-polk.md) |
| [Ban the Box Ignores Employers' Legitimate Concerns](corpus/article-2-duggan.md) | Juanita Duggan, National Federation of Independent Business | Against: small businesses lose time and income if they learn of a record only late in the hiring process | [1](corpus/comments-2-duggan.md) |
| [Ban the Box Keeps Families and Communities Together](corpus/article-3-nunn.md) | Dorsey Nunn, All of Us or None; Legal Services for Prisoners with Children | For: people with a record should get a fair chance at jobs, and at housing, education and benefits too | [69](corpus/comments-3-nunn.md) |
| [Ban the Box Could Unintentionally Hurt Job Seekers](corpus/article-4-stoll.md) | Michael A. Stoll, University of California, Los Angeles | Against a full ban: employers who don't know an applicant's record may reject those they suspect of having one | [7](corpus/comments-4-stoll.md) |
| [Employers Should Decide on Their Own to Ban the Box](corpus/article-5-holden.md) | Mark Holden, Koch Industries | For banning the box voluntarily, against a government mandate | [7](corpus/comments-5-holden.md) |
| [Ban the Box Leaves Employers Liable for Negligent-Hiring Lawsuits](corpus/article-6-sondik.md) | Kenneth I. Sondik, lawyer | Against: burdensome, and ineffective as long as employers face negligent-hiring lawsuits | none |

The texts come from the [Room for Debate data](https://github.com/habernal/argument-reasoning-comprehension-task/tree/master/roomfordebate) published by the ARC project, downloaded on 13 December 2026. Their wording is unchanged. Each article file adds the debate question and description before the text and the source after it; the articles' pull quotes are left out. Comments are grouped by article and thread and keep their IDs. Replies are linked only to the top-level comment of their thread, as in the data.

</details>

<details>
<summary><b>Setup.</b> The <i>systematic</i> profile, tailored in onboarding: every mapped argument from the articles is reconstructed, formalization is optional, and passages that give essentially the same argument share one map node.</summary>

The spec is [`work/spec.md`](work/spec.md); decisions and the principal's answers are recorded in the [project charter](work/rfcs/0000-project-charter.md). The articles are analysed first, then the comments. Changes from the profile defaults:

```diff
 *Formalization coverage* (front matter `formalize`, typed in `method/schemas/spec.cue`)
-`selected`: which arguments are formalized follows the scale and exactness requirements below; formalization checks apply to every argument that carries formulas and skip the others. (`all` would require every reconstructed argument to be fully formalized.)
+`selected`: Formalization is optional for every argument. It is used where it clarifies: where validity is doubtful or disputed, where the inference has several steps, or where quantifiers, modality or scope are ambiguous. Formalization checks apply to every argument that carries formulas and skip the others. (`all` would require every reconstructed argument to be fully formalized.)

 *Scope of Annotations*
+- The "Debate" and "Source" parts of article files are context: they are covered with sections only.

 *Scope of Logical Reconstructions*
-- Main arguments in argument map are logically reconstructed.
-- Auxiliary arguments in map that are judged to be of minor relevance do not have to be reconstructed in standard form.
+- Every mapped argument that is annotated in at least one article shall be reconstructed.
+- Arguments found only in comments shall be reconstructed if they add a significant new consideration or objection.
+- Auxiliary arguments in the map that are judged to be of minor relevance do not have to be reconstructed in standard form.

 *Scale of Annotations*
-- Annotated argumentative sections shall usually cover extended passages (e.g. several paragraphs).
-- Multi-sentence passages that develop a line of reasoning may be annotated as a single argument span, rather than being split into separate claims or subarguments.
-- Support and attack between spans are annotated at the granularity of the map.
+- Repetitions, paraphrases and mentions of essentially the same argument are one map node, within and across files; the same holds for claims.
+- Two passages present the same argument if they share the conclusion and core reasons, so that one reconstruction fits both.
+- Each passage that gives the argument's reasons gets its own annotation, carrying that node's label.
+- A passage that merely refers to an argument without giving a reason is not annotated as an argument.

 *Scale of Logical Reconstruction*
-- Fine-scale analysis is required for select key arguments, with intermediate conclusions where appropriate, and consistent formalizations.
-- More coarse-scale analysis without intermediate conclusions and formalizations is permitted for other reconstructed arguments.
+- Fine-scale analysis is required for select key arguments, with intermediate conclusions where appropriate.
+- More coarse-scale analysis without intermediate conclusions is permitted for other reconstructed arguments.
+- No formalization is required at any scale.

 *Exactness of Logical Reconstructions*
-- High precision analyses for select key arguments are required, with careful formalizations and precisely worded gists, premises, and conclusions.
-- Less precise reconstructions of other arguments are acceptable.
+- Careful premises, conclusions and gists are required for all reconstructed arguments.
+- Formalizations are not required, but must be precise where given.
```

</details>

<details>
<summary><b>Results.</b> Complete run: all checks pass and all milestones are closed. The map sets two opposite central claims against each other, with 30 arguments, all reconstructed, 4 of them formalized. 49 minutes with GLM-5.3-Flash.</summary>

- **Central claims.** `[Mandated Removal]`: employers should be legally barred from asking about convictions on initial applications. `[Voluntary Asking]`: employers may ask up front, without any legal ban. The choice is recorded in [RFC 0002](work/rfcs/0002-identification-of-central-claims-and-key-interpretive-choices.md).
- **Size.** The [map](work/reconstructions/map.argdown) has 30 arguments and 38 claims, with 58 supports and 12 attacks. All arguments are [reconstructed](work/reconstructions/arguments/). Formalization was optional, so validity is checked with Z3 for only 4 of them.
- **Connections.** Almost everything is connected. Two small parts stand apart, which the agents justify in [RFC 0003](work/rfcs/0003-documented-deviation-from-spec-goal-2-argument-map-has-3-connected-components-m7-consolidation.md): Nunn's point that no crime waves followed, and a commenter's call to tackle racism and crime together.
- **Coverage.** All six articles and 44 of the 101 comments have annotated passages. The agents amended the spec so that mere reactions and repetitions can be left out of the map ([RFC 0001](work/rfcs/0001-clarify-map-scope-selectivity-for-comment-material.md)).
- **Run.** One unattended run (62 agent sessions) with GLM-5.3-Flash, mostly at low effort, and additional screens by a decision model; logs in [`runs/`](runs/). The analysis is published as the agents left it.

</details>

<details>
<summary><b>Discussion.</b> The map gives a clear picture of the debate: two opposite central claims, and a well-chosen point where the two sides meet. The limitations lie mostly in the details: some misread comments, missing arguments and merged passages. A comparison with two ARC items shows what full reconstruction adds to single warrants, and what it misses.</summary>

**What worked well**

- **Two clear sides.** Polk and Nunn support `[Mandated Removal]`; Duggan, Sondik and Holden's case for voluntariness support `[Voluntary Asking]`. This is not trivial, since Holden, too, wants the box to go, only not by law.
- **A hinge between them.** `[Debt-Paid Claim]` says that once a sentence is served, further exclusion is undeserved punishment. It gathers three separate arguments: the served sentence, the analogy with bankruptcy and car accidents, and testimony from those affected. It supports the case for a mandate and attacks the opposing view that offenders have forfeited equal treatment. Much of the debate turns on this point, and the map shows it.
- **Real exchanges.** The map captures how arguments answer each other, across articles and comments: whether incarceration rates reflect crime or biased enforcement, whether a conviction says anything about risk on the job, and whether removing the question helps at all if employers run background checks anyway.
- **Mostly faithful arguments.** Read against the corpus, 28 of the 30 arguments are clearly made by someone in the debate, and 27 have a conclusion that matches the text.

**Limitations**

- **Misreadings.** sdavidc9's comment is cited as support for removing the box, while its case for the box is missing. `<Employment-Barrier Argument>` takes Holden's remark about government-imposed restrictions to be about the box.
- **Missing arguments and replies.** Among others, Polk's main example, San Francisco's Fair Chance Ordinance, survives only as a premise. Holden's case for considering the whole person, Sondik's point that subjective criteria create new liability, and Abby's correction that employers may still ask later are not mapped.
- **Merged passages.** Passages that give the same argument should share a node. In 7 of the 18 arguments that draw on several texts, at least one passage argues something else.
- **Holden's double position.** Two of Holden's reasons for removing the box count in favour of a mandate, and nothing in the map shows that Holden draws a different conclusion from them.
- **An undeclared relation.** The two central claims are described as contradictory, but the relation is not declared, although all checks pass. One line would repair this.
- **Screens without effect.** The reviewing agent kept 2 of 24 flags in the first review and none of 25 in the closing one. The edits that followed changed only comments. The screen for logical relations flagged 14 of 16 relations, too many to be informative.

**Compared with a first run.** An earlier run without screens ([`showcase-1`](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/tree/showcase-1)) connected its central claims awkwardly, so that Polk's arguments counted against the kind of law Polk defends; this run resolves that, though not because of the screens. Details, criteria and all ratings, drafted by Claude and not blind, are in the [comparison](docs/comparison/results.md).

**Comparison with ARC**

An ARC item gives a reason and a claim, and asks which of two opposed warrants connects them. Two items of the SemEval 2018 test set come from comments analysed here. The table shows the first run, which reconstructs an argument from each of them.

| | [18200299](corpus/comments-2-duggan.md) (sdavidc9) | [18199552](corpus/comments-5-holden.md) (sloreader) |
|---|---|---|
| ARC claim | Jail record should be an employer's first impression | Jail record should not be an employer's first impression |
| ARC reason (paraphrase by annotators) | Those who committed crimes should have that seen when competing for jobs with those who did not | Too many people would prefer to push individuals with a criminal record over the edge instead of helping them |
| ARC warrant: correct | one punishment is not enough | sometimes people are forced to commit a crime |
| ARC warrant: incorrect | one punishment is enough | nobody forced someone to commit a crime |
| Argument in the first run | [`<Job Scarcity Allocation>`](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/blob/showcase-1/work/reconstructions/arguments/job-scarcity-allocation.argdown) | [`<Debt Paid Second Chance>`](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/blob/showcase-1/work/reconstructions/arguments/debt-paid-second-chance.argdown), shared with other commenters |
| Its implicit premises, in short | A better shot for the unconvicted shifts the burden of scarcity to the convicted; a practice that does this is justified while jobs are scarce | A served sentence completes the punishment; further exclusion is a second punishment; a second chance is then owed |

- **Different implicit premises.** Neither ARC warrant appears in the reconstructions, whose premises stay closer to the comments: sdavidc9 argues from scarcity, not punishment, and sloreader from a debt already paid, not from crimes committed under pressure.
- **Incorrect warrants resemble opposing positions.** "One punishment is enough" is close to `<Debt Paid Second Chance>`, and "nobody forced someone to commit a crime" to the premise `[Chosen Status]` of `<Dont Do the Crime>`. On the map, these two arguments conflict. What serves as the wrong answer in an ARC item is a position that others hold in the debate.
- **The present run does worse on one item.** It maps sloreader to the similar claim `[Debt-Paid Claim]`, but misses the argument from scarcity altogether.
- **Both leave things out.** sdavidc9 weighs two sides, but ARC and the first run both keep only the case for the box. sloreader's point that exclusion "only makes things worse in the long run" is marked as a premise in ARC's data and missing from the reconstruction.

Two items illustrate the relation but prove nothing general, and the resemblances are our interpretation. The aims differ, too: ARC looks for one warrant that decides between two options, a CAA for premises that make the whole argument valid.

</details>

[![Argument map of the debate](docs/assets/argument-map.png)](docs/assets/argument-map.png)

*Argument map rendered from [`work/reconstructions/main.argdown`](work/reconstructions/main.argdown). Filled nodes are arguments, white nodes claims; green arrows are supports, red arrows attacks.*

**Licence note.** The articles and reader comments in `corpus/` were published by *The New York Times*. They are not covered by this repository's AGPL-3.0 licence; the rights remain with their holders.

---

A team of AI agents that analyses the argumentation in your texts. You put source texts in `corpus/`; the agents produce, in `work/`:

1. **Annotations**: the texts divided into sections, arguments and claims, with the supports and attacks between them.
2. **An argument map** in [Argdown](https://argdown.org): which arguments there are and how they support or attack each other.
3. **Reconstructions**: each argument as premises and conclusion, formalized and checked for validity with Z3.

All three are cross-linked with each other and with the text. The method is *comprehensive argumentation analysis* (CAA). The [system overview](docs/overview.md) shows the parts in figures. Finished analyses are on the [Argunauts Atlas](https://debatelab.github.io/argunauts-atlas/).


## Quickstart

> [!TIP]
> **Setting up with an AI coding agent?** Point it to [docs/setup.md](https://raw.githubusercontent.com/debatelab/argunauts-starter/main/docs/setup.md).

### 1. Create your repository

*Use this template → Create a new repository* on GitHub, or:

```sh
gh repo create <name> --template debatelab/argunauts-starter --private --clone
cd <name>
```

### 2. Add your API key

```sh
cp .env.example .env
```

Write your key into `OPENROUTER_API_KEY` in `.env` ([OpenRouter](https://openrouter.ai), the default provider). Never commit `.env`.

Another provider: declare it in `models.yaml`, or in `models.local.yaml` (gitignored) to leave the committed file unchanged, and put its key in `.env` ([environment.md](docs/environment.md#models)).

### 3. Open the environment

Choose one. All three install the same tools ([environment.md](docs/environment.md)).

| Environment | You need | Open |
|---|---|---|
| GitHub Codespaces | a GitHub account | *Code → Codespaces → Create codespace*; do step 2 in its terminal |
| Devcontainer | Docker, VS Code | *Reopen in Container* |
| Devbox | [Devbox](https://www.jetify.com/devbox) | nothing extra |

Then, in a terminal at the repository root:

```sh
devbox shell
just env-doctor
```

The first `devbox shell` installs everything and takes a few minutes. `env-doctor` must report no errors; if it says `node_modules missing`, run `just env-setup` and check again.

`devbox shell` reads `.env` only when it starts. After changing `.env`, leave the shell (`exit`) and start it again.

### 4. Add your texts

1. Delete the sample texts: `rm corpus/varnholt-*.md`. Every `*.md` file in `corpus/` is analysed.
2. Add one Markdown file per document, `corpus/<name>.md`: the exact source text, one paragraph per line, a blank line between paragraphs, `#` headings for title and sections.
3. Normalize and check:

   ```sh
   just corpus-fix
   just corpus-lint
   just corpus-stats
   ```

Don't change the corpus after the analysis has started: annotations point into it.

### 5. Optional: tailor the spec

The shipped spec runs the *systematic* profile. To change it, see [Tailoring the spec](#tailoring-the-spec). Check with `just spec-validate`.

### 6. Run the analysis

In the devbox shell:

```sh
opencode run --agent project-manager "Run the comprehensive argumentation analysis of the corpus without asking the user."
```

A session can end before the analysis is complete. Run the same command again: the project-manager picks up from `work/plan.md`.

To keep going until the analysis is complete (at most 20 sessions in a [ralph loop](https://ghuntley.com/loop/)):

```sh
for i in $(seq 20); do
  opencode run --agent project-manager "Run the comprehensive argumentation analysis of the corpus without asking the user."
  just all-validate && ! grep -qE '^- \[[ ~]\] \*\*[MR][0-9]' work/plan.md && break
done
opencode service stop
```

The loop stops when `all-validate` passes and `work/plan.md` has no open milestone. `opencode service stop` ends opencode's background service.

### 7. Check the results

```sh
just all-validate
just all-stats
```

The analysis is complete when `all-validate` passes and `work/plan.md` has no open milestone (`- [ ]` or `- [~]`).

| Path | Contents |
|---|---|
| `work/plan.md` | Plan and milestones |
| `work/annotations/` | Annotated texts |
| `work/reconstructions/map.argdown` | Argument map |
| `work/reconstructions/arguments/` | Reconstructions and formalizations |
| `work/LESSONS_LEARNED.md` | Problems the agents ran into |

## The agents

| Agent | Does |
|---|---|
| project-manager | Plans the run and delegates; never edits artifacts |
| annotator | Synopsis and annotations |
| mapper | Argument map |
| reconstructor | Reconstructions and formalizations |
| review-lead | Runs the checks and reviews quality |
| governance-steward | Spec, project constraints, RFCs |
| research-assistant | Looks things up in the method, docs and on the web |
| onboarding | Tailors the spec with you (optional) |

Each agent may read and write only its own files and run only its own [recipes](docs/recipes.md). The rules all agents follow are in [invariants.md](method/guidelines/invariants.md).

## Tailoring the spec

`work/spec.md` describes the analysis to produce: scope, depth, rationality standard. It ships complete (the *systematic* profile), so you can skip this step. To change it, switch to the **onboarding** agent in opencode (Shift+Tab) before the analysis starts. It interviews you, writes the spec and records your answers in `work/rfcs/0000-project-charter.md`. Later changes go through the governance-steward as RFCs.

By default the governance-steward records breaking spec changes as RFCs in `work/rfcs/` and goes on without asking you. To approve them before they apply, set `approve_breaking_changes: true` in the front matter of `work/spec.md`; an unattended run then waits for you at each one.

## Repository

| Path | Contents |
|---|---|
| `corpus/` | Your source texts |
| `work/` | The analysis: spec, plan, annotations, reconstructions |
| `models.yaml` | LLM providers and models ([environment.md](docs/environment.md#models)) |
| `method/` | Guidelines, schemas, templates and a worked example ([index](method/index.md)) |
| `harness/` | The machinery: agent definitions (`agents/`) and skills (`skills/`), independent of the agent framework; the checks behind the recipes (`toolkit/`, [README](harness/toolkit/README.md)); the generator of the opencode config (`adapters/`, [adapters.md](docs/adapters.md)) |
| `justfile` | The [recipes](docs/recipes.md) |
| `docs/` | [System overview](docs/overview.md), environment, recipes, adapters, [contributing](docs/contributing.md), design RFCs |

## License

[GNU Affero General Public License v3.0](LICENSE)
