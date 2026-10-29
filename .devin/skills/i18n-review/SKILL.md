---
name: i18n-review
description: Review code for internationalization readiness — find hardcoded strings, missing translations, locale formatting issues, and suggest fixes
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

# i18n Review

## Purpose

Review a codebase for internationalization (i18n) readiness. Find hardcoded user-facing strings, missing translation keys, locale formatting issues, and RTL support gaps. Provide actionable fixes to make the application translatable.

## Instructions

1. **Identify the i18n setup:**
   - Check for existing i18n libraries (react-intl, i18next, vue-i18n, etc.)
   - Find the translation files (locales/, translations/, i18n/)
   - Determine which locales are currently supported
2. **Find hardcoded user-facing strings:**
   - Search for string literals in JSX/template/render contexts:
     ```bash
     grep -rn ">[A-Z][a-z]" --include="*.tsx" --include="*.jsx" --include="*.vue" --include="*.html" src/
     ```
   - Search for string literals in common UI patterns:
     ```bash
     grep -rn "placeholder=\|title=\|aria-label=\|label=" --include="*.tsx" --include="*.jsx" --include="*.vue" src/
     ```
   - Search for alert/confirm/toast messages:
     ```bash
     grep -rn "alert(\|confirm(\|toast\|notification" --include="*.ts" --include="*.js" --include="*.py" src/
     ```
3. **Check translation file completeness:**
   - Compare keys across locale files
   - Find missing keys in non-primary locales
   - Find unused keys (defined but not referenced in code)
   - Find duplicate keys with different values
4. **Audit locale formatting:**
   - Check for hardcoded date formats:
     ```bash
     grep -rn "toLocaleDateString\|moment(\|format(" --include="*.ts" --include="*.js" src/
     ```
   - Check for hardcoded number/currency formats
   - Check for string concatenation that breaks translation order
5. **Check for RTL (right-to-left) support:**
   - Check for hardcoded `margin-left`/`margin-right` (should use logical properties)
   - Check for hardcoded `text-align: left/right`
   - Check for `dir` attribute usage
6. **Generate a remediation plan:**
   - List all hardcoded strings with file:line references
   - Suggest translation key names following the existing convention
   - Identify strings that need ICU MessageFormat (plurals, gender, embedded HTML)

## Context

### What to look for

- User-facing strings in JSX, templates, or rendered output
- Error messages and validation messages
- Date, time, number, and currency formatting
- String concatenation that assumes word order
- Hardcoded CSS that assumes LTR layout
- Missing locale fallbacks

### What to avoid

- Translating non-user-facing strings (log messages, internal IDs)
- Breaking existing translations when refactoring keys
- Using machine translation for production locales
- Assuming all languages use the same pluralization rules

## Output Format

```
## i18n Review Report

### Summary
- i18n library: <library or "none">
- Supported locales: <list>
- Hardcoded strings found: <N>
- Missing translations: <N>
- Unused translation keys: <N>
- RTL issues: <N>

### Hardcoded Strings
| # | File:Line | String | Suggested Key |
|---|---|---|---|
| 1 | <file>:<line> | "Welcome back" | `welcome.back` |

### Missing Translations
| Key | Locales missing |
|---|---|
| `button.save` | fr, de, ja |

### Unused Keys
- `old.feature.title` — not referenced in any source file

### Formatting Issues
| # | File:Line | Issue | Fix |
|---|---|---|---|
| 1 | <file>:<line> | Hardcoded date format MM/DD/YYYY | Use ICU `date.short` pattern |

### RTL Issues
| # | File:Line | Issue | Fix |
|---|---|---|---|
| 1 | <file>:<line> | `margin-left: 10px` | Use `margin-inline-start: 10px` |

### Remediation Plan
1. Extract all hardcoded strings to translation files
2. Add missing keys to all supported locales
3. Replace string concatenation with ICU MessageFormat
4. Replace physical CSS properties with logical properties
5. Add locale-aware date/number formatting
```

## Quality Checks

- [ ] All user-facing string sources checked
- [ ] Translation file completeness verified across locales
- [ ] Unused keys identified
- [ ] Date/number/currency formatting audited
- [ ] RTL support gaps identified
- [ ] Suggested key names follow existing convention
- [ ] Strings requiring ICU MessageFormat flagged (plurals, embedded values)
