<!-- markdownlint-disable -->

# Hardening Report: scanaislop--aislop/v0.25.0

> This file was generated automatically by the hardening agent.

**Policy SHA:** `374911c4be584df24e6da57af2d990570ef0f859`

**Test Policy SHA:** `843adf9e4b8f85d0c08b27b9d0b09dd094b54702`

**Harden Agent Version:** `2`

Action **scanaislop--aislop/v0.25.0** was hardened automatically. 1 finding(s) were identified and resolved across 1 iteration(s).

## Findings Fixed

### unpinned-uses (severity: high)

action.yml has a composite step that references an action by a mutable version tag instead of a full 40-character commit SHA: `uses: actions/setup-node@v7.2.0`. Pin it to a commit SHA, e.g. actions/setup-node@<sha> # v7.2.0.

Locations:

- `action.yml:34`

## Iteration Notes

### Iteration 1

**Fixes applied:** unpinned-uses

**Notes:**

Pinned actions/setup-node to 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce (# v7.2.0).

