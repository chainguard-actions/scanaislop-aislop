<!-- markdownlint-disable -->

# Hardening Report: scanaislop--aislop/v0.24.3

> This file was generated automatically by the hardening agent.

**Policy SHA:** `374911c4be584df24e6da57af2d990570ef0f859`

**Test Policy SHA:** `843adf9e4b8f85d0c08b27b9d0b09dd094b54702`

**Harden Agent Version:** `2`

Action **scanaislop--aislop/v0.24.3** was hardened automatically. 1 finding(s) were identified and resolved across 1 iteration(s).

## Findings Fixed

### unpinned-uses (severity: high)

action.yml references an action by a version tag, not a full 40-character commit SHA: `uses: actions/setup-node@v7.2.0`. Pin it to the commit SHA, with the tag kept as a comment.

Locations:

- `action.yml:30`

## Iteration Notes

### Iteration 1

**Fixes applied:** unpinned-uses

**Notes:**

Pinned actions/setup-node to commit 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce, with the v7.2.0 tag kept as a comment. Also set AISLOP_ACTION_REF to the upstream ref 'v0.24.3' instead of github.action_ref. resolve-version.sh uses that ref to pick which aislop version to install from npm, and on the mirror the ref would not match an upstream release.

