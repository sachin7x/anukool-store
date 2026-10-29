---
name: accessibility-audit
description: Audit code and UI for WCAG compliance — check keyboard navigation, ARIA usage, color contrast, screen reader support, and suggest fixes
allowed-tools:
  - read_file
  - grep_search
  - find_by_name
  - run_command
  - edit
  - write
triggers:
  - user
  - model
---

# Accessibility Audit

## Purpose

Audit a codebase for accessibility (a11y) issues against WCAG 2.1 AA criteria. Identify problems in HTML structure, ARIA usage, keyboard navigation, color contrast, and screen reader support. Provide actionable fixes.

## Instructions

1. **Identify the UI framework:**
   - React, Vue, Angular, Svelte, plain HTML, etc.
   - Check for existing a11y tooling (eslint-plugin-jsx-a11y, axe-core, etc.)
2. **Audit HTML structure:**
   - Check for proper heading hierarchy (h1 → h2 → h3, no skipped levels)
   - Check for semantic HTML elements (nav, main, section, article, aside)
   - Check for proper landmark elements
   - Find non-semantic divs that should be semantic elements
3. **Audit ARIA usage:**
   - Search for ARIA attributes:
     ```bash
     grep -rn "aria-\|role=" --include="*.tsx" --include="*.jsx" --include="*.vue" --include="*.html" src/
     ```
   - Check for common ARIA mistakes:
     - `aria-label` on elements that don't need it
     - `role="button"` on actual `<button>` elements (redundant)
     - `aria-hidden` on focusable elements
     - Missing `aria-live` on dynamic content
4. **Audit keyboard navigation:**
   - Check for tabindex usage (avoid tabindex > 0)
   - Check for click handlers without keyboard equivalents
   - Look for `onKeyPress` / `onKeyDown` missing on interactive elements
   - Find elements that are clickable but not focusable
5. **Audit forms:**
   - Check all inputs have associated labels
   - Check for proper `autocomplete` attributes
   - Check error messages are associated with inputs (`aria-describedby`)
   - Check required fields are marked (`aria-required` or `required`)
6. **Audit images and media:**
   - Find images without `alt` attributes
   - Find decorative images that should have empty `alt=""`
   - Check for captions on video/audio (`<track>` elements)
7. **Audit color and contrast (if possible):**
   - Check for inline color values that may fail contrast ratios
   - Flag low-contrast combinations in CSS
   - Check for color-only information conveyance

## Context

### WCAG 2.1 AA Key Criteria

| Category | Key checks |
|---|---|
| Perceivable | Alt text, captions, contrast ratio ≥ 4.5:1, not color-only |
| Operable | Keyboard accessible, visible focus, no keyboard traps, skip links |
| Understandable | Labels, instructions, error identification, predictable navigation |
| Robust | Valid HTML, ARIA used correctly, compatible with assistive tech |

### What to avoid

- Adding ARIA when semantic HTML would suffice
- Using `tabindex` to force a non-standard tab order
- Hiding content visually without hiding it from screen readers (or vice versa)
- Using `display: none` for content that should be accessible

## Output Format

```
## Accessibility Audit Report

### Summary
- Files audited: <N>
- Issues found: <N>
- By severity: <N critical, <N serious, <N moderate, <N minor>

### Issues
| # | Severity | File:Line | WCAG Criteria | Issue | Fix |
|---|---|---|---|---|---|
| 1 | Critical | <file>:<line> | 1.1.1 Non-text Content | Image missing alt attribute | Add descriptive alt text |

### Fixes Applied (if requested)
- <file>: <what was changed>

### Recommendations
- Install eslint-plugin-jsx-a11y for ongoing linting
- Add axe-core to E2E test suite
- Test with a screen reader (NVDA, VoiceOver)
```

## Quality Checks

- [ ] All UI files audited
- [ ] HTML structure checked for semantic correctness
- [ ] ARIA usage validated
- [ ] Keyboard navigation checked
- [ ] Form labels and error associations checked
- [ ] Image alt text checked
- [ ] Issues categorized by WCAG criteria and severity
- [ ] Fixes are actionable with specific file/line references

## See Also

- [Accessibility Audit Prompt](../../prompts/accessibility-audit.md) — Copy-paste prompt version for quick one-off audits
