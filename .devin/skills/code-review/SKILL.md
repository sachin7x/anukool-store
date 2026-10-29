---
name: code-review
description: Review code changes before committing — checks for bugs, security issues, style inconsistencies, and missing error handling
allowed-tools:
  - read_file
  - grep_search
  - find_by_name
  - run_command
triggers:
  - user
  - model
---

# Code Review

## Purpose

Review the current git diff and provide structured feedback before code is committed or merged. This skill checks for logic errors, security issues, style inconsistencies, missing error handling, and test coverage gaps.

## Instructions

1. Run `git diff --staged` (or `git diff` if nothing is staged) to get the current changes
2. If the diff is empty, check for untracked files with `git status`
3. Analyze the diff for the following categories:

### Logic & Correctness
- Off-by-one errors, null/undefined dereferences, incorrect conditionals
- Race conditions or concurrency issues
- Unhandled edge cases (empty inputs, boundary values, nil/null)
- Incorrect type conversions or assumptions

### Security
- SQL injection, XSS, command injection vectors
- Hardcoded secrets, API keys, or credentials
- Insecure deserialization or unsafe file operations
- Missing input validation or sanitization

### Error Handling
- Unchecked return values or ignored errors
- Missing try/catch, error wrapping, or error propagation
- Silent failures (empty catch blocks, swallowed errors)

### Style & Consistency
- Naming conventions match the existing codebase
- Function/method length is reasonable
- No dead code or unused imports
- Consistent formatting with the project's style

### Test Coverage
- New functions/methods have corresponding tests
- Edge cases are covered
- Existing tests still pass

4. For each issue found, provide:
   - **File and line number**
   - **Severity** (critical / warning / suggestion)
   - **Description** of the issue
   - **Suggested fix** (code snippet if helpful)

5. If the project has a linter or type checker, run it:
   - **Go:** `go vet ./...` and `golangci-lint run`
   - **TypeScript:** `npx tsc --noEmit` and `npx eslint .`
   - **Python:** `ruff check .` or `pylint <changed_files>`

6. Summarize with an overall assessment

## Output Format

```
## Code Review Summary

**Files reviewed:** N
**Issues found:** N (critical: N, warning: N, suggestion: N)

### Critical Issues
- [file:line] Description → Suggested fix

### Warnings
- [file:line] Description → Suggested fix

### Suggestions
- [file:line] Description → Suggested fix

### Test Coverage
- Status: Adequate / Needs improvement
- Missing tests: [list if any]

### Overall Assessment
[1-2 sentence summary]
```

## Quality Checks

- [ ] All changed files reviewed
- [ ] Linter/type checker run (if available)
- [ ] No critical issues left unreported
- [ ] Suggestions include actionable fixes
