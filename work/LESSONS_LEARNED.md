---
title: Lessons Learned Documentation
owner: project-manager
---

## Lessons

- 2026-12-13 · Delegation template names `read-annotation` for mapper/reconstructor, but the skill does not exist in their harness — they read annotation YAML directly. Therefore, from now on: assign `read-annotation` only to roles that have it (annotator, research-assistant, review-lead, PM).
- 2026-12-13 · Reconstructor role cannot write scratch files to `work/tmp/` (permission.rejected). Therefore, from now on: pass shared context inline in reconstruction delegations rather than via scratch files.
- 2026-12-13 · CUE `implicit_premises` conflicts report only statement number, not the source of the `false` value (derived role vs. explicit list) — diagnosis required reading `work/tmp/map.json`. Therefore, from now on: reconstructions list only premise numbers in `implicit_premises`, never intermediary/main conclusions; check with `just reconstruction-validate` after any edit.
- 2026-12-13 · Decision server for `just all-screen` unreachable (`fetch failed`) in every run — its config/start command is not in any role's granted paths (`harness/`, `docs/` unreadable even by PM). RESOLVED 2026-12-13: RFC 0003 set `screening: {enabled: false}` (screens are spec-conditional, not invariants; charter's enabling condition never held).

## Tooling and method feedback

- 2026-12-13 · reconstructor · nice-to-have
  - situation: `just reconstruction-lint` rejects multiple space-separated FILE arguments despite its documented signature; one-line claim-to-claim relation declarations (`[A] +> [B]`) are rejected — working form is bare claim line with indented relation and blank lines between blocks, enforced only by error messages.
  - workaround: lint files one ARG at a time; relation format by trial and error.
  - suggestion: honor the documented multi-FILE signature and document the relation-block format in `argdown-reconstruction.md` [RECON-GROUNDING-RELATIONS].
- 2026-12-13 · annotator · nice-to-have
  - situation: `just annotation-validate` prints one info line per span, so verbatim full output is huge.
  - workaround: report only the final summary line.
  - suggestion: a `--summary` flag or quiet mode for delegation reports.
- 2026-12-13 · mapper · nice-to-have
  - situation: `edit` tool intermittently fails to match oldStrings with leading indentation in map.argdown.
  - workaround: mid-line anchors.
  - suggestion: n/a (environment quirk; note for agents).
- 2026-12-13 · reconstructor · nice-to-have
  - situation: CUE error `_implicitIsPremise` conflicting values gives no hint which source contributed `false` (role-derived vs. explicit list).
  - workaround: inspected the vetted `work/tmp/map.json`.
  - suggestion: CUE error should state "not a premise in the pcs" / "is a conclusion".
- 2026-12-13 · reconstructor · nice-to-have
  - situation: reconstructor cannot write to `work/tmp/` for scratch files.
  - workaround: inline context in prompts.
  - suggestion: grant `work/tmp/` writes for scratch files with milestone suffix.
- 2026-12-13 · mapper · nice-to-have
  - situation: `just annotation-validate` not among mapper's granted recipes; delegations that name it cannot be executed by the mapper.
  - workaround: project-manager ran it.
  - suggestion: drop `annotation-validate` from mapper delegations or grant the recipe.
- 2026-12-13 · reconstructor · nice-to-have
  - situation: `just file-grep` refused quoted patterns containing parentheses.
  - workaround: simpler patterns / direct reads.
  - suggestion: document which regex characters are refused in quoted patterns.
- 2026-12-13 · review-lead · nice-to-have
  - situation: `just map-inspect` renders reconstruction-declared claims with gists identical to their parent argument, reading as near-duplicates; `just reconstruction-inspect` errors unhelpfully on claim labels.
  - workaround: outline-only inspection.
  - suggestion: distinguish claim nodes from parent arguments in map-inspect; better error for claim-label ARG.
- 2026-12-13 · mapper · nice-to-have
  - situation: claim-level cross-linking cannot be completed by the mapper alone — non-central claim nodes are defined in reconstruction files, so their `annotation_ids` first occurrence sits there (mapper-owned files don't contain it); the task brief wrongly assumed map.argdown holds all claim nodes.
  - workaround: three-way split (mapper decides + maps spans, reconstructor adds `annotation_ids`, annotator adds span `labels:`).
  - suggestion: `align-map`/`validate-alignment` docs should state where a claim node's first occurrence typically sits.
