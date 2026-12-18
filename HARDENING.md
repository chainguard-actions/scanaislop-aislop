<!-- markdownlint-disable -->

# Hardening Report: scanaislop--aislop/v0.24.1

> This file was generated automatically by the hardening agent.

**Policy SHA:** `374911c4be584df24e6da57af2d990570ef0f859`

**Test Policy SHA:** `843adf9e4b8f85d0c08b27b9d0b09dd094b54702`

**Harden Agent Version:** `2`

Action **scanaislop--aislop/v0.24.1** was hardened automatically. 2 finding(s) were identified and resolved across 1 iteration(s).

## Findings Fixed

### unpinned-uses (severity: high)

action.yml pins a composite step to a mutable tag rather than a full 40-character commit SHA: `uses: actions/setup-node@v7.2.0`. Pin it to the commit SHA for that release and keep the tag as a comment.

Locations:

- `action.yml:30`

### prior-fix (severity: high)

Carried forward from this version's previous harden, which fixed it; fix it again unless the code no longer has the problem. The previous harden changed action.yml without recording a finding for it, and this analysis reported nothing there. Re-apply its security changes unless the code no longer needs them. The previous patch:
```diff
diff --git a/action.yml b/action.yml
index 8324a70..b58d6d3 100644
--- a/action.yml
+++ b/action.yml
@@ -36,7 +36,7 @@ runs:
       env:
         AISLOP_FORMAT: ${{ inputs.format }}
         AISLOP_VERSION_INPUT: ${{ inputs.version }}
-        AISLOP_ACTION_REF: ${{ github.action_ref }}
+        AISLOP_ACTION_REF: 'v0.24.1'
         AISLOP_DIR: ${{ inputs.directory }}
       run: |
         scan_dir="$AISLOP_DIR"

```

Locations:

- `action.yml`

## Iteration Notes

### Iteration 1

**Fixes applied:** unpinned-uses, prior-fix

**Notes:**

In action.yml I made two changes:

1. `actions/setup-node` is now pinned to commit 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce, with `# v7.2.0` kept as a comment. I got the SHA from lookup_action_sha rather than writing it by hand.
2. I put back the previous harden's change: `AISLOP_ACTION_REF` is set to the upstream tag `'v0.24.1'` instead of `github.action_ref`. This value goes to `resolve-version.sh` to pick which npm aislop CLI version to run. On the mirror, `github.action_ref` would be the mirror's ref, not upstream's, so it could pick the wrong version.

Nothing has been run to test these changes.

