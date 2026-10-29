---
name: git-hygiene
description: Clean up git state — remove stale branches, squash messy commits, resolve conflicts, and tidy the repository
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

# Git Hygiene

## Purpose

Clean up and maintain a healthy git repository. Remove stale branches, squash messy commit history, resolve merge conflicts, and ensure the repo is in a tidy state.

## Instructions

1. **Assess current git state:**
   ```bash
   git status
   git branch -a
   git stash list
   ```
2. **Identify stale branches:**
   - List branches merged into main:
     ```bash
     git branch --merged main
     ```
   - List branches not merged:
     ```bash
     git branch --no-merged main
     ```
   - Check last commit date for each branch:
     ```bash
     git for-each-ref --sort=-committerdate refs/heads/ --format='%(refname:short) %(committerdate:relative)'
     ```
3. **Clean up merged branches:**
   - Delete local branches that have been merged into main:
     ```bash
     git branch --merged main | grep -v '^\*\|main\|master' | xargs -n 1 git branch -d
     ```
   - Prune remote tracking branches:
     ```bash
     git remote prune origin
     ```
4. **Squash commits if requested:**
   - Identify commits to squash:
     ```bash
     git log main..HEAD --oneline
     ```
   - Interactive rebase to squash:
     ```bash
     git rebase -i main
     ```
   - Ensure the final commit message is clear and descriptive
5. **Resolve merge conflicts if present:**
   - Identify conflicted files:
     ```bash
     git diff --name-only --diff-filter=U
     ```
   - For each conflicted file, read the conflict markers and resolve by editing the file
   - Verify resolution:
     ```bash
     git add <resolved files>
     git status
     ```
6. **Clean up stashes:**
   - Review stashes:
     ```bash
     git stash list
     ```
   - Apply or drop stashes that are no longer needed
7. **Verify final state:**
   ```bash
   git status
   git log --oneline -10
   ```

## Context

### What to look for

- Branches that have been merged but not deleted
- Remote tracking branches that no longer exist on the remote
- Old stashes that are no longer relevant
- Commit history with many small "WIP" or "fix typo" commits that should be squashed
- Unresolved merge conflicts

### What to avoid

- Deleting unmerged branches without confirming with the user
- Squashing commits on shared branches (main, develop)
- Dropping stashes without checking their contents
- Force-pushing without warning the user about the consequences

## Output Format

```
## Git Hygiene Report

### Branches
- Active branches: <N>
- Merged branches deleted: <N>
- Stale branches flagged: <N>

### Stashes
- Stashes reviewed: <N>
- Stashes dropped: <N>
- Stashes kept: <N>

### Commits
- Commits squashed: <N>
- Final commit message: <message>

### Conflicts
- Conflicts resolved: <N>
- Files resolved: <list>

### Final State
- Working directory: <clean/dirty>
- Current branch: <branch>
- Recent commits: <list>
```

## Quality Checks

- [ ] Merged branches cleaned up
- [ ] Remote tracking branches pruned
- [ ] Stashes reviewed and cleaned
- [ ] No unresolved merge conflicts
- [ ] Commit history is clean (if squashing was requested)
- [ ] Working directory is in expected state
- [ ] No shared branches were force-pushed
