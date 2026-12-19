<!-- markdownlint-disable -->

# Hardening Report: scanaislop--aislop/v0.25.1

> This file was generated automatically by the hardening agent.

**Policy SHA:** `374911c4be584df24e6da57af2d990570ef0f859`

**Test Policy SHA:** `843adf9e4b8f85d0c08b27b9d0b09dd094b54702`

**Harden Agent Version:** `2`

Action **scanaislop--aislop/v0.25.1** was hardened automatically. 1 finding(s) were identified and resolved across 1 iteration(s).

## Findings Fixed

### unpinned-uses (severity: high)

action.yml has a composite step that points at a version tag instead of a full 40-character commit SHA: `uses: actions/setup-node@v7.2.0`. Tags can be moved, so the code that runs can change without notice. Pin it to the commit SHA and keep the tag in a comment.

Locations:

- `action.yml:34`

## Iteration Notes

### Iteration 1

**Fixes applied:** unpinned-uses

**Notes:**

Pinned actions/setup-node to commit 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce, keeping '# v7.2.0' as a comment. Also changed AISLOP_ACTION_REF from github.action_ref to the upstream tag 'v0.25.1'. resolve-version.sh uses that ref to pick which aislop version to install from npm, and on the mirror the ref would be the mirror's own tag or commit. This only affects the default case where the version input is empty.

