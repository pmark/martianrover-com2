---
arcadia: v1
type: plan
slug: martian-rover-bootstrap
project: martian-rover
status: active
milestone: Establish the project operating loop
current_action: implement-the-next-code-change
token_impact: small
token_budget: Seeded from Arcadia's own records, so producing this plan cost no model tokens. Reserve model use for clarifying the Actions below, one at a time.
updated: 2026-08-20
actions:
  - id: choose-the-product-direction
    title: Choose the product direction
    status: open
    responsibility: autonomous
    next_action: Write down the chosen direction and execute the first step
    expected_artifact: Decision note
    source: Seeded from Arcadia work item work_1df8bd4ecc5742a39a during repository adoption.
  - id: implement-the-next-code-change
    title: Implement the next code change
    status: in_progress
    responsibility: codex
    next_action: Make the scoped code change, then run tests
    expected_artifact: Committed code change
    clarification: clarified
    source: Seeded from Arcadia work item work_d84fb047f83042bdb0 during repository adoption.
    acceptance_criteria:
      - "The expected Artifact exists: Committed code change"
  - id: wait-for-missing-access
    title: Wait for missing access
    status: blocked
    responsibility: blocked
    next_action: Request access from the owner
    source: Seeded from Arcadia work item work_f4d4eb63bf904460a1 during repository adoption.
  - id: review-the-generated-status-report
    title: Review the generated status report
    status: open
    responsibility: codex
    next_action: Review the generated status report
    expected_artifact: Project status report
    source: Seeded from Arcadia work item work_5bafa3a01158436fb8 during repository adoption.
---

# Martian Rover bootstrap

## What this plan is

Arcadia wrote this plan when the repository was adopted, from the Actions it
already held for this Project. It exists so the work pointer resolves to
something real on the first day instead of to a refusal.

Every Action below carries a `source` naming the record it came from. Where
an Action had no acceptance criteria, one was derived from its expected
Artifact; where it had neither, the Action is recorded as the open question
it actually is, rather than given criteria nobody agreed to.

Rewrite this into a real plan as soon as the work has a shape. Nothing
regenerates this file.
