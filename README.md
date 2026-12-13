<div align="center">

<img src="docs/assets/logo.png" alt="Argunauts logo" width="120"/>

# Argunauts: Should a Jail Record Be an Employer's First Impression? (NYT Room for Debate, 2016) — Systematic CAA

[![ci](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/actions/workflows/ci.yml/badge.svg)](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/actions/workflows/ci.yml)
[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![Open in GitHub Codespaces](https://img.shields.io/badge/open%20in-Codespaces-24292f?logo=github)](https://codespaces.new/ggbetz/caa-roomfordebate-jailrecord-employer)
[![Built with argunauts-starter](https://img.shields.io/badge/built%20with-argunauts--starter-6f42c1)](https://github.com/debatelab/argunauts-starter)
[![View in argunauts-atlas](https://img.shields.io/badge/view_in-argunauts--atlas-3e8eaf)](https://debatelab.github.io/argunauts-atlas/caa/ggbetz-caa-roomfordebate-jailrecord-employer-showcase-1/)

</div>

## About this repository

> [!NOTE]
> A rerun with the decision-model screens is in progress. Results and Discussion below describe the first run, which is no longer in `work/`: see release [`showcase-1`](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/tree/showcase-1).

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
<summary><b>Results.</b> Complete run: all checks pass and all milestones are closed. The map has 38 arguments and 38 claims around two central claims; 37 arguments are reconstructed, 2 of them formalized. A reading against the corpus afterwards still found errors, listed below. About an hour with GLM-5.3-Flash.</summary>

- **Structure.** There are two central claims ([RFC 0001](work/rfcs/0001-major-interpretive-decisions-of-m2-m3-mapping.md)): `[Ban-the-Box Mandate]`, that the law should require employers to drop conviction questions from initial applications, and `[Remove the Box]`, that these questions should go, whether by law or by the employer's choice.
- **Size.** The [map](work/reconstructions/map.argdown) is one connected component with 68 supports and 20 attacks. Of the 38 arguments, 37 are [reconstructed](work/reconstructions/arguments/), including every mapped argument from the articles. Formalization was optional, so validity is checked with Z3 for only 2 arguments.
- **Repeated arguments.** Several passages share one node where they give the same argument: `<Debt Paid Second Chance>`, for example, gathers 8 passages from 3 comment files and is annotated at each of them.
- **Run.** Two unattended runs (85 agent sessions, about an hour) with GLM-5.3-Flash, mostly at low effort; logs in [`runs/`](runs/). The decision server for additional screens was unreachable, so the agents switched the screens off ([RFC 0003](work/rfcs/0003-disable-decision-server-screening-screening-enabled-false.md)). They also added a tie-break to the spec, "when in doubt, do not collapse", which works against the intended merging of repeated arguments.

The analysis is published as the agents left it. Known errors, found by reading it against the corpus:

- **An argument nobody makes.** `<Voluntary Adoption Insufficient>` is the agents' own construction. It is said to rest on a concession by Stoll that the article does not contain.
- **Two misreadings.** robin's comment that "Ban the box often gives false hope" is turned into an argument for removing the box. `<Stoll Empirical Finding>` concludes that the box is unnecessary, where the point is that the ban is.
- **Missing replies.** Abby's correction that employers may still ask later in the process is not mapped, although a reply to it is. James's answer to Ryan Bingham is merged into the argument it answers.
- **Gaps in validity.** `<Negligent Hiring Liability>`, `<Fair Chance Exemplar>` and `<No Sky Falling>` need further premises to reach their conclusions.

</details>

<details>
<summary><b>Discussion.</b> The main limitation is structural: both camps rely on the claim that the box should go, but the map links it only to the argument <i>against</i> a legal mandate. All checks pass regardless. A comparison with two ARC items shows what full reconstruction adds to single warrants, and what it misses.</summary>

**Main limitation: a shared claim, linked to one camp only**

`[Remove the Box]` is common ground between those who want a law and those who, like Holden, want employers to decide for themselves. The map records only the second use: the claim's single outgoing relation goes to `<Voluntary Not Mandated>`, which attacks the mandate.

- **Effect.** 15 arguments for removing the box, among them all of Polk's, bear on the mandate only by way of an argument against it. Yet Polk defends a city ordinance, and Nunn the ban-the-box campaign. Conversely, 5 arguments against removing the box, such as `<Dont Do the Crime>`, bear on the mandate only as indirect support for it.
- **Cause.** The link to Holden's argument is correct, since that argument presupposes that the box should go. What is missing is its counterpart. The reconstruction of `<Uniform Mandatory vs Voluntary>` uses a similar premise in its own words ("The box must not be left in place at any employer"), so the shared claim goes unnoticed.
- **Test.** Making `[Remove the Box]` a premise of `<Uniform Mandatory vs Voluntary>` as well, in a copy of the map, puts the 15 arguments on both sides, as expected of common ground.
- **Not caught by the workflow.** All 13 validators pass, and the agents' own review declared the spec met. The checks test relations one by one; none asks whether the map as a whole places the authors on the right side.

"Bears on" here means following support and attack relations through the compiled map, as [`map-structure.mjs`](docs/comparison/map-structure.mjs) does. This is a structural reading, not a logical one: attacking a reason for a claim does not support its negation.

By contrast, the map's low connectivity is not in itself a defect. The six articles hardly address each other and many comments stand alone, so most arguments meet only in the central claims.

**Comparison with ARC**

An ARC item gives a reason and a claim, and asks which of two opposed warrants connects them. Two items of the SemEval 2018 test set come from comments analysed here.

| | [18200299](corpus/comments-2-duggan.md) (sdavidc9) | [18199552](corpus/comments-5-holden.md) (sloreader) |
|---|---|---|
| ARC claim | Jail record should be an employer's first impression | Jail record should not be an employer's first impression |
| ARC reason (paraphrase by annotators) | Those who committed crimes should have that seen when competing for jobs with those who did not | Too many people would prefer to push individuals with a criminal record over the edge instead of helping them |
| ARC warrant: correct | one punishment is not enough | sometimes people are forced to commit a crime |
| ARC warrant: incorrect | one punishment is enough | nobody forced someone to commit a crime |
| Argument in this CAA | [`<Job Scarcity Allocation>`](work/reconstructions/arguments/job-scarcity-allocation.argdown) | [`<Debt Paid Second Chance>`](work/reconstructions/arguments/debt-paid-second-chance.argdown), shared with other commenters |
| Its implicit premises, in short | A better shot for the unconvicted shifts the burden of scarcity to the convicted; a practice that does this is justified while jobs are scarce | A served sentence completes the punishment; further exclusion is a second punishment; a second chance is then owed |

- **Different implicit premises.** Neither ARC warrant appears in the reconstructions, whose premises stay closer to the comments: sdavidc9 argues from scarcity, not punishment, and sloreader from a debt already paid, not from crimes committed under pressure.
- **Incorrect warrants resemble opposing positions.** "One punishment is enough" is close to `<Debt Paid Second Chance>`, and "nobody forced someone to commit a crime" to the premise `[Chosen Status]` of `<Dont Do the Crime>`. On the map, these two arguments conflict. What serves as the wrong answer in an ARC item is a position that others hold in the debate.
- **Both leave things out.** sdavidc9 weighs two sides, but ARC and the CAA both keep only the case for the box. sloreader's point that exclusion "only makes things worse in the long run" is marked as a premise in ARC's data and missing from the reconstruction.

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
