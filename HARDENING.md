<!-- markdownlint-disable -->

# Hardening Report: scanaislop--aislop/v0.24.2

> This file was generated automatically by the hardening agent.

**Policy SHA:** `374911c4be584df24e6da57af2d990570ef0f859`

**Test Policy SHA:** `843adf9e4b8f85d0c08b27b9d0b09dd094b54702`

**Harden Agent Version:** `2`

Action **scanaislop--aislop/v0.24.2** was hardened automatically. 2 finding(s) were identified and resolved across 1 iteration(s).

## Findings Fixed

### unpinned-uses (severity: high)

action.yml points at a version tag, not a full 40-character commit SHA: `uses: actions/setup-node@v7.2.0`. Tags can be moved, so the code that runs could change without notice. Pin it to the commit SHA, optionally with a `# v7.2.0` comment.

Locations:

- `action.yml:30`

### prior-fix (severity: high)

Carried forward from this version's previous harden, which fixed it; fix it again unless the code no longer has the problem. The previous harden changed action.yml without recording a finding for it, and this analysis reported nothing there. Re-apply its security changes unless the code no longer needs them. The previous patch:
```diff
diff --git a/action.yml b/action.yml
index 8324a70..9afcd0a 100644
--- a/action.yml
+++ b/action.yml
@@ -36,7 +36,7 @@ runs:
       env:
         AISLOP_FORMAT: ${{ inputs.format }}
         AISLOP_VERSION_INPUT: ${{ inputs.version }}
-        AISLOP_ACTION_REF: ${{ github.action_ref }}
+        AISLOP_ACTION_REF: 'v0.24.2'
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

I made two changes to action.yml. First, I pinned actions/setup-node to its full commit SHA, 8fccf151e3ba8038c300f83b40c8fd1e94f9c5ce, and kept a '# v7.2.0' comment so the version is still readable. Second, I re-applied the fix from the previous harden: AISLOP_ACTION_REF is now the literal 'v0.24.2' instead of github.action_ref. That value is passed to resolve-version.sh, which uses it to choose which npm aislop version to install. On the mirror, github.action_ref would name the mirror's own ref, which isn't a real aislop release, so the upstream release tag has to be used instead. I didn't run the action or any tests to confirm the changes.

