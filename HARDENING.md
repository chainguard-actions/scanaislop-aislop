<!-- markdownlint-disable -->

# Hardening Report: scanaislop--aislop/v0.24.2

> This file was generated automatically by the hardening agent.

**Policy SHA:** `d636be7e43ef829af6e853da6b3c7566db9f72fe`

**Test Policy SHA:** `843adf9e4b8f85d0c08b27b9d0b09dd094b54702`

**Harden Agent Version:** `2`

Action **scanaislop--aislop/v0.24.2** was hardened automatically. 1 finding(s) were identified and resolved across 1 iteration(s).

## Findings Fixed

### unpinned-uses (severity: high)

action.yml uses a version tag, not a full 40-character commit SHA: `uses: actions/setup-node@v7.2.0`. Pin it to a commit SHA and keep the tag as a trailing comment.

Locations:

- `action.yml:30`

## Iteration Notes

### Iteration 1

**Fixes applied:** unpinned-uses

**Notes:**

Pinned actions/setup-node to 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0. Also set AISLOP_ACTION_REF to the upstream_ref literal 'v0.24.2' (it decides which aislop npm version is fetched) instead of the mirror's github.action_ref.

