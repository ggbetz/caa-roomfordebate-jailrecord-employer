---
title: Lessons Learned Documentation
owner: project-manager
---

## Lessons

<!--
One short entry per lesson, newest first. Record only insights that
generalize beyond a single task: mistake patterns, convention gaps,
validator blind spots. Format: date, one-line lesson, one-line
consequence ("therefore, from now on ...").
-->

- 2026-12-13 · project-manager · editing discipline
  - Lesson: using an existing plan line as edit anchor while inserting a new task silently deleted that line (twice).
  - Therefore: from now on, verify with `just file-grep` that pre-existing tasks still exist after every plan edit that inserts lines.
- 2026-12-13 · review-lead/critic · validator blind spot
  - Lesson: `file-grep` rejects patterns beginning with `+` even when escaped, beyond the documented refusals.
  - Therefore: rephrase such patterns (e.g. anchor on a following character class) instead of retrying.

## Tooling and method feedback

- 2026-12-13 · reconstructor/mapper · nice-to-have
  - situation: neither reconstructor nor mapper can read `method/schemas/argdown.cue`, so CUE validation errors (e.g. `_implicitIsPremise` conflict) must be diagnosed from error text alone
  - workaround: infer semantics from the error message and skill notes
  - suggestion: grant read access to the schemas, or document in `validate-argdown` what `_implicitIsPremise` computes (declared implicit vs. statement explicit in file)
- 2026-12-13 · reconstructor · nice-to-have
  - situation: `just reconstruction-lint`/`formalization-lint` accept only one ARG/file per invocation despite the documented `[FILE...|ARG]` signature
  - workaround: run per file
  - suggestion: support multiple arguments per invocation
- 2026-12-13 · annotator · nice-to-have
  - situation: delegation named `read-argdown` for the annotator, but the role lacks it (permission denied)
  - workaround: read map.argdown directly
  - suggestion: grant `read-argdown` to the annotator or keep it out of delegations to this role
- 2026-12-13 · project-manager · nice-to-have
  - situation: delegation named skill `read-annotation` for the mapper, but mapper's skill set lacks it (annotator and reconstructor have it)
  - workaround: mapper read the annotation YAML directly
  - suggestion: add `read-annotation` to the mapper role's skills, or verify skill-role assignments in the manifest
- 2026-12-13 · annotator · costly
  - situation: scale rule says each reason-giving passage gets its own annotation with the node's label, but alignment type discipline forbids a `claim` item carrying an argument node's label — single-sentence factual premises can only be marked as `kind: argument`, stretching the §6.1 kind definitions
  - workaround: mark premise passages as arguments
  - suggestion: permit argument-node labels on claim items, or document that premise passages of an argument node must be marked as arguments

- 2026-12-13 · annotator · costly
  - situation: `annotation-render` aborts globally on any sibling file's error, so a clean file cannot get its rendering while another file is broken
  - workaround: fix all files before rendering
  - suggestion: per-file render target (e.g. `annotation-render FILE`)
- 2026-12-13 · annotator · nice-to-have
  - situation: the 40-rune annotation-ID cap is only surfaced by the CUE backend at validate time
  - workaround: shorten the ID after the fact
  - suggestion: lint-time check for overlong IDs

<!--
Feature requests for the boilerplate (toolkit, recipes, skills, guidelines,
agent permissions), collected from the agents' "Tooling feedback" reports
(invariants §3) and harvested by the boilerplate maintainer after a run.
Not for this project's spec or constraints (those go to the
governance-steward). One entry per issue, newest first; merge duplicates.
Format:
- date · reporting role · impact (blocking | costly | nice-to-have)
  - situation: what blocked or was cumbersome (recipe/skill, case, error id)
  - workaround: what was done instead, or "none"
  - suggestion: the improvement that would have helped
-->
