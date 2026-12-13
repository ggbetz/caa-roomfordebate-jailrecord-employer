<div align="center">

<img src="docs/assets/logo.png" alt="Argunauts logo" width="120"/>

# Argunauts: Should a Jail Record Be an Employer's First Impression? (NYT Room for Debate, 2016) — Systematic CAA

[![ci](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/actions/workflows/ci.yml/badge.svg)](https://github.com/ggbetz/caa-roomfordebate-jailrecord-employer/actions/workflows/ci.yml)
[![License: AGPL-3.0](https://img.shields.io/badge/license-AGPL--3.0-blue.svg)](LICENSE)
[![Open in GitHub Codespaces](https://img.shields.io/badge/open%20in-Codespaces-24292f?logo=github)](https://codespaces.new/ggbetz/caa-roomfordebate-jailrecord-employer)
[![Built with argunauts-starter](https://img.shields.io/badge/built%20with-argunauts--starter-6f42c1)](https://github.com/debatelab/argunauts-starter)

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

<!-- TODO after the run: replace the Results and Discussion placeholders below.
Keep the one-paragraph summary in <summary> and the details under it. -->

<details>
<summary><b>Results.</b> <i>To be added when the analysis is complete.</i></summary>

- **Structure.** *TODO: central claims and main lines of argument.*
- **Size.** *TODO: arguments and claims in the map, supports and attacks; arguments reconstructed and formalized.*
- **Run.** *TODO: sessions, duration, model.*

Known weaknesses, measured against the spec: *TODO.*

</details>

<details>
<summary><b>Discussion.</b> <i>To be added when the analysis is complete.</i></summary>

*TODO.*

</details>

<!-- TODO after the run: export the map to docs/assets/argument-map.png, then uncomment and complete the caption.
[![Argument map of the debate](docs/assets/argument-map.png)](docs/assets/argument-map.png)

*Argument map rendered from [`work/reconstructions/main.argdown`](work/reconstructions/main.argdown). TODO: what the colours show.*
-->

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
