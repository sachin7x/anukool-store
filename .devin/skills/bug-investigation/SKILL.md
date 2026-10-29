---
name: bug-investigation
description: Systematically investigate a bug by reproducing it, tracing the root cause, and proposing a fix
allowed-tools:
  - read_file
  - grep_search
  - find_by_name
  - run_command
  - edit
triggers:
  - user
  - model
---

# Bug Investigation

## Purpose

Systematically investigate a reported bug: reproduce the issue, trace it to the root cause, and propose a minimal fix. This skill prioritizes finding the root cause over applying a surface-level patch.

## Instructions

1. **Understand the bug report**
   - What is the expected behavior?
   - What is the actual behavior?
   - What steps trigger the bug?
   - Is it intermittent or consistent?

2. **Gather context**
   - Search for the relevant code: `grep -r "<error message>"` or `grep -r "<function name>"`
   - Read the files involved in the error trace
   - Check recent changes: `git log --oneline -20 -- <suspected_files>`
   - Look for related tests: `grep -r "<function name>" <test_dir>`

3. **Reproduce the bug**
   - Try to reproduce with a minimal test case
   - If the bug requires specific data, create a minimal reproducible example
   - If the bug is environment-specific, note the conditions

4. **Trace the root cause**
   - Follow the execution path from the error back to the source
   - Check for:
     - Null/nil/undefined values not being checked
     - Incorrect assumptions about data types or shapes
     - Off-by-one errors in loops or array access
     - Race conditions or timing issues
     - Incorrect error propagation
     - State mutation in unexpected places
   - Use logging or print statements if needed to trace execution

5. **Verify the root cause**
   - Confirm the hypothesis explains all symptoms
   - Check if the same pattern exists elsewhere in the codebase

6. **Propose a fix**
   - Write the minimal fix that addresses the root cause
   - Do not introduce new patterns or refactor unrelated code
   - Add or update a test that would have caught this bug
   - Run the test suite to verify the fix doesn't break anything

## Multi-Language Test Commands

| Language | Test command |
|---|---|
| **Go** | `go test ./...` |
| **TypeScript/Node** | `npm test` or `npx jest` |
| **Python** | `pytest` or `python -m pytest` |

## Output Format

```
## Bug Investigation Report

### Bug Summary
- **Reported behavior:** [description]
- **Expected behavior:** [description]
- **Root cause:** [explanation]

### Reproduction
- **Steps to reproduce:** [list]
- **Minimal test case:** [code or file reference]

### Root Cause Analysis
- **Location:** file:line
- **Explanation:** [why the bug occurs]
- **Related locations:** [other places with the same pattern, if any]

### Proposed Fix
- **File:** [path]
- **Change:** [description + code diff]
- **Test added:** [test name and what it verifies]

### Verification
- **Fix test:** [PASS/FAIL]
- **Full test suite:** [PASS/FAIL]
- **No regressions:** [confirmed/pending]
```

## Quality Checks

- [ ] Root cause identified (not just a symptom)
- [ ] Bug reproduced or reproduction attempted
- [ ] Fix addresses root cause, not just the symptom
- [ ] Test added that would catch this bug
- [ ] Full test suite passes after the fix
- [ ] Checked for same pattern elsewhere in codebase
