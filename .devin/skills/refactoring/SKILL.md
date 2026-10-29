---
name: refactoring
description: Safely refactor code while preserving behavior — extract functions, simplify logic, remove duplication, and improve naming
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

# Refactoring

## Purpose

Safely refactor code while preserving external behavior. This skill focuses on small, verifiable changes — extract functions, simplify conditional logic, remove duplication, and improve naming. Each change is validated by running the test suite.

## Instructions

1. **Understand the target**
   - Read the file(s) to be refactored completely
   - Identify the refactoring goals:
     - Extract function/method from long block
     - Simplify nested conditionals
     - Remove code duplication (DRY)
     - Improve variable/function naming
     - Reduce cyclomatic complexity
     - Consolidate similar logic

2. **Verify tests exist**
   - Check for existing tests covering the target code
   - If no tests exist, generate them first using the test-generation skill
   - Run the test suite to establish a green baseline:
     - **Go:** `go test ./...`
     - **TypeScript:** `npm test`
     - **Python:** `pytest`

3. **Plan the refactoring**
   - List each change as a discrete step
   - Each step should be independently verifiable
   - Order steps from lowest risk to highest risk

4. **Execute refactoring one step at a time**
   For each step:
   - Make the change
   - Run the test suite
   - If tests pass, proceed to the next step
   - If tests fail, revert and reconsider the approach

5. **Common refactoring patterns**

   ### Extract Function
   - Identify a block of code that does one thing
   - Extract it into a named function
   - Replace the block with a call to the new function

   ### Simplify Conditionals
   - Replace nested if/else with early returns (guard clauses)
   - Replace complex boolean expressions with named variables
   - Use polymorphism or strategy pattern for type-based conditionals

   ### Remove Duplication
   - Identify repeated code blocks (3+ lines repeated 2+ times)
   - Extract shared logic into a function
   - Parameterize the differences

   ### Improve Naming
   - Replace abbreviations with full names
   - Use intent-revealing names (what, not how)
   - Consistent naming with the codebase conventions

6. **Final verification**
   - Run the full test suite
   - Run linter/type checker
   - Check that no public API changed (unless explicitly requested)

## Output Format

```
## Refactoring Summary

**Target:** [file or module]
**Steps completed:** N
**Tests:** N/N passing

### Changes Made
| Step | Type | Description | Tests Pass |
|---|---|---|---|
| 1 | Extract function | Extracted validateInput() from processRequest() | ✅ |
| 2 | Simplify conditional | Replaced nested if/else with guard clauses | ✅ |
| 3 | Remove duplication | Consolidated 3 similar parsing functions | ✅ |

### Before/After Metrics
| Metric | Before | After |
|---|---|---|
| Lines of code | N | N |
| Cyclomatic complexity | N | N |
| Duplicate code blocks | N | N |

### Public API Changes
- None / [list any changes]
```

## Quality Checks

- [ ] Test suite was green before starting
- [ ] Each step verified by tests
- [ ] Full test suite passes after all changes
- [ ] No public API changes (unless requested)
- [ ] Linter/type checker passes
- [ ] No behavior changes introduced
