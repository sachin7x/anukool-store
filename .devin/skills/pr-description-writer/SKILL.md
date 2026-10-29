---
name: pr-description-writer
description: Generate a well-structured pull request description from the current git diff — summarizes changes, lists files, and creates a reviewer checklist
allowed-tools:
  - read_file
  - grep_search
  - find_by_name
  - run_command
triggers:
  - user
  - model
---

# PR Description Writer

## Purpose

Generate a clear, structured pull request description from the current git changes. This skill analyzes the diff, categorizes the changes, and produces a PR description that helps reviewers understand what changed and why.

## Instructions

1. **Gather the diff**
   - Run `git diff main...HEAD` (or `git diff main` if no remote tracking)
   - If the diff is very large, summarize by file first: `git diff --stat main...HEAD`
   - Get the commit history for context: `git log --oneline main..HEAD`

2. **Analyze the changes**
   - Categorize each file as: Added, Modified, Deleted, or Renamed
   - Identify the type of change:
     - **Feature** — new functionality
     - **Bugfix** — fixes an issue
     - **Refactor** — code restructuring, no behavior change
     - **Test** — adding or updating tests
     - **Docs** — documentation changes
     - **Chore** — dependencies, config, tooling
     - **Breaking** — changes that break existing behavior

3. **Generate the PR description**
   - Write a clear summary (1-3 sentences)
   - List the key changes with context
   - Include a file change table
   - Add testing information
   - Add a reviewer checklist

4. **Check for related issues**
   - Search commit messages for issue references: `git log --oneline main..HEAD | grep -i "#"`
   - Look for branch name patterns: `git branch --show-current` (e.g., `fix/123-bug-name` → Fixes #123)

5. **Identify potential concerns for reviewers**
   - Large file changes (> 200 lines)
   - Changes to configuration files
   - Changes to shared/common modules
   - New dependencies
   - Database migrations

## Output Format

Copy and paste the following into your PR:

```markdown
## Summary

<!-- 1-3 sentences describing what this PR does and why -->

## Changes

<!-- Key changes, grouped by category -->

### Features
- Added X to do Y

### Bugfixes
- Fixed Z by doing W

### Refactoring
- Extracted function A from B

## Files Changed

| File | Change | Lines |
|---|---|---|
| `path/to/file` | Modified | +N / -N |
| `path/to/new-file` | Added | +N |
| `path/to/old-file` | Deleted | -N |

## Testing

- [ ] Unit tests pass
- [ ] Integration tests pass (if applicable)
- [ ] Manual testing completed

### Test commands run
```bash
<!-- commands used to verify -->
```

## Reviewer Notes

<!-- Anything reviewers should pay special attention to -->
- <!-- e.g., "The change in utils.ts affects all callers — verify no regressions" -->

## Related Issues

Fixes #N/A
```

## Quality Checks

- [ ] Summary accurately reflects the changes
- [ ] All changed files listed in the table
- [ ] Change types correctly categorized
- [ ] Related issues identified (if any)
- [ ] Reviewer notes highlight potential concerns
- [ ] No sensitive data (secrets, keys) in the diff
