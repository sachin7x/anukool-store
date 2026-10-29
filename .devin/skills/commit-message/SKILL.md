---
name: commit-message
description: Generate conventional commit messages from staged changes — analyze the diff and produce clear, structured commit messages
allowed-tools:
  - read_file
  - grep_search
  - find_by_name
  - run_command
triggers:
  - user
  - model
---

# Commit Message Generator

## Purpose

Analyze staged git changes and generate clear, conventional commit messages. Follows the Conventional Commits specification and adapts to the project's existing commit style.

## Instructions

1. **Get the staged diff:**
   ```bash
   git diff --cached
   ```
2. **Analyze the changes:**
   - What files were changed?
   - What type of change is this? (feature, fix, refactor, docs, test, chore, style, perf, ci, build)
   - What is the scope? (which module/component is affected?)
   - Is this a breaking change?
3. **Check existing commit history for style:**
   ```bash
   git log --oneline -20
   ```
   - Does the project use conventional commits?
   - Are scopes used?
   - Are there any project-specific conventions?
4. **Generate the commit message:**
   - First line: `type(scope): brief description` (max 72 characters)
   - Blank line
   - Body: Explain what and why (not how). Wrap at 72 characters.
   - Blank line
   - Footer: Breaking changes, issue references, co-authors
5. **If multiple unrelated changes are staged, suggest splitting into separate commits**

## Context

### Conventional Commit Types

| Type | When to use |
|---|---|
| `feat` | New feature for the user |
| `fix` | Bug fix for the user |
| `docs` | Documentation only changes |
| `style` | Formatting, no code change (whitespace, semicolons) |
| `refactor` | Code change that neither fixes a bug nor adds a feature |
| `perf` | Code change that improves performance |
| `test` | Adding or correcting tests |
| `chore` | Build process, tooling, dependencies |
| `ci` | CI configuration changes |
| `build` | Build system or external dependencies |

### What to avoid

- Vague messages like "update code" or "fix bug"
- Describing how the change was made (the diff shows that)
- Messages longer than 72 characters on the first line
- Mixing multiple unrelated changes in one commit

## Output Format

````markdown
## Commit Message

```
<type>(<scope>): <description>

<body explaining what and why>

<footer if needed>
```

### Analysis
- Files changed: <N>
- Change type: <type>
- Scope: <scope>
- Breaking change: <yes/no>
- Suggested split: <if multiple unrelated changes>
````

## Quality Checks

- [ ] First line under 72 characters
- [ ] Correct conventional commit type selected
- [ ] Scope matches the affected module/component
- [ ] Body explains what and why (not how)
- [ ] Breaking changes noted in footer if applicable
- [ ] Issue references included if applicable
- [ ] No staged changes missed in the analysis
