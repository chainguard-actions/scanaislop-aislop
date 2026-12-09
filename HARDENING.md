<!-- markdownlint-disable -->

# Hardening Report: scanaislop--aislop/v0.24.1

> This file was generated automatically by the hardening agent.

**Policy SHA:** `d636be7e43ef829af6e853da6b3c7566db9f72fe`

**Test Policy SHA:** `843adf9e4b8f85d0c08b27b9d0b09dd094b54702`

**Harden Agent Version:** `2`

Action **scanaislop--aislop/v0.24.1** was hardened automatically. 1 finding(s) were identified and resolved across 1 iteration(s).

## Findings Fixed

### unpinned-uses (severity: high)

action.yml points a composite step at a version tag instead of a full 40-character commit SHA: `uses: actions/setup-node@v7.2.0`. Pin it to a commit SHA, with the tag in a trailing comment.

Locations:

- `action.yml:30`

## Iteration Notes

### Iteration 1

**Fixes applied:** unpinned-uses

**Notes:**

Pinned actions/setup-node to 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce # v7.2.0. Also replaced github.action_ref (mirror ref) feeding the npm CLI version resolution with upstream_ref 'v0.24.1' so the matching aislop CLI version is fetched.

